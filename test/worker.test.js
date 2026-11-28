import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

class FakeKV {
  constructor() { this.map = new Map(); }
  async get(key, type) {
    const raw = this.map.get(key);
    if (raw === undefined) return null;
    if (type === "json") return typeof raw === "string" ? JSON.parse(raw) : raw;
    return raw;
  }
  async put(key, value) { this.map.set(key, String(value)); }
}

function makeEnv(extra = {}) {
  return { INTENT_KV: new FakeKV(), MANUAL_TOKEN: "clave-larga-de-prueba", GROQ_API_KEY: "gsk_1234567890abcdef", ...extra };
}

function fakeLLM(text) {
  return async (url) => {
    assert.match(String(url), /groq/);
    return new Response(JSON.stringify({ choices: [{ message: { content: typeof text === "function" ? text() : text } }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
}

const GOOD = JSON.stringify({
  micro: "Estabilidad antes que amplitud",
  intencion: "Que el hombro derecho encuentre hoy el mejor estado de comodidad y función que su biología permita, sin forzar nada.",
  imagen: "Una zona gris suave que recibe una luz blanca cálida y uniforme.",
  sesion: {
    duracionMin: 5,
    pasos: [
      "El hombro derecho se asienta en el lugar que le corresponde.",
      "La guardia que sobra cede un grado y el tejido descansa.",
      "El movimiento pequeño de hoy encuentra menos resistencia.",
      "El apoyo que el cuerpo ya sabe dar vuelve a estar disponible.",
      "El resto del día se apoya en esa estabilidad tranquila.",
    ],
  },
  cierre: "La intención queda sostenida. El hombro sigue su curso.",
});

const call = (path, init = {}) => worker.fetch(new Request("https://ejemplo.test" + path, init), makeEnv());

test("GET /api/intencion genera y sirve la primera intención", async (t) => {
  globalThis.fetch = fakeLLM(GOOD);
  t.after(() => { delete globalThis.fetch; });
  const res = await call("/api/intencion");
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.intencion.micro, "Estabilidad antes que amplitud");
  assert.equal(body.intencion.origen, "groq");
  assert.equal(body.intencion.trigger, "auto-inicial");
});

test("POST /api/generar exige token y luego genera", async (t) => {
  globalThis.fetch = fakeLLM(GOOD);
  t.after(() => { delete globalThis.fetch; });
  const env = makeEnv();
  const noAuth = await worker.fetch(new Request("https://ejemplo.test/api/generar", { method: "POST" }), env);
  assert.equal(noAuth.status, 401);

  const ok = await worker.fetch(
    new Request("https://ejemplo.test/api/generar", { method: "POST", headers: { "x-token": "clave-larga-de-prueba" } }),
    env,
  );
  const body = await ok.json();
  assert.equal(body.ok, true);
  assert.equal(body.reutilizada, false);
  assert.equal(body.intencion.trigger, "manual");

  const again = await worker.fetch(
    new Request("https://ejemplo.test/api/generar", { method: "POST", headers: { authorization: "Bearer clave-larga-de-prueba" } }),
    env,
  );
  const againBody = await again.json();
  assert.equal(againBody.reutilizada, true);
  assert.ok(againBody.esperaMs > 0);
});

test("si todos los proveedores fallan, guarda reserva local marcada", async (t) => {
  globalThis.fetch = async () => new Response("boom", { status: 429 });
  t.after(() => { delete globalThis.fetch; });
  const res = await call("/api/generar", { method: "POST", headers: { "x-token": "clave-larga-de-prueba" } });
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.intencion.origen, "reserva-local");
  assert.equal(body.intencion.aviso, "todos-fallaron");
});

test("el historial acumula y /api/estado no filtra secretos", async (t) => {
  globalThis.fetch = fakeLLM(GOOD);
  t.after(() => { delete globalThis.fetch; });
  const env = makeEnv();
  await worker.fetch(new Request("https://ejemplo.test/api/intencion"), env);
  await worker.fetch(new Request("https://ejemplo.test/api/generar", { method: "POST", headers: { "x-token": "clave-larga-de-prueba" } }), env);
  const hist = await (await worker.fetch(new Request("https://ejemplo.test/api/historial?n=5"), env)).json();
  assert.ok(hist.total >= 2);
  const estado = await (await worker.fetch(new Request("https://ejemplo.test/api/estado"), env)).json();
  assert.equal(estado.ok, true);
  assert.equal(estado.totalProveedores, 1);
  const dump = JSON.stringify(estado);
  assert.ok(!dump.includes("gsk_1234567890abcdef"));
});

test("POST /api/registro valida y guarda dolor, rigidez y confianza", async () => {
  const env = makeEnv();
  const bad = await worker.fetch(
    new Request("https://ejemplo.test/api/registro", { method: "POST", body: JSON.stringify({ dolor: 99 }) }),
    env,
  );
  assert.equal((await bad.json()).error, "registro-vacio");

  const ok = await worker.fetch(
    new Request("https://ejemplo.test/api/registro", {
      method: "POST",
      body: JSON.stringify({ dolor: 4, rigidez: 3, confianza: 6, nota: "tras pasear" }),
    }),
    env,
  );
  const body = await ok.json();
  assert.equal(body.ok, true);
  assert.equal(body.registro.dolor, 4);
  const list = await (await worker.fetch(new Request("https://ejemplo.test/api/registros"), env)).json();
  assert.equal(list.total, 1);
  assert.equal(list.items[0].nota, "tras pasear");
});

test("scheduled escribe en KV y el 404 de API es JSON", async (t) => {
  globalThis.fetch = fakeLLM(GOOD);
  t.after(() => { delete globalThis.fetch; });
  const env = makeEnv();
  const pending = [];
  await worker.scheduled({}, env, { waitUntil: (p) => pending.push(p) });
  await Promise.all(pending);
  const latest = await env.INTENT_KV.get("latest", "json");
  assert.equal(latest.trigger, "cron");
  assert.ok(latest.generadoEn);

  const missing = await worker.fetch(new Request("https://ejemplo.test/api/nada"), env);
  assert.equal(missing.status, 404);
  assert.equal((await missing.json()).error, "no-encontrado");
});

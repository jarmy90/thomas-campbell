import test from "node:test";
import assert from "node:assert/strict";
import {
  buildPrompt,
  parseModelJson,
  normalizeGeneration,
  phaseForHour,
  rotationOrder,
  availableProviders,
  madridParts,
  pickAngles,
  localGeneration,
  fixMojibake,
} from "../src/lib.js";

test("phaseForHour mapea las 24 horas sin huecos", () => {
  const seen = new Set();
  for (let h = 0; h < 24; h++) seen.add(phaseForHour(h).id);
  assert.equal(seen.size, 6);
  assert.equal(phaseForHour(0).id, "madrugada");
  assert.equal(phaseForHour(10).id, "manana");
  assert.equal(phaseForHour(19).id, "atardecer");
  assert.equal(phaseForHour(23).id, "noche");
});

test("madridParts usa zona horaria de Madrid", () => {
  const p = madridParts(new Date("2026-11-27T10:44:00Z"));
  assert.equal(p.hour, 11);
  assert.match(p.fecha, /2026/);
});

test("rotationOrder empieza donde toca y cubre todo", () => {
  assert.deepEqual(rotationOrder(3, 0), [0, 1, 2]);
  assert.deepEqual(rotationOrder(3, 1), [1, 2, 0]);
  assert.deepEqual(rotationOrder(3, 5), [2, 0, 1]);
  assert.deepEqual(rotationOrder(0, 3), []);
});

test("availableProviders solo incluye claves presentes y respeta override de modelo", () => {
  const env = { GROQ_API_KEY: "gsk_1234567890abcdef", GEMINI_API_KEY: "   ", OPENAI_MODEL: "gpt-4.1-mini", OPENAI_API_KEY: "sk-1234567890abcdef" };
  const list = availableProviders(env);
  assert.deepEqual(list.map((p) => p.id), ["groq", "openai"]);
  assert.equal(list[1].model, "gpt-4.1-mini");
  assert.equal(list[0].keys.length, 1);
});

test("availableProviders agrupa varias claves del mismo proveedor", () => {
  const env = { NVIDIA_API_KEY: "nvapi-aaaaaaaaaaaaaaaaaaaa,nvapi-bbbbbbbbbbbbbbbbbbbb nvapi-cccccccccccccccccccc" };
  const list = availableProviders(env);
  assert.equal(list.length, 1);
  assert.equal(list[0].id, "nvidia");
  assert.equal(list[0].keys.length, 3);
});

test("parseModelJson acepta JSON limpio, con vallas y con comas finales", () => {
  assert.equal(parseModelJson('{"a":1}').a, 1);
  assert.equal(parseModelJson('```json\n{"a":2}\n```').a, 2);
  assert.equal(parseModelJson('texto previo {"a":3,} texto').a, 3);
  assert.throws(() => parseModelJson("sin nada"));
});

test("normalizeGeneration limpia espacios y rechaza textos fuera de rango", () => {
  const ok = normalizeGeneration({
    micro: "  El hombro no tiene que demostrar nada  ",
    intencion: "Que el hombro derecho evolucione hacia el mejor estado posible, con calma y sin forzar ningún tejido hoy.",
    imagen: "Una zona gris suave que recibe una luz blanca cálida.",
    sesion: { duracionMin: 5, pasos: ["El hombro se asienta en su sitio.", "La guardia cede un grado.", "El movimiento encuentra menos resistencia.", "El apoyo vuelve a estar disponible.", "El resto del día se apoya en esa calma."] },
    cierre: "La intención queda sostenida mientras el día sigue.",
  });
  assert.equal(ok.micro, "El hombro no tiene que demostrar nada");
  assert.equal(ok.sesion.pasos.length, 5);
  assert.equal(ok.sesion.duracionMin, 5);
  assert.throws(() => normalizeGeneration({ micro: "corto", intencion: "x", imagen: "y", sesion: {}, cierre: "z" }));
});

test("buildPrompt incluye hora, fase, semilla y evita repetir recientes", () => {
  const p = buildPrompt({ now: new Date("2026-11-27T21:30:00Z"), recent: ["Titular viejo uno"], seed: "abc123" });
  assert.match(p.user, /noche/);
  assert.match(p.user, /abc123/);
  assert.match(p.user, /Titular viejo uno/);
  assert.equal(p.phase, "noche");
  assert.ok(pickAngles("abc123", 3).length === 3);
});

test("localGeneration devuelve estructura válida y es determinista por semilla", () => {
  const a = localGeneration(new Date("2026-11-27T03:00:00Z"), "seed-uno");
  const b = localGeneration(new Date("2026-11-27T03:00:00Z"), "seed-uno");
  assert.deepEqual(a, b);
  assert.ok(a.sesion.pasos.length >= 5);
});

test("normalizeGeneration rechaza cierres con ordenes a la persona", () => {
  assert.throws(
    () =>
      normalizeGeneration({
        micro: "El hombro descansa en su sitio",
        intencion: "Que el hombro derecho encuentre el mejor estado de estabilidad que su biologia permita hoy, sin forzar nada.",
        imagen: "Una zona gris suave que recibe una luz blanca calida.",
        sesion: { duracionMin: 5, pasos: ["El hombro se asienta.", "La guardia cede un grado.", "El tejido descansa.", "El apoyo vuelve.", "El dia sigue su curso."] },
        cierre: "Baja los brazos, sacude las manos y vuelve a lo tuyo.",
      }),
    /instruccion-directa/,
  );
});

test("fixMojibake repara UTF-8 mal decodificado", () => {
  assert.equal(fixMojibake("atenci\u00c3\u00b3n y confianza"), "atención y confianza");
  assert.equal(fixMojibake("texto normal"), "texto normal");
});

test("normalizeGeneration recorta en vez de rechazar textos largos", () => {
  const long = "palabra ".repeat(200);
  const out = normalizeGeneration({
    micro: "Un titular corto",
    intencion: long,
    imagen: long,
    sesion: { duracionMin: 5, pasos: [long, long, long, long, long] },
    cierre: long,
  });
  assert.ok(out.intencion.length <= 521);
  assert.ok(out.imagen.length <= 421);
  assert.ok(out.cierre.length <= 281);
  assert.ok(out.sesion.pasos.every((p) => p.length <= 241));
  assert.equal(out.sesion.pasos.length, 5);
});
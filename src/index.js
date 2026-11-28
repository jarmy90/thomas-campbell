import { availableProviders, generateIntention, localGeneration, madridParts } from "./lib.js";

const MAX_HISTORY = 200;
const MAX_RECORDS = 500;
const MANUAL_MIN_GAP_MS = 45_000;
const CYCLE_MS = 3 * 60 * 60 * 1000;
const CRON_MS = 3 * 60 * 60 * 1000;

function nextRunAt(from = new Date()) {
  const t = from.getTime();
  const next = Math.floor(t / CRON_MS) * CRON_MS + CRON_MS;
  const d = new Date(next);
  const m = madridParts(d);
  return { iso: d.toISOString(), fechaLocal: `${m.fecha} ${m.hora}`, enMs: Math.max(0, next - t) };
}

function sesionState(entry, now = new Date()) {
  const s = entry?.sesion;
  if (!s || !s.inicio || !s.fin) return null;
  const t = now.getTime();
  const inicio = new Date(s.inicio).getTime();
  const fin = new Date(s.fin).getTime();
  const dur = Math.max(1, Math.round((fin - inicio) / 60_000));
  const enCurso = t >= inicio && t < fin;
  const minuto = enCurso ? Math.min(dur, Math.floor((t - inicio) / 60_000) + 1) : null;
  return { inicio: s.inicio, fin: s.fin, duracionMin: dur, enCurso, minuto, pasos: s.pasos || [] };
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

async function kvJson(env, key, fallback) {
  const value = await env.INTENT_KV.get(key, "json");
  return value ?? fallback;
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function tokenFrom(request) {
  const header = request.headers.get("authorization") || "";
  if (header.toLowerCase().startsWith("bearer ")) return header.slice(7).trim();
  return request.headers.get("x-token") || "";
}

async function cycle(env, { trigger, fetchImpl = fetch }) {
  const latest = await kvJson(env, "latest", null);
  const history = await kvJson(env, "history", []);
  const counter = (await kvJson(env, "counter", 0)) | 0;
  const recent = history.slice(0, 4).map((h) => h.micro).filter(Boolean);
  const now = new Date();

  const result = await generateIntention({ env, recent, now, counter, fetchImpl });
  const madrid = madridParts(now);

  let entry;
  if (result.ok) {
    entry = {
      ...result.data,
      generadoEn: now.toISOString(),
      fechaLocal: `${madrid.fecha} ${madrid.hora}`,
      fase: madrid.phase.id,
      origen: result.provider,
      modelo: result.model,
      semilla: result.seed,
      trigger,
    };
  } else {
    const seed = now.toISOString();
    entry = {
      ...localGeneration(now, seed),
      generadoEn: now.toISOString(),
      fechaLocal: `${madrid.fecha} ${madrid.hora}`,
      fase: madrid.phase.id,
      origen: "reserva-local",
      modelo: null,
      semilla: seed,
      trigger,
      aviso: result.error,
      intentos: result.attempts,
    };
  }

  entry.id = now.toISOString().replace(/[:.]/g, "-");
  const durMin = Math.min(10, Math.max(5, Number(entry?.sesion?.duracionMin) || 7));
  entry.sesion = {
    ...(entry.sesion && typeof entry.sesion === "object" ? entry.sesion : {}),
    duracionMin: durMin,
    inicio: now.toISOString(),
    fin: new Date(now.getTime() + durMin * 60_000).toISOString(),
  };
  await env.INTENT_KV.put("latest", JSON.stringify(entry));
  const nextHistory = [entry, ...history].slice(0, MAX_HISTORY);
  await env.INTENT_KV.put("history", JSON.stringify(nextHistory));
  await env.INTENT_KV.put("counter", String(counter + 1));

  return { entry, result, latestWas: latest?.generadoEn ?? null };
}

async function route(request, url, env) {
  const path = url.pathname;
  const method = request.method;

  if (path === "/api/intencion" && method === "GET") {
    let latest = await kvJson(env, "latest", null);
    const now = new Date();
    const stale =
      !latest?.generadoEn ||
      !latest?.sesion?.pasos?.length ||
      now.getTime() - new Date(latest.generadoEn).getTime() > CYCLE_MS;
    if (!latest || stale) {
      const { entry } = await cycle(env, { trigger: latest ? "auto-caducada" : "auto-inicial" });
      latest = entry;
    }
    return json({
      ok: true,
      intencion: latest,
      sesion: sesionState(latest, now),
      proxima: nextRunAt(now),
      servidor: madridParts(now),
    });
  }

  if (path === "/api/historial" && method === "GET") {
    const n = Math.min(60, Math.max(1, Number(url.searchParams.get("n")) || 12));
    const history = await kvJson(env, "history", []);
    return json({ ok: true, total: history.length, items: history.slice(0, n) });
  }

  if (path === "/api/estado" && method === "GET") {
    const providers = availableProviders(env);
    const now = new Date();
    const latest = await kvJson(env, "latest", null);
    const records = await kvJson(env, "records", []);
    return json({
      ok: true,
      servidor: madridParts(now),
      cron: "0 */3 * * *",
      proxima: nextRunAt(now),
      sesion: sesionState(latest, now),
      proveedores: providers.map((p) => ({ id: p.id, modelo: p.model, listo: true })),
      totalProveedores: providers.length,
      ultima: latest
        ? {
            generadoEn: latest.generadoEn,
            fechaLocal: latest.fechaLocal,
            origen: latest.origen,
            modelo: latest.modelo,
            trigger: latest.trigger,
            micro: latest.micro,
            duracionMin: latest.sesion?.duracionMin ?? null,
          }
        : null,
      registros: records.length,
    });
  }

  if (path === "/api/registro" && method === "POST") {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: "json-invalido" }, 400);
    }
    const num = (v) => (Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) <= 10 ? Number(v) : null);
    const record = {
      ts: new Date().toISOString(),
      fechaLocal: madridParts(new Date()).fecha + " " + madridParts(new Date()).hora,
      dolor: num(body?.dolor),
      rigidez: num(body?.rigidez),
      confianza: num(body?.confianza),
      nota: typeof body?.nota === "string" ? body.nota.slice(0, 280) : "",
      intencionId: typeof body?.intencionId === "string" ? body.intencionId.slice(0, 80) : null,
    };
    if (record.dolor === null && record.rigidez === null && record.confianza === null && !record.nota) {
      return json({ ok: false, error: "registro-vacio" }, 400);
    }
    const records = await kvJson(env, "records", []);
    const next = [record, ...records].slice(0, MAX_RECORDS);
    await env.INTENT_KV.put("records", JSON.stringify(next));
    return json({ ok: true, registro: record, total: next.length });
  }

  if (path === "/api/registros" && method === "GET") {
    const n = Math.min(120, Math.max(1, Number(url.searchParams.get("n")) || 20));
    const records = await kvJson(env, "records", []);
    return json({ ok: true, total: records.length, items: records.slice(0, n) });
  }

  if (path === "/api/generar" && method === "POST") {
    if (!env.MANUAL_TOKEN) return json({ ok: false, error: "falta-MANUAL_TOKEN" }, 503);
    if (!safeEqual(tokenFrom(request), env.MANUAL_TOKEN)) return json({ ok: false, error: "no-autorizado" }, 401);

    const last = await kvJson(env, "lastManual", 0);
    const wait = MANUAL_MIN_GAP_MS - (Date.now() - Number(last || 0));
    if (wait > 0) {
      const latest = await kvJson(env, "latest", null);
      return json({ ok: true, reutilizada: true, esperaMs: wait, intencion: latest });
    }

    const { entry } = await cycle(env, { trigger: "manual" });
    await env.INTENT_KV.put("lastManual", String(Date.now()));
    return json({ ok: true, reutilizada: false, intencion: entry });
  }

  return json({ ok: false, error: "no-encontrado", path }, 404);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response("Sin assets", { status: 404 });
    }
    try {
      return await route(request, url, env);
    } catch (err) {
      return json({ ok: false, error: "interno", detalle: String((err && err.message) || err) }, 500);
    }
  },

  async scheduled(controller, env, ctx) {
    ctx.waitUntil(cycle(env, { trigger: "cron" }));
  },
};

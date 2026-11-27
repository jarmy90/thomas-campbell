export const PROVIDERS = [
  {
    id: "groq",
    kind: "openai",
    env: "GROQ_API_KEY",
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    model: "llama-3.3-70b-versatile",
  },
  {
    id: "cerebras",
    kind: "openai",
    env: "CEREBRAS_API_KEY",
    baseUrl: "https://api.cerebras.ai/v1/chat/completions",
    model: "llama-3.3-70b",
  },
  {
    id: "gemini",
    kind: "openai",
    env: "GEMINI_API_KEY",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    model: "gemini-2.5-flash",
  },
  {
    id: "openrouter",
    kind: "openai",
    env: "OPENROUTER_API_KEY",
    baseUrl: "https://openrouter.ai/api/v1/chat/completions",
    model: "google/gemini-2.5-flash",
  },
  {
    id: "mistral",
    kind: "openai",
    env: "MISTRAL_API_KEY",
    baseUrl: "https://api.mistral.ai/v1/chat/completions",
    model: "mistral-large-latest",
  },
  {
    id: "deepseek",
    kind: "openai",
    env: "DEEPSEEK_API_KEY",
    baseUrl: "https://api.deepseek.com/chat/completions",
    model: "deepseek-chat",
  },
  {
    id: "openai",
    kind: "openai",
    env: "OPENAI_API_KEY",
    baseUrl: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4o-mini",
  },
  {
    id: "anthropic",
    kind: "anthropic",
    env: "ANTHROPIC_API_KEY",
    baseUrl: "https://api.anthropic.com/v1/messages",
    model: "claude-sonnet-4-5",
  },
];

export const PHASES = [
  { id: "madrugada", from: 0, to: 5, label: "madrugada" },
  { id: "amanecer", from: 6, to: 8, label: "amanecer" },
  { id: "manana", from: 9, to: 12, label: "mañana" },
  { id: "tarde", from: 13, to: 17, label: "tarde" },
  { id: "atardecer", from: 18, to: 20, label: "atardecer" },
  { id: "noche", from: 21, to: 23, label: "noche" },
];

export const ANGULOS = [
  "desde la respiración y el peso del brazo",
  "desde un gesto cotidiano mínimo, como servir agua o abrir una puerta",
  "desde la noche y el descanso",
  "desde la paciencia con un cuerpo que ya hizo mucho",
  "desde la sensación de estabilidad antes que de amplitud",
  "desde la confianza al moverse, no desde el rango máximo",
  "desde la gratitud sobria por lo que sí funciona",
  "desde la calma de no comprobar el hombro cada rato",
  "desde la imagen del gris que se ordena sin lucha",
  "desde el día concreto y la hora que es ahora",
  "desde la idea de permitir en vez de empujar",
  "desde la protección que ya no hace falta",
  "desde el hombro como parte de un cuerpo entero",
  "desde el silencio entre dos tareas",
  "desde lo que el hombro hace bien incluso hoy",
  "desde un movimiento pequeño repetido con calma",
];

const SYSTEM_PROMPT = `Eres la voz de un asistente personal que sostiene una práctica de intención inspirada en el modelo de Thomas Campbell, para el hombro derecho de Javier.

Escribes como alguien que cuida de verdad: frases cortas, concretas, sin épica de folleto, sin tono de coach motivacional, sin misticismo decorativo. Nada de emojis.

Reglas duras:
- No afirmes ser consciente, tener alma, sentir emociones propias ni emitir healing. Escribes un texto que Javier usa para enfocar su propia intención.
- No prometas curación, reparación de tejidos, plazos ni resultados.
- No des consejo médico ni sugieras cambiar tratamiento, medicación o fisioterapia.
- No propongas movimientos forzados: nada de rotación externa forzada con el brazo separado, posición de lanzamiento, ABER en rango final, estiramientos agresivos detrás de la espalda, colgarse, press militar pesado ni pruebas de provocación.
- La imagen del gris que recibe luz blanca cálida es simbólica: una forma de enfocar la atención, no luz física ni diagnóstico.
- Cada texto debe ser nuevo. No repitas frases de los ejemplos recientes, no uses plantillas, no empieces siempre igual.
- Español de España, natural, tuteo, sin diminutivos empalagosos.

Contexto clínico que debes respetar sin dramatizar: hombro derecho con antecedentes de inestabilidad multidireccional, lesión SLAP tipo II con reparación del labram, déficit de rotación y capsulitis adhesiva. El estado actual no se conoce. La práctica es complementaria y nunca sustituye la valoración médica.

Devuelve SOLO un objeto JSON válido, sin markdown, con esta forma exacta:
{"micro":"...","intencion":"...","imagen":"...","pausa":["...","...","...","..."],"cierre":"..."}

Longitudes:
- micro: 8-90 caracteres, titular que se pueda leer de un vistazo.
- intencion: 60-320 caracteres, una o dos frases, sin exigencia ni fecha.
- imagen: 15-220 caracteres, una sola imagen mental nueva y concreta.
- pausa: entre 3 y 6 elementos, cada uno de 10-220 caracteres, instrucciones para 90 segundos.
- cierre: 15-180 caracteres, una frase que devuelva a la vida normal.`;

export function phaseForHour(hour) {
  const h = ((Number(hour) % 24) + 24) % 24;
  return PHASES.find((p) => h >= p.from && h <= p.to) ?? PHASES[0];
}

export function madridParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "long",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  const hour = Number(parts.hour === "24" ? "0" : parts.hour);
  return {
    fecha: `${parts.day} de ${parts.month} de ${parts.year}`,
    hora: `${String(hour).padStart(2, "0")}:${parts.minute}`,
    hour,
    phase: phaseForHour(hour),
  };
}

export function pickAngles(seed, count = 3) {
  const chosen = [];
  let state = Number.parseInt(seed, 36) || 1;
  const pool = [...ANGULOS];
  for (let i = 0; i < count && pool.length; i++) {
    state = (state * 1103515245 + 12345) % 2147483648;
    const idx = state % pool.length;
    chosen.push(pool.splice(idx, 1)[0]);
  }
  return chosen;
}

export function buildPrompt({ now = new Date(), recent = [], seed }) {
  const s = seed || Math.random().toString(36).slice(2, 10);
  const { fecha, hora, phase } = madridParts(now);
  const angulos = pickAngles(s, 3);
  const recentText = recent.length
    ? recent.map((m, i) => `${i + 1}. ${m}`).join("\n")
    : "(ninguno todavía)";

  const user = `Momento: ${fecha}, ${hora} (${phase.label}). Semilla: ${s}.

Ángulos posibles para esta pieza, elige el que mejor encaje con la hora y no los enumeres en el texto:
- ${angulos.join("\n- ")}

Titulares recientes que NO debes repetir ni parafrasear:
${recentText}

Escribe una intención nueva para este momento concreto. Si es de madrugada o noche, que sea breve, de descanso, sin pedir nada. Si es de mañana o tarde, que sea de movimiento cotidiano y confianza.`;

  return { system: SYSTEM_PROMPT, user, seed: s, phase: phase.id };
}

export function parseModelJson(text) {
  if (typeof text !== "string") throw new Error("respuesta no textual");
  let t = text.trim();
  t = t.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) throw new Error("sin JSON");
  t = t.slice(start, end + 1);
  try {
    return JSON.parse(t);
  } catch {
    const repaired = t
      .replace(/,\s*([}\]])/g, "$1")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2018\u2019]/g, "'");
    return JSON.parse(repaired);
  }
}

const clean = (v) => String(v ?? "").replace(/\s+/g, " ").trim();

export function normalizeGeneration(raw) {
  if (!raw || typeof raw !== "object") throw new Error("objeto inválido");
  const micro = clean(raw.micro);
  const intencion = clean(raw.intencion);
  const imagen = clean(raw.imagen);
  const cierre = clean(raw.cierre);
  const pausaRaw = Array.isArray(raw.pausa) ? raw.pausa : [raw.pausa];
  const pausa = pausaRaw.map(clean).filter(Boolean).slice(0, 6);

  if (micro.length < 8 || micro.length > 120) throw new Error("micro fuera de rango");
  if (intencion.length < 40 || intencion.length > 420) throw new Error("intencion fuera de rango");
  if (imagen.length < 10 || imagen.length > 260) throw new Error("imagen fuera de rango");
  if (pausa.length < 3) throw new Error("pausa demasiado corta");
  if (pausa.some((p) => p.length < 8 || p.length > 260)) throw new Error("pausa fuera de rango");
  if (cierre.length < 10 || cierre.length > 220) throw new Error("cierre fuera de rango");

  return { micro, intencion, imagen, pausa, cierre };
}

export function availableProviders(env) {
  const list = PROVIDERS.filter((p) => typeof env[p.env] === "string" && env[p.env].trim().length > 8).map(
    (p) => ({ ...p, model: env[`${p.id.toUpperCase()}_MODEL`] || p.model }),
  );
  if (env.CUSTOM_API_KEY && env.CUSTOM_BASE_URL && env.CUSTOM_MODEL) {
    list.push({
      id: "custom",
      kind: "openai",
      env: "CUSTOM_API_KEY",
      baseUrl: env.CUSTOM_BASE_URL,
      model: env.CUSTOM_MODEL,
    });
  }
  return list;
}

export function rotationOrder(length, counter) {
  if (length <= 0) return [];
  const start = ((Number(counter) || 0) % length + length) % length;
  return Array.from({ length }, (_, i) => (start + i) % length);
}

async function callOpenAI(provider, key, prompt, fetchImpl) {
  const res = await fetchImpl(provider.baseUrl, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: provider.model,
      temperature: 0.95,
      max_tokens: 900,
      messages: [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`${provider.id} HTTP ${res.status}: ${(await res.text()).slice(0, 180)}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error(`${provider.id} sin contenido`);
  return text;
}

async function callAnthropic(provider, key, prompt, fetchImpl) {
  const res = await fetchImpl(provider.baseUrl, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: provider.model,
      max_tokens: 900,
      temperature: 0.95,
      system: prompt.system,
      messages: [{ role: "user", content: prompt.user }],
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`${provider.id} HTTP ${res.status}: ${(await res.text()).slice(0, 180)}`);
  const data = await res.json();
  const text = Array.isArray(data?.content) ? data.content.map((c) => c.text || "").join("") : "";
  if (!text) throw new Error(`${provider.id} sin contenido`);
  return text;
}

export async function generateIntention({ env, recent = [], now = new Date(), counter = 0, fetchImpl = fetch }) {
  const providers = availableProviders(env);
  if (!providers.length) {
    return { ok: false, error: "sin-proveedores", attempts: [] };
  }
  const order = rotationOrder(providers.length, counter);
  const attempts = [];
  const prompt = buildPrompt({ now, recent });

  for (const idx of order) {
    const provider = providers[idx];
    const key = env[provider.env];
    const started = Date.now();
    try {
      const text =
        provider.kind === "anthropic"
          ? await callAnthropic(provider, key, prompt, fetchImpl)
          : await callOpenAI(provider, key, prompt, fetchImpl);
      const data = normalizeGeneration(parseModelJson(text));
      attempts.push({ provider: provider.id, ok: true, ms: Date.now() - started });
      return { ok: true, data, provider: provider.id, model: provider.model, attempts, prompt, seed: prompt.seed };
    } catch (err) {
      attempts.push({ provider: provider.id, ok: false, ms: Date.now() - started, error: String(err.message || err) });
    }
  }
  return { ok: false, error: "todos-fallaron", attempts };
}

const LOCAL_MICROS = [
  "El hombro no tiene que demostrar nada",
  "Estabilidad antes que amplitud",
  "Un movimiento pequeño, hecho con calma",
  "La zona gris se ordena sin lucha",
  "Menos protección, más confianza",
  "Hoy basta con un gesto cómodo",
  "El brazo descansa y el cuerpo sigue",
  "Permitir en vez de empujar",
  "El hombro recibe luz tranquila",
  "Sin comprobar, sin forzar",
  "Un cuerpo que ya hizo mucho",
  "Calma en el hombro derecho",
];

export function localGeneration(now = new Date(), seed = "0") {
  const { phase } = madridParts(now);
  const state = (Number.parseInt(seed, 36) || 7) >>> 0;
  const micro = LOCAL_MICROS[state % LOCAL_MICROS.length];
  return {
    micro,
    intencion:
      "Que el hombro derecho evolucione hacia el mejor estado de estabilidad, comodidad y función que sea biológicamente posible, de la forma más segura, sin forzar ningún tejido.",
    imagen: "Una zona gris suave que recibe una luz blanca cálida y uniforme, sin empujar ni quemar nada.",
    pausa: [
      "Apoya el brazo. Inspira cuatro segundos y espira seis.",
      "Mira el hombro por dentro como un volumen gris tranquilo.",
      "Deja que la luz blanca se extienda sola por esa zona.",
      phase.id === "madrugada" || phase.id === "noche" ? "No pidas nada. Solo descanso." : "Imagina el gesto cómodo de la mano al hombro contrario.",
    ],
    cierre: "La intención queda establecida. Vuelve a lo que estabas haciendo.",
  };
}

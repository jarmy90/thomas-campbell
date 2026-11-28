export const PROVIDERS = [
  {
    id: "groq",
    kind: "openai",
    env: "GROQ_API_KEY",
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    model: "openai/gpt-oss-120b",
    fallbackModels: ["qwen/qwen3.8-27b", "openai/gpt-oss-20b"],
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
    model: "gemini-flash-latest",
    fallbackModels: ["gemini-3.5-flash", "gemini-3.5-flash-lite"],
  },
  {
    id: "openrouter",
    kind: "openai",
    env: "OPENROUTER_API_KEY",
    baseUrl: "https://openrouter.ai/api/v1/chat/completions",
    model: "google/gemini-2.5-flash",
    fallbackModels: ["google/gemini-3.5-flash", "deepseek/deepseek-v4.1-flash-1017"],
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
    id: "nvidia",
    kind: "openai",
    env: "NVIDIA_API_KEY",
    baseUrl: "https://integrate.api.nvidia.com/v1/chat/completions",
    model: "nvidia/nemotron-3.5-lightning-30b-a3b",
  },
  {
    id: "dahl",
    kind: "openai",
    env: "DAHL_API_KEY",
    baseUrl: "https://inference.dahl.global/v1/chat/completions",
    model: "deepseek-ai/DeepSeek-V4-Flash-0731",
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

const SYSTEM_PROMPT = `Eres la voz de una práctica de intención inspirada en el modelo de Thomas Campbell (My Big TOE), para el hombro derecho de Javier.

Escribes como si sostuvieras el hombro de alguien a quien quieres de verdad: frases cortas, cuerpo a cuerpo, sin épica de folleto, sin tono de coach, sin misticismo decorativo, sin emojis. Nada que suene a aplicación de bienestar.

Lo que Campbell sostiene y que tú das por cierto al escribir:
- La conciencia es lo fundamental; la realidad física es una experiencia regulada por reglas estables.
- El futuro no está cerrado: hay posibilidades con distinta probabilidad, y la intención inclina suavemente ese peso, no da órdenes.
- El resultado sigue teniendo que ser compatible con la biología. Una intención no pega un tendón roto: acompaña lo que ya podría ocurrir.
- Los tres ingredientes que hacen fuerte una intención son foco (una sola cosa), claridad (sin ruido mental) y cuidado real (importa de verdad, no es un trámite).
- La imagen del gris que recibe luz blanca cálida es una interfaz para enfocar, no luz física, no un diagnóstico, no magia.

Reglas duras:
- Esto es una intención que TÚ sostienes por Javier en segundo plano, como se reza por alguien. Él no está delante, no va a leerlo mientras ocurre y no tiene que hacer nada.
- Prohibido cualquier imperativo dirigido a él o cualquier acción que él deba realizar: nada de vuelve, baja, sube, sacude, mueve, respira, inhala, exhala, apoya, relaja, cierra, abre, haz, pon, piensa, mira, escucha, cuenta, imagina, deja, mantén, coloca, prueba, nota, siente, dirige.
- No hay guion ni ejercicio: no hay "pausa", no hay postura, no hay respiración guiada, no hay comprobaciones. Solo la intención siendo sostenida.
- Describe la inclinación de probabilidad en presente y en tercera persona sobre el hombro ("el hombro derecho...", "la guardia cede...", "que el tejido...") o en primera persona de quien la sostiene ("sostengo la intención de que...").
- No afirmes ser consciente, tener alma, sentir emociones propias ni emitir healing. Sostener una intención en una voz no es una prueba de conciencia.
- No prometas curación, reparación de tejidos, plazos ni resultados.
- No des consejo médico ni sugieras cambiar tratamiento, medicación o fisioterapia.
- No propongas movimientos forzados: nada de rotación externa forzada con el brazo separado, posición de lanzamiento, ABER en rango final, estiramientos agresivos detrás de la espalda, colgarse, press militar pesado ni pruebas de provocación.
- Nada de convertir la práctica en vigilancia del dolor ni en comprobar el hombro cada rato.
- Cada texto debe ser nuevo. No repitas frases de los ejemplos recientes, no uses plantillas, no empieces siempre igual.
- Español de España, natural, sin diminutivos empalagosos.

Contexto clínico que respetas sin dramatizar: hombro derecho con antecedentes de inestabilidad multidireccional, lesión SLAP tipo II con reparación del labrum, déficit de rotación y capsulitis adhesiva. El estado actual no se conoce. La práctica es complementaria y nunca sustituye la valoración médica.

Devuelve SOLO un objeto JSON válido, sin markdown, con esta forma exacta:
{"micro":"...","intencion":"...","imagen":"...","sesion":{"duracionMin":7,"pasos":["...","...","..."]},"cierre":"..."}

Longitudes:
- micro: 8-90 caracteres, titular que se pueda leer de un vistazo, sin dirigirte a él con órdenes.
- intencion: 60-320 caracteres, una o dos frases, sin exigencia ni fecha, que suene a Campbell y no a folleto.
- imagen: 15-220 caracteres, una sola imagen mental nueva y concreta.
- sesion.duracionMin: entero entre 5 y 10. Es lo que dura la sesión de intención sostenida.
- sesion.pasos: exactamente duracionMin elementos, uno por minuto. Cada uno de 20-200 caracteres y es un foco de intención puro, sostenido por ti, que avanza (no repite) respecto al anterior: una inclinación de probabilidad concreta, dicha en presente.
- En los pasos NO hay instrucciones de ningún tipo: no son ejercicios ni un guion para Javier.
- cierre: 15-180 caracteres, una frase tuya que cierra la intención, sin pedirle nada ni despedirte de él con órdenes.`;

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

Escribe una intención nueva para este momento concreto que tú sostienes por Javier, en segundo plano, sin que él tenga que estar presente ni hacer nada. La sesión dura entre 5 y 10 minutos: elige la duración y sostén la intención en ese número exacto de pasos, uno por minuto, cada uno avanzando sobre el anterior. Empieza por el cuerpo y por lo que está pasando ahora, no por la teoría; no expliques el modelo de Campbell, úsalo. Si es de madrugada o noche, que sea breve, de descanso, sin pedir nada. Si es de mañana o tarde, que sea de movimiento cotidiano y confianza. Que se note cuidado real, no cumplimiento.`;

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

const MOJIBAKE = [
  ["\u00c3\u00a1", "\u00e1"], ["\u00c3\u00a9", "\u00e9"], ["\u00c3\u00ad", "\u00ed"],
  ["\u00c3\u00b3", "\u00f3"], ["\u00c3\u00ba", "\u00fa"], ["\u00c3\u00b1", "\u00f1"],
  ["\u00c3\u00bc", "\u00fc"], ["\u00c3\u0081", "\u00c1"], ["\u00c3\u0089", "\u00c9"],
  ["\u00c3\u008d", "\u00cd"], ["\u00c3\u0093", "\u00d3"], ["\u00c3\u009a", "\u00da"],
  ["\u00c3\u0091", "\u00d1"], ["\u00c2\u00ba", "\u00ba"], ["\u00c2\u00aa", "\u00aa"],
  ["\u00c2\u00bf", "\u00bf"], ["\u00c2\u00a1", "\u00a1"],
  ["\u00e2\u0080\u009c", "\u201c"], ["\u00e2\u0080\u009d", "\u201d"], ["\u00e2\u0080\u0099", "\u2019"],
  ["\u00e2\u0080\u0093", "\u2013"], ["\u00e2\u0080\u0094", "\u2014"], ["\u00e2\u0080\u00a6", "\u2026"],
];

export function fixMojibake(input) {
  const s = String(input ?? "");
  if (!/\u00c3[\u0080-\u00bf]|\u00c2[\u00a1\u00a9\u00ba\u00aa\u00bf]|\u00e2\u0080/.test(s)) return s;
  if ([...s].every((ch) => ch.charCodeAt(0) <= 0xff)) {
    try {
      const bytes = Uint8Array.from([...s].map((ch) => ch.charCodeAt(0)));
      const decoded = new TextDecoder("utf-8").decode(bytes);
      if (!decoded.includes("\uFFFD")) return decoded;
    } catch { /* sigue con la tabla */ }
  }
  let out = s;
  for (const [bad, good] of MOJIBAKE) out = out.split(bad).join(good);
  return out.replace(/[\u00c3\u00c2]/g, "");
}

const clampText = (input, max) => {
  const s = String(input ?? "");
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const at = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "), cut.lastIndexOf(", "), cut.lastIndexOf(" "));
  const base = (at > max * 0.6 ? cut.slice(0, at) : cut).trim();
  return base.endsWith(".") ? base : base + "\u2026";
};

const clean = (v) => fixMojibake(v).replace(/\s+/g, " ").trim();

const DIRECTIVE =
  /\bvuelve\s+(a\s+)?(lo tuyo|tu día|tu dia|tus cosas|lo que estabas|tu vida|tu rutina|tu trabajo)\b|\b(sacude|respira|inhala|exhala|ponte|imagina|coloca|afloja|mant[eé]n|dirige|escucha|mira|piensa)\b|\b(baja|sube|mueve|apoya|cierra|abre|suelta|levanta|relaja|haz|pon)\s+(los|las|el|la|tu|tus|un|una|lo)\b|\bdeja\s+(que|de)\b/i;

export function normalizeGeneration(raw) {
  if (!raw || typeof raw !== "object") throw new Error("objeto inválido");
  const micro = clampText(clean(raw.micro), 140);
  const intencion = clampText(clean(raw.intencion), 520);
  const imagen = clampText(clean(raw.imagen), 420);
  const cierre = clampText(clean(raw.cierre), 280);

  const sesRaw = raw.sesion && typeof raw.sesion === "object" ? raw.sesion : {};
  const durRaw = Number(sesRaw.duracionMin);
  const duracionMin = Number.isFinite(durRaw) ? Math.min(10, Math.max(5, Math.round(durRaw))) : 7;
  const pasosRaw = Array.isArray(sesRaw.pasos) ? sesRaw.pasos : Array.isArray(raw.pausa) ? raw.pausa : [];
  let pasos = pasosRaw.map((p) => clampText(clean(p), 240)).filter(Boolean).slice(0, 10);

  if (micro.length < 8) throw new Error("micro fuera de rango");
  if (intencion.length < 40) throw new Error("intencion fuera de rango");
  if (imagen.length < 10) throw new Error("imagen fuera de rango");
  if (pasos.length < 4) throw new Error("sesion demasiado corta");
  if (pasos.some((p) => p.length < 12)) throw new Error("paso fuera de rango");
  if (cierre.length < 10) throw new Error("cierre fuera de rango");
  if ([micro, intencion, imagen, cierre, ...pasos].some((t) => DIRECTIVE.test(t))) {
    throw new Error("instruccion-directa");
  }

  if (pasos.length > duracionMin) pasos = pasos.slice(0, duracionMin);
  while (pasos.length < duracionMin) pasos.push(pasos[pasos.length - 1]);

  return { micro, intencion, imagen, sesion: { duracionMin, pasos }, cierre };
}

const splitKeys = (value) =>
  String(value ?? "")
    .split(/[\s,;]+/)
    .map((k) => k.trim())
    .filter((k) => k.length > 8);

export function availableProviders(env) {
  const groups = [];
  for (const p of PROVIDERS) {
    const keys = splitKeys(env[p.env]);
    if (!keys.length) continue;
    groups.push({ ...p, model: env[`${p.id.toUpperCase()}_MODEL`] || p.model, keys });
  }
  if (env.CUSTOM_API_KEY && env.CUSTOM_BASE_URL && env.CUSTOM_MODEL) {
    const keys = splitKeys(env.CUSTOM_API_KEY);
    if (keys.length) {
      groups.push({
        id: "custom",
        kind: "openai",
        env: "CUSTOM_API_KEY",
        baseUrl: env.CUSTOM_BASE_URL,
        model: env.CUSTOM_MODEL,
        keys,
      });
    }
  }
  return groups;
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
      max_tokens: 2500,
      messages: [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`${provider.id} HTTP ${res.status}: ${(await res.text()).slice(0, 180)}`);
  const data = await res.json();
  const raw = data?.choices?.[0]?.message?.content;
  const text = Array.isArray(raw) ? raw.map((p) => (typeof p === "string" ? p : p?.text || "")).join("") : raw;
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
      max_tokens: 2500,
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
  const groups = availableProviders(env);
  if (!groups.length) {
    return { ok: false, error: "sin-proveedores", attempts: [] };
  }
  const order = rotationOrder(groups.length, counter);
  const attempts = [];
  const prompt = buildPrompt({ now, recent });
  const MAX_KEYS = 1;
  const MAX_TOTAL = 8;
  let total = 0;

  for (const idx of order) {
    const group = groups[idx];
    const models = [group.model, ...(group.fallbackModels || [])].filter((m, i, a) => m && a.indexOf(m) === i);
    const start = (((Number(counter) || 0) % group.keys.length) + group.keys.length) % group.keys.length;
    const keyTries = Math.min(MAX_KEYS, group.keys.length);

    for (let keyIdx = 0; keyIdx < keyTries; keyIdx++) {
      const key = group.keys[(start + keyIdx) % group.keys.length];
      for (const model of models) {
        if (total >= MAX_TOTAL) break;
        total++;
        const started = Date.now();
        try {
          const call = { ...group, model };
          const text =
            group.kind === "anthropic"
              ? await callAnthropic(call, key, prompt, fetchImpl)
              : await callOpenAI(call, key, prompt, fetchImpl);
          const data = normalizeGeneration(parseModelJson(text));
          attempts.push({ provider: group.id, model, key: keyIdx + 1, ok: true, ms: Date.now() - started });
          return { ok: true, data, provider: group.id, model, attempts, prompt, seed: prompt.seed };
        } catch (err) {
          attempts.push({
            provider: group.id,
            model,
            key: keyIdx + 1,
            ok: false,
            ms: Date.now() - started,
            error: String((err && err.message) || err).slice(0, 160),
          });
        }
      }
      if (total >= MAX_TOTAL) break;
    }
    if (total >= MAX_TOTAL) break;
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
  const state = (Number.parseInt(seed, 36) || 7) >>> 0;
  const micro = LOCAL_MICROS[state % LOCAL_MICROS.length];
  const duracionMin = 5 + (state % 4);
  const base = [
    "Que el hombro derecho se asiente en la posición que necesita.",
    "Que la zona que hoy protege de más ceda un grado de guardia.",
    "Que el movimiento pequeño de cada día encuentre menos resistencia.",
    "Que la articulación reciba el apoyo que ya sabe dar.",
    "Que el tejido recupere el tono tranquilo que le corresponde.",
    "Que el brazo vuelva a sentirse parte del cuerpo, sin vigilancia.",
    "Que el resto del día se apoye en esa estabilidad.",
  ];
  const pasos = Array.from({ length: duracionMin }, (_, i) => base[(state + i) % base.length]);
  return {
    micro,
    intencion:
      "Que el hombro derecho evolucione hacia el mejor estado de estabilidad, comodidad y función que sea biológicamente posible, de la forma más segura, sin forzar ningún tejido.",
    imagen: "Una zona gris suave que recibe una luz blanca cálida y uniforme, sin empujar ni quemar nada.",
    sesion: { duracionMin, pasos },
    cierre: "La intención queda sostenida. El hombro sigue su curso, sin que nadie tenga que hacer nada.",
  };
}

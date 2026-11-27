# thomas-campbell

Práctica de intención asistida para el hombro derecho de Javier, inspirada en el modelo de Thomas Campbell (*My Big TOE*).

Un Worker de Cloudflare genera una **intención nueva cada 3 horas** con una IA real (rotando varias APIs) y la guarda. Un HTML/PWA permite abrirla en cualquier momento, hacer la pausa de 90 segundos y registrar dolor, rigidez y confianza.

- Cron: `0 */3 * * *` (cada 3 horas, 24/7).
- Generación bajo demanda: botón **«Intención ahora»** en la web.
- Sin plantilla fija: cada texto se escribe de cero con hora, fase del día, semilla y memoria de los últimos titulares para no repetirse.
- Rotación de proveedores: si una API falla o se agota, pasa a la siguiente.

## Estructura

```
src/lib.js        proveedores, rotación, prompt, validación, reserva local
src/index.js      router, cron, KV, API manual, registros
public/           PWA (HTML, manifest, service worker, iconos)
test/             pruebas ejecutables con node --test
docs/protocolo.md resumen del marco clínico y epistemológico
wrangler.jsonc    config del Worker, KV y cron
```

## API

| Ruta | Método | Qué hace |
|---|---|---|
| `/` | GET | PWA |
| `/api/intencion` | GET | Última intención (genera una si no existe) |
| `/api/historial?n=12` | GET | Últimas N intenciones |
| `/api/estado` | GET | Proveedores listos, última generación, nº de registros |
| `/api/generar` | POST | Genera ahora; requiere `x-token` o `Authorization: Bearer` |
| `/api/registro` | POST | Guarda dolor, rigidez, confianza (0–10) y nota |
| `/api/registros?n=20` | GET | Últimos registros |

Nunca se devuelven claves. `/api/estado` solo dice qué proveedores están presentes.

## Puesta en marcha

1. Crear el namespace KV y copiar el `id` en `wrangler.jsonc`:

```powershell
npx wrangler kv namespace create INTENT_KV
```

2. Crear `.dev.vars` a partir de `.dev.vars.example` y poner las claves (nunca en git):

```
MANUAL_TOKEN=<clave larga y aleatoria>
GROQ_API_KEY=...
GEMINI_API_KEY=...
```

3. Subir los secretos a producción (no se imprimen en pantalla):

```powershell
npx wrangler secret bulk .dev.vars
```

4. Desplegar:

```powershell
npx wrangler deploy
```

5. Abrir la URL del Worker en el móvil y añadirla a la pantalla de inicio.

## Rotación de APIs

Basta con añadir o quitar claves en `.dev.vars` y repetir `wrangler secret bulk`. El Worker usa las que existan, en orden rotatorio, y salta a la siguiente ante error, límite de cuota o respuesta inválida.

Proveedores con adaptador listo: Groq, Cerebras, Gemini, OpenRouter, Mistral, DeepSeek, OpenAI, NVIDIA NIM y Anthropic. Una misma variable admite varias claves separadas por comas y rota entre ellas. Cualquier API compatible con OpenAI se añade con `CUSTOM_API_KEY`, `CUSTOM_BASE_URL` y `CUSTOM_MODEL`.

Si no hay ninguna clave válida, el sistema no finge: guarda una pieza de **reserva local** y la web muestra el aviso.

## Pruebas

```powershell
npm test
```

Cubren fases horarias, rotación, parseo de JSON, validación de longitudes, autorización por token, reserva local, historial, registros y el handler `scheduled`.

## Marco y límites

Este proyecto mantiene las reglas del trabajo original:

- La intención es una práctica **complementaria**, no sustituye diagnóstico, fisioterapia ni medicación.
- La imagen gris → luz blanca es **simbólica**: una forma de enfocar la atención, no luz física ni reparación demostrada.
- La IA no afirma conciencia fenomenológica ni emisión autónoma de healing; lo que sí hace, de forma verificable, es escribir un texto nuevo y coherente en cada momento.
- Nada de movimientos forzados: sin rotación externa forzada, ABER, posición de lanzamiento, estiramientos agresivos, colgarse ni press militar pesado.

Ver `docs/protocolo.md`.

---
description: 'Voces y música en Morfeo: voces Kokoro gratis, Microsoft Edge Neural TTS gratis (voz viral estilo Roblox), ElevenLabs, OpenAI o tu grabación, y música generada sin derechos.'
---

# Voces y música

## Voces Kokoro (gratis, en tu computadora)

```js
voice: 'em_alex'                                  // una voz
voice: [['em_alex', 0.6], ['am_michael', 0.4]]    // mezcla: timbre propio
voice: './voces/mi-voz.npy'                       // estilo de voz Kokoro propio (510×1×256)
```

El nombre indica el idioma (1.ª letra) y el género (2.ª letra): `e` español, `a` inglés de EE. UU., `b` inglés británico,
`f` francés, `i` italiano, `p` portugués, `j` japonés, `z` chino y `h` hindi; `f` es femenina y `m` masculina.

- **Español:** `em_alex`, `ef_dora`, `em_santa`.
- **Para mezclar con las de español:** `am_michael`, `am_onyx`, `am_puck`, `am_eric`, `am_liam`, `am_adam`, `bm_george`,
  `af_heart`, `af_bella`, `af_nova` y `af_sarah`.

| Campo del video | Para qué |
|---|---|
| `speed` | Velocidad de la voz (1.2 por defecto) |
| `lang` | Idioma de pronunciación: `es`, `en-us`, `en-gb`, `fr-fr`, `it`, `pt-br`, `ja`, `cmn` o `hi` |

Define alias para no repetir mezclas, en `morfeo.config.mjs`:

```js
voces: {narrador: [['em_alex', 0.6], ['am_michael', 0.4]]},
```

y en el video usa `voice: 'narrador'`.

## Voces Microsoft Edge Neural TTS (gratis, sin API key · voz viral de storytimes)

¿Buscas la voz clásica rápida en español de historias estilo Roblox / TikTok / Reddit? Morfeo la trae integrada de forma nativa (Microsoft Edge Neural TTS, sin clave de API y con caché automático):

```js
voice: 'roblox'                                                           // atajo nativo: es-MX-JorgeNeural (+12%)
voice: 'edge-dalia'                                                       // atajo nativo: es-MX-DaliaNeural (+10%, femenina MX)
voice: 'es-ES-AlvaroNeural'                                               // cualquier voz *Neural de Edge funciona directo
voice: {proveedor: 'edge', voz: 'es-MX-JorgeNeural', velocidad: '+15%', tono: '+2Hz'} // ajuste fino
```

Corre `npx morfeo voces --edge` para ver todos los alias listos (`roblox`, `edge-jorge`, `edge-dalia`, `edge-alvaro`, `edge-elvira`, `edge-tomas`, `edge-gonzalo`) o elígela directo en `npx morfeo estilo`. Si un video usa `estilo: 'roblox'` sin `voice`, Morfeo activa automáticamente `es-MX-JorgeNeural` (`+12%`).

Morfeo instala `edge-tts` automáticamente en su entorno Python (tanto en `npx morfeo instalar` como la primera vez que lo usas). Además, al ser gratis, `previa` y `animatica` usan directamente la voz `edge` real sin sustituirla por voz de borrador.

## ElevenLabs, OpenAI o tu servicio

Para elegir voz en ElevenLabs sin buscar a mano:

```bash
npx morfeo voces --elevenlabs                     # las 20 más usadas en español, con su ID
npx morfeo voces --elevenlabs --acento mexicano --muestras 5   # y una muestra de las 5 primeras en salida/voces/
```

Las muestras gastan unos 60 caracteres cada una; la lista no gasta nada. Mientras apruebas un video, `previa` y
`animatica` usan una voz de borrador gratis ([cómo](./estudio#aprobar-sin-gastar-tu-voz-de-pago)).

```js
voice: {proveedor: 'elevenlabs', voz: 'TU_VOICE_ID', modelo: 'eleven_multilingual_v2'}   // ELEVENLABS_API_KEY
voice: {proveedor: 'openai', voz: 'nova', instrucciones: 'tono entusiasta'}                // OPENAI_API_KEY
voice: {proveedor: async (texto) => './audio/frase.wav'}                                   // lo que quieras
```

### Eleven v4: emoción por escena

`eleven_v4` es el modelo más expresivo de ElevenLabs. Con `etiquetas` en una escena, la voz actúa la emoción (no la
lee en voz alta). v4 no acepta `speed`: usa `tempo`, que acelera la grabación sin cambiar el tono.

```js
voice: {proveedor: 'elevenlabs', voz: 'TU_VOICE_ID', modelo: 'eleven_v4', tempo: 1.15, ajustes: {stability: 0.4}}

{say: 'Nadie sabe quién lo puso ahí.', etiquetas: '[whispers]'}
```

Etiquetas que funcionan bien en Shorts: `[mysterious]` y `[curious]` en el gancho, `[excited]` en la revelación,
`[whispers]` en un secreto. Una por escena basta. Cambiar el `tempo` no vuelve a cobrar la voz.

Las claves van en el archivo `.env` de tu proyecto. Cada frase se pide una sola vez y queda en caché (`.morfeo/cache`):
si no cambias el texto, no se vuelve a pedir ni a cobrar.

## Tu propia grabación

Por escena, con `audio`. `say` sigue sirviendo para los subtítulos:

```js
{type: 'titular', say: 'Hola, soy Uriel.', audio: './grabaciones/hola.wav', texto: 'HOLA'}
```

Formatos: wav, mp3, flac u ogg (m4a y aac si tienes ffmpeg). Todas las voces pasan por la misma cadena de locutor
(ecualización, compresión y volumen parejo), así que tu grabación suena igual que las demás. Si todas las escenas
traen `audio`, el video no necesita `voice`.

## Música

```js
music: 'lofi'                                                        // generada: lofi, lofi2, chillpop, synth, house, ballad, trap
music: './musica/cancion.mp3'                                        // la tuya
music: {archivo: './musica/cancion.mp3', volumen: 0.7, inicio: 12}   // con volumen y desde el segundo 12
music: false                                                         // sin música
```

La música baja sola cuando habla la voz. Tu pista se repite si es corta y termina con un fundido. La música generada
es distinta en cada video (tono, tempo y melodía) aunque compartan estilo, y no tiene derechos de autor.

Alias en el config: `musicas: {intro: {archivo: './musica/intro.mp3', volumen: 0.8}}`.

## Efectos por acción

Desde 3.3 los efectos salen de lo que pasa en pantalla: pasos al correr, patada, red y ovación en un gol, silbato
en un penal, un objeto que aparece o se abre, el toque en una app, las estrellas de una puntuación y el golpe de cada
rótulo. Cambian un poco de tono cada vez (no suenan repetidos) y bajan cuando habla la voz.

Tus sonidos y a qué suenan las cosas, en `morfeo.config.mjs`:

```js
sonidos: {campana: './sonidos/campana.wav'},
eventosSonido: {acciones: {patear: 'campana'}, rotulos: {sello: ['campana', 0.8]}, formas: {moneda: 'campana'}},
```

`MORFEO_SONIDOS=1 npx morfeo render <id>` lista cada efecto con su segundo.

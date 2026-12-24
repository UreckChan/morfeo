---
description: 'Voces y música en Morfeo: voces Kokoro gratis, Microsoft Edge Neural TTS gratis (voz viral estilo Roblox), ElevenLabs, OpenAI o tu grabación, y música generada sin derechos.'
---

# Voces, música y efectos

<Pide guia="voces-musica" />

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
| `lang` | Idioma de pronunciación: `es`, `en-us`, `en-gb`, `fr-fr`, `it`, `pt-br`, `ja`, `cmn` o `hi`. Un guion en inglés se detecta solo |

Define alias para no repetir mezclas, en `morfeo.config.mjs`:

```js
voces: {narrador: [['em_alex', 0.6], ['am_michael', 0.4]]},
```

y en el video usa `voice: 'narrador'`.

## Voces de Edge y de TikTok (gratis, por internet) {#voces-gratuitas-de-edge-neural-tts-y-tiktok-viral-sin-api-key}

Además de Kokoro, hay dos familias gratuitas sin cuenta ni clave. La diferencia es a dónde va el texto de tu guion:

| Voz | Dónde se genera | Qué pide |
|---|---|---|
| Kokoro (`em_alex`, `gratis`…) | en tu computadora | nada; no sale nada de tu equipo |
| Edge (`edge-…`, `roblox`) | en servidores de Microsoft | internet; Morfeo te avisa al usarla |
| TikTok (`tiktok-…`) | en el servidor de un tercero, que no es TikTok | tu permiso: `terceros: true` |

### Microsoft Edge Neural TTS (`edge`) — storytimes Roblox y narradores ultra-naturales

```js
voice: 'roblox'                                                           // es-MX-JorgeNeural (+12%, storytime Roblox)
voice: 'edge-andrew'                                                      // en-US-AndrewMultilingualNeural (cálido, muy natural en español)
voice: 'edge-brian'                                                       // en-US-BrianMultilingualNeural (narrativo cercano en español)
voice: 'edge-dalia'                                                       // es-MX-DaliaNeural (+10%, femenina MX)
voice: 'es-ES-AlvaroNeural'                                               // cualquier voz *Neural de Edge funciona directo
voice: {proveedor: 'edge', voz: 'es-MX-JorgeNeural', velocidad: '+15%', tono: '+2Hz'}
```

Corre `npx morfeo voces --edge` para ver los 14 alias listos (`roblox`, `edge-andrew`, `edge-brian`, `edge-ava`, `edge-emma`, `edge-jorge`, `edge-dalia`, `edge-alonso`, `edge-paloma`, `edge-alvaro`, `edge-elvira`, `edge-tomas`, `edge-gonzalo`). Si un video usa `estilo: 'roblox'` sin `voice`, Morfeo activa automáticamente `es-MX-JorgeNeural` (`+12%`). `edge-tts` se instala solo en `npx morfeo instalar` (o automáticamente la primera vez que lo usas).

### Voces virales de TikTok (`tiktok`) — las voces clásicas de TikTok en español e inglés

```js
voice: 'tiktok'                                                           // es_mx_002 (la clásica voz masculina viral de TikTok México)
voice: 'tiktok-julio'                                                     // es_male_m3 (narrador latino)
voice: 'tiktok-mujer'                                                     // es_female_f6 (femenina en español)
voice: 'tiktok-es'                                                        // es_002 (España)
voice: 'tiktok-ghostface'                                                 // en_us_ghostface (terror / Scream)
voice: {proveedor: 'tiktok', voz: 'es_mx_002', tempo: 1.12, terceros: true}   // con permiso y tempo opcional
```

Sin permiso, el render se detiene y te dice por qué. Puedes darlo en la voz (`terceros: true`) o para todo el proyecto con
`MORFEO_VOZ_TERCEROS=1` en el `.env`. El servidor puede guardar el texto o dejar de funcionar: no lo uses con guiones privados.

Corre `npx morfeo voces --tiktok` para ver los 15 alias disponibles (`tiktok`, `tiktok-mx`, `tiktok-es`, `tiktok-julio`, `tiktok-mujer`, `tiktok-joven`, `tiktok-mama`, `tiktok-jessie`, `tiktok-narrador`, `tiktok-comedia`, `tiktok-emocion`, `tiktok-ghostface`, `tiktok-stitch`, `tiktok-rocket`, `tiktok-cody`). También puedes elegirlas directo en `npx morfeo estilo`.

## ElevenLabs (API, CLI con OAuth o MCP), OpenAI o tu servicio

Morfeo soporta **tres formas de conectar ElevenLabs**, según cómo prefieras trabajar:

1. **Por API key (directo en `npx morfeo render`):** pon `ELEVENLABS_API_KEY=...` en el archivo `.env` de tu proyecto.
2. **Por ElevenLabs CLI (OAuth en el navegador, sin copiar API keys):**
   ```bash
   npm install -g @elevenlabs/cli        # o en Mac: brew install elevenlabs/tap/elevenlabs
   elevenlabs auth login                 # abre el navegador e inicia sesión
   ```
   En tu guion usa `voice: {proveedor: 'elevenlabs', modo: 'cli', voz: 'TU_VOICE_ID', modelo: 'eleven_v4', tempo: 1.15}` (o simplemente omite `ELEVENLABS_API_KEY` en `.env` y Morfeo usará tu sesión de CLI automáticamente).
3. **Por ElevenLabs MCP (`https://api.elevenlabs.io/v1/mcp`):** conecta el servidor remoto oficial en Antigravity, Claude Code y Codex con un solo comando:
   ```bash
   npx morfeo mcp elevenlabs
   ```
   (También funciona en Claude Desktop, ChatGPT y Grok Build añadiendo el conector remoto `https://api.elevenlabs.io/v1/mcp`). Con MCP conectado, tu agente puede listar voces, generar los `.mp3` directamente (aprovechando descuentos vigentes de MCP) y pasarlos a Morfeo en cada escena con `audio: './...'`.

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

Para elegirla, moverla y recortarla escuchando el video, usa el [estudio](./editor).

Alias en el config: `musicas: {intro: {archivo: './musica/intro.mp3', volumen: 0.8}}`.

### Música famosa

Piezas que todos reconocen, de dominio público o CC0: no piden crédito.

```bash
npx morfeo musica                        # la lista, por emoción
npx morfeo musica buscar "persecución"   # las que le quedan a tu escena
npx morfeo musica oir can-can            # escucharla
```

```js
music: 'famosa:can-can'
music: {famosa: 'can-can', volumen: 0.9, inicio: 12}
```

Se descarga la primera vez que la usas y queda guardada en tu computadora.

Otras piezas gratuitas obligan a poner el crédito en la descripción de cada publicación, por eso vienen apagadas. Si lo
vas a poner, agrega `musicaConCredito: true` en `morfeo.config.mjs`; Morfeo escribe el crédito en el texto del post.

::: tip Si YouTube la reclama
A veces marca por error música clásica libre. `salida/creditos.md` guarda el enlace a la licencia para disputarlo. Los
éxitos de artistas actuales no se pueden incluir gratis: agrégalos dentro de TikTok, Reels o Shorts al publicar.
:::

## Efectos por acción

Los efectos salen de lo que pasa en pantalla: pasos al correr, patada, red y ovación en un gol, silbato
en un penal, un objeto que aparece o se abre, el toque en una app, las estrellas de una puntuación y el golpe de cada
rótulo. Cambian un poco de tono cada vez (no suenan repetidos) y bajan cuando habla la voz.

Tus sonidos y a qué suenan las cosas, en `morfeo.config.mjs`:

```js
sonidos: {campana: './sonidos/campana.wav'},
eventosSonido: {acciones: {patear: 'campana'}, rotulos: {sello: ['campana', 0.8]}, formas: {moneda: 'campana'}},
```

`MORFEO_SONIDOS=1 npx morfeo render <id>` lista cada efecto con su segundo.

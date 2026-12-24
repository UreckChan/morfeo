---
description: 'Reference for morfeo.config.mjs and estilo.json: brand, voices, styles, rendering, and the fields of a video and a scene.'
---

# morfeo.config.mjs

<Pide guia="config" />

```js
import {defineConfig} from 'morfeo';

export default defineConfig({
	estilo: 'documental',
	marca: {
		nombre: 'Mi Canal',
		logo: './logo.png',
		redes: 'YT @micanal · TikTok @micanal',
		cta: 'Sígueme para más.',
		etiqueta: 'DATO CURIOSO',
		seguir: '+ SEGUIR',
		siguiendo: 'SIGUIENDO',
	},
	voces: {narrador: [['em_alex', 0.6], ['am_michael', 0.4]]},
	musicas: {intro: {archivo: './musica/intro.mp3', volumen: 0.8}},
	estilos: {'mi-marca': {base: 'minimal', colores: {acento: '#00E0A0'}}},
	personajes: {neto: {poses: {normal: './personajes/neto.png'}}},
	componentes: {Barras: './escenas/Barras.tsx'},
	fuentes: {Poppins: './fuentes/Poppins-Bold.ttf'},
	imagenes: {proveedor: 'openai', estilo: 'ilustración plana'},
	videos: './videos.mjs',
	guiones: './guiones',
	assets: './assets',
	salida: './salida',
	render: {calidad: 'alta', gl: 'angle', concurrencia: null, miniatura: true, portada: true, consejos: true, nombreArchivo: 'titulo'},
});
```

| Key | What it is |
|---|---|
| `estilo` | Default style for videos. See [Styles](../guia/estilos) |
| `marca` | Name, logo (square image), social networks, what the voice says at the end, the hook's label and the button text |
| `voces` | Voice aliases. See [Voices](../guia/voces-musica) |
| `musicas` | Music aliases |
| `musicaConCredito` | `true` enables the [famous music](../guia/voces-musica#musica-famosa) that requires credit (off by default) |
| `estilos` | Your styles, with `base` to inherit from an existing one |
| `personajes` | Characters with poses. See [Characters](../guia/series#personajes) |
| `componentes` | React components. See [Components](../guia/componentes) |
| `ambientes` | Your own 3D places: `{'estadio-por-partes': './lugares/Estadio.tsx'}`. See [Custom elements](../guia/elementos-propios) |
| `sistemas` | Your own systems for explaining [how something works](../guia/como-funciona#si-el-tuyo-no-existe) |
| `piezas` | Your own 3D objects: `{balanza: './piezas/Balanza.tsx'}` |
| `escenarios` | Your own 2D backgrounds: `{glorieta: './escenarios/Glorieta.tsx'}` |
| `personajes3d` | Your own 3D characters (a look): `{abuelo: {piel, pelo, ropa, pantalon, peinado}}` |
| `fuentes` | Your own fonts `{Nombre: './archivo.ttf'}`; use them in `tema.fuentes` or in a text's `fuente` |
| `imagenes` | Provider and graphic line for AI images |
| `videos` | A file with `{id: video}`, or a folder (`./videos.mjs` by default) |
| `guiones` | Folder with one video per file (`./guiones` by default) |
| `assets` | Folder for your images, videos and models (`./assets` by default) |
| `salida` | Folder for finished videos (`./salida` by default) |
| `render.calidad` | `alta`, `media` or `ligera`. By default `media` for videos with a `mundo` (the camera is always moving and they would weigh twice as much) and `alta` for the rest |
| `render.crf` | Forces an exact quality value (lower is better; `alta` = 18, `media` = 21, `ligera` = 24) |
| `render.consejos` | Show the structure advice (`npx morfeo revisar`) when rendering. `false` turns it off |
| `render.fps` | Frames per second, 30 or 60: `{vertical: 60, horizontal: 30}` is the default; a single number applies to both |
| `render.resolucion` | `'1080p'` (Full HD, the default), `'2k'` or `'4k'`. See [resolution](../guia/largos#full-hd-2k-y-4k) |
| `render.subtitulosArchivo` | `false` removes the `.srt` and `.vtt` that come with long videos |
| `render.gl` | `angle` uses the graphics card (default on Apple Silicon Macs and on Windows, around 4 times faster) and `swangle` works on any computer. If the GPU fails, it retries on its own with `swangle` |
| `render.concurrencia` | Frames in parallel. By default Morfeo picks a safe value and, if the browser crashes, retries with fewer |
| `render.miniatura` | Generate each video's `.jpg` |
| `render.portada` | Generate `<título> (portada).jpg` with the big title and your brand. `false` turns it off |
| `render.nombreArchivo` | `titulo` (default: `salida/<Título>.mp4`, ready to upload) or `id` |

## estilo.json {#estilo-json}

`npx morfeo estilo` creates it from a page. It sits next to `morfeo.config.mjs` and is applied on top of it: all videos
come out that way unless one sets its own `estilo`, `voice` or `speed`.

```json
{
	"nombre": "Datos Rápidos", "siglas": "DR", "redes": "TikTok @datosrapidos",
	"base": "documental", "colores": {"acento": "#FF5A3C", "subtitulo": "#4C8DFF"},
	"letra": "Bebas Neue", "voz": [["em_alex", 0.6], ["am_michael", 0.4]],
	"ritmo": "agil", "cierre": "Guárdalo para cuando te pregunten."
}
```

| Key | What it is |
|---|---|
| `nombre`, `siglas`, `redes` | Your brand (the initials go in the circle if there is no logo) |
| `base`, `colores` | The style it inherits from, and the accent and subtitle colors |
| `letra` | Headline and cover typeface (downloaded automatically to `fuentes/`) |
| `voz` | Default voice: Kokoro or `{proveedor: 'elevenlabs', voz: 'ID'}` |
| `ritmo` | `pausado`, `natural` or `agil`: speed of the voice and the animations |
| `cierre` | What the voice says in the final scene |

## A video {#un-video}

| Key | What it is |
|---|---|
| `title` | Title for publishing (appears in `npx morfeo lista`, `salida/resumen.json` and `salida/<id>.txt`) |
| `descripcion`, `tags` | Description and tags for publishing; they go in `salida/<título>.txt` with the title and credits |
| `hooks` | 3 backup hooks (alternative first lines) for trying another version; they go at the end of the `.txt` |
| `fuentes` | Where the facts come from: `['INEGI 2024']` or `[{texto, url}]`; they go in the `.txt` |
| `portada` | Big text on the cover (the title by default); `*word*` in color; `false` for no cover |
| `formula` | Story formula (`serie`, `mito`, `construiste`…): `revisar` gives specific advice. See [Formulas](../guia/historias) |
| `estilo`, `tema` | Style and style adjustments for this video |
| `voice`, `speed`, `lang` | Voice. See [Voices](../guia/voces-musica) |
| `music` | Music |
| `hud` | Fixed layers on top of the whole video. See [HUD](../guia/series#hud) |
| `mundo` | A set that lasts the whole video, which the camera travels using each scene's `toma`. See [World](../guia/mundo) |
| `lugares` | Several worlds `{nombre: [...]}`; each scene picks one with `lugar`. See [Stories](../guia/historias#varios-lugares-en-un-video) |
| `serie` | Fixed pill at the top for series: `'MI SERIE · EP. 2'` |
| `formato` | `'vertical'` (default) or `'horizontal'`. See [long videos](../guia/largos) |
| `fps`, `resolucion` | 30 or 60; `'1080p'`, `'2k'` or `'4k'` |
| `capitulos` | `[{titulo, scenes, musica}]` instead of `scenes`, for long videos |
| `shorts` | Sections of the long video that also come out as vertical shorts |
| `horaDeVoz` | `false` stops «esa noche» (that night) or «empezó a llover» (it started to rain) from changing the place's time and weather |
| `calidad` | Quality of this video (`alta`, `media`, `ligera`) |
| `scenes` | The scenes. See [Scenes](../guia/escenas) |
| `miniaturaEn` | Second for the thumbnail (by default, when the first scene finishes assembling). It comes out without subtitles |
| `meta` | Free-form data copied to `salida/resumen.json` |

## A scene {#una-escena}

Besides `say`, `show`, `type` and `capas` (see [Scenes](../guia/escenas)):

| Key | What it is |
|---|---|
| `claves` | Words highlighted in the subtitle |
| `rotulo`, `rotuloEn` | The moment's big text and the word on which it enters |
| `rotuloEstilo` | `normal`, `contorno`, `pastilla`, `sello`, `paso` (with `rotuloPaso`), `pixel` or `placa` (with `rotuloPie`); `rotuloColor`, `rotuloInclinar`, `rotuloY` |
| `modo`, `modoEn`, `modoHasta` | `rayosx`, `plano`, `holograma` or `esquema` on a word. See [X-ray](../guia/looks#rayos-x-plano-y-holograma) |
| `toma` | 2D world camera. See [World](../guia/mundo) |
| `lugar` | Which of the `lugares` it happens in |
| `transicion` | How it enters (also when changing place) |

## Environment variables {#variables-de-entorno}

| Variable | What for |
|---|---|
| `ANTHROPIC_API_KEY` | Scripts with Claude (and `--investigar`) |
| `OPENAI_API_KEY` | OpenAI images, poses and voices |
| `ELEVENLABS_API_KEY` | ElevenLabs voices |
| `POLYPIZZA_API_KEY` | Optional: adds Poly Pizza's 10,000+ models to the 3D library |
| `MORFEO_HOME` | Where to keep Python, voices, Whisper and the browser (`~/.morfeo` by default) |
| `MORFEO_PYTHON` | Use a specific Python when installing |
| `MORFEO_GL` | Same as `render.gl` |
| `MORFEO_NAVEGADOR` | Use a Chrome you already have |
| `MORFEO_CONCURRENCIA` | Frames in parallel (same as `render.concurrencia`) |

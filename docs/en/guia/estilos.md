---
description: 'The 36 visual styles in Morfeo for Shorts, TikTok and Reels: horror, paper, shadow, roblox, sports, esports, cultural, viral, noir, blueprint, diorama, 3D and more.'
---

# Styles

<Pide guia="estilos" />

The style defines the background, colors, fonts, subtitle type, transitions and camera movement.
Choose it per video (`estilo: 'documental'`) or for the whole project in `morfeo.config.mjs`. `npx morfeo estilos` lists them.

<div class="estilos">

| | Style | What for |
|---|---|---|
| ![](/img/datos-curiosos.jpg) | **`datos-curiosos`** | The classic: purple background, big outlined text, 3D pixel icons. Its own scenes: `title`, `year`, `text`, `icon`, `compare`, `card`, `dialog` |
| ![](/img/explicativo.jpg) | **`explicativo`** | Tutorials: light paper, black and red headlines, `// paso 1` labels, cards and phones |
| ![](/img/documental.jpg) | **`documental`** | Nature and science: deep blue, light rays, bubbles, chips with facts |
| ![](/img/mesa.jpg) | **`mesa`** | Money and growth: a wooden table under a spotlight, 3D objects, LCD counters |
| ![](/img/historia.jpg) | **`historia`** | Mystery: the apartment at night by default, a spotlight, silhouettes, “DÍA 10” signs |
| ![](/img/serie.jpg) | **`serie`** | Series with a character in their room: HUD (days, bars), VS cards, “¡comenta!”, block subtitles |
| ![](/img/infografia.jpg) | **`infografia`** | Flat infographic: gauges, bars, bubbles, X-rays, boxed subtitles |
| ![](/img/3d.jpg) | **`3d`** | Your Blender scenes with a camera path, one big word at a time |
| ![](/img/ilustrado.jpg) | **`ilustrado`** | Tales and animals: the animated forest by default, or your own illustrated set |
| ![](/img/estilo-maqueta.jpg) | **`maqueta`** | Long explainers (90–130 s) in a low-poly 3D diorama with a ground cutaway: one word at a time in the center, outlined titles, arrow labels attached to objects. See [3D model](./maqueta) |
| ![](/img/estilo-minimal.jpg) | **`minimal`** | Dark and clean, for anything |
| ![](/img/estilo-caricatura.jpg) | **`caricatura`** | “What would you do?” stories and POV tales: big-headed 2D characters with thick outlines (the `caricatura` layer), capital subtitles with the spoken word in yellow, hard cuts |
| ![](/img/estilo-linea.jpg) | **`linea`** | Serious explainers (finance, business, habits): black background with a spotlight, named pictogram people, outline icons that draw themselves and boxed figures. See [Business, sports and life stories](/en/guia/temas-serios) |
| ![](/img/estilo-corporativo.jpg) | **`corporativo`** | Companies and reports: light dotted background, navy, white cards, charts and KPIs |
| ![](/img/estilo-pizarra.jpg) | **`pizarra`** | A whiteboard lesson: dark ink, marker icons, step-by-step processes |
| ![](/img/estilo-datos.jpg) | **`datos`** | A metrics dashboard: midnight blue with a grid, aqua figures (finance, technology) |
| ![](/img/estilo-halo.jpg) | **`halo`** | One big object in a studio with a halo of light behind, clean type |
| ![](/img/estilo-tech.jpg) | **`tech`** | Tech reviews: a dark showcase with a lime accent, kicker on top («• ETIQUETA» + headline) |
| ![](/img/estilo-leyenda.jpg) | **`leyenda`** | Stories about games and sports: a showcase with a golden accent, Bebas Neue type |
| ![](/img/estilo-estante.jpg) | **`estante`** | Tips and collections: the object on a wooden shelf with a plaque and a mascot |
| ![](/img/estilo-juego-v.jpg) | **`juego`** | Challenges and mobile games: spinning sun rays, chunky outlined type, candy colors, and everything bounces. Goes with the [challenge](/en/guia/en-accion#retos-de-juego-de-celular) layers |
| ![](/img/estilo-deportivo.jpg) | **`deportivo`** | Sports broadcast and analysis: midnight blue with floodlights, `editorial` title with a vertical bar (`| ETIQUETA` + `rotuloPie`) and block subtitles in a cobalt blue box |
| ![](/img/estilo-esports.jpg) | **`esports`** | Video game tournaments, F1 and competition: a dark arena with electric magenta + cyan accents, `Space Grotesk` and a neon `editorial` bar |
| ![](/img/estilo-cultural.jpg) | **`cultural`** | Art, museums, history and literature: warm cream paper, `Playfair Display`, terracotta + gold accents and elegant plaques |
| ![](/img/estilo-roblox.jpg) | **`roblox`** | Viral Roblox-style storytime: uses `bloques` characters by default, `Fredoka`, white/yellow `pop` subtitles, a red sticker and fast springy cuts |
| ![](/img/estilo-viral.jpg) | **`viral`** | 3D humor and absurd escalations: a clean bright background, one giant centered word in 5 rotating colors and slanted ribbons |
| ![](/img/estilo-noir.jpg) | **`noir`** | Mystery and true crime: deep charcoal, a diagonal light beam, film grain, crimson accent, `cine` subtitles and `periodico` headlines |
| ![](/img/estilo-blueprint.jpg) | **`blueprint`** | Engineering and science from the inside: CAD navy with a cyan grid, `Space Grotesk` + `JetBrains Mono` and titles in a technical `recuadro` |
| ![](/img/estilo-terror.jpg) | **`terror`** | Night tales, creepypastas and mystery: film grain, a heavy vignette, `terror` / `susurro` / `cinta-vhs` titles and trembling subtitles (`mundoHistoria` + `reparto`) |
| ![](/img/estilo-papel.jpg) | **`papel`** | A tactile collage on cream dotted paper: cut-out stickers with a black border and hard shadow (`burbuja`, `pip`, `avatar-esquina`) |
| ![](/img/estilo-sombra.jpg) | **`sombra`** | Viral chiaroscuro in obsidian with a crimson/neon halo, `cinetico` subtitles, `hotspot` and high-impact cuts (`zoom-golpe`) |
| ![](/img/estilo-grabado.jpg) | **`grabado`** | History and biographies: ink and hatching like an antique engraving, in 2D and in 3D places |
| ![](/img/estilo-archivo.jpg) | **`archivo`** | 20th-century events: old film, grain and faded color |
| ![](/img/estilo-acuarela.jpg) | **`acuarela`** | Tales and history: paper, color washes and soft edges |
| ![](/img/estilo-manual.jpg) | **`manual`** | How it works or how it is assembled: a clean-lined technical manual |
| ![](/img/estilo-radiografia.jpg) | **`radiografia`** | Seeing inside: everything becomes an X-ray plate. Goes with [How it works](/en/guia/como-funciona) |

</div>

## Illustrated sets {#escenarios-ilustrados}

![Sets](/img/escenarios.jpg)

Five animated sets so a character is never left over an empty background: `bosque` (stars, a moon with a singing face, fireflies), `cuarto` (window, poster, calendar and, as a layer, the desk with an RGB keyboard), `departamento` (city through the window, lamp, TV), `tunel` (the train arrives on the word you say) and `pasillo` (the door shakes when someone knocks).

```js
fondo: {tipo: 'escenario', nombre: 'bosque', paneo: 80, luna: {cara: true, cantar: 'canta'}}
```

`serie` uses the bedroom, `ilustrado` the forest and `historia` the apartment by default.

## Changing a style for one video {#cambiar-un-estilo-para-un-video}

With `tema` you change whatever you like about the style in that video:

```js
{
	estilo: 'documental',
	tema: {
		colores: {acento: '#FFD43B'},
		fondo: {tipo: 'imagen', src: 'oceano.jpg', oscurecer: 0.3},
		subtitulos: {tipo: 'palabra'},
		particulas: {tipo: 'estrellas', cantidad: 40},
	},
	scenes: [/* ... */],
}
```

Each scene also accepts `tema` and `fondo` just for itself.

## Creating your style {#crear-tu-estilo}

In `morfeo.config.mjs`, based on an existing one:

```js
estilos: {
	'mi-marca': {
		base: 'minimal',
		colores: {acento: '#00E0A0', acento2: '#FF4D8D'},
		fondo: {tipo: 'degradado', colores: ['#0B1E2D', '#02070C']},
		subtitulos: {tipo: 'bloque', resalte: '#00E0A0'},
		fuentes: {titulo: 'Poppins'},   // your own font, see the reference
		transicion: 'deslizar',
	},
},
estilo: 'mi-marca',
```

## Cloning a video's style {#clonar-el-estilo-de-un-video}

Saw a video and want that look? Morfeo measures it and builds a similar style:

```bash
npx morfeo clonar ~/Descargas/el-video.mp4 --nombre osos
```

- **What it measures:** how often it cuts, light, contrast and colors, where the subtitles go, how fast it talks, what kind of place
  it is (outdoors, indoors, underwater or flat 2D), the time of day the sky suggests and which animal it talks about.
- **What it writes:**
  - `estilos/osos.json`: the style. Use it with `estilo: 'osos'` in any video. It includes the color grade, how
    often it cuts (`cadaCorte`), where the subtitles go and the voice speed; each video can change them.
  - `guiones/osos-borrador.mjs`: a script with the same pace, the measured place (for example the edge of a pine forest at
    dusk with its colors) and similar shots. Replace each `say` with your text.
  - `salida/estilo-osos.md`: what it measured and what can't be copied.
- **What it doesn't copy:** nothing from the original video (no frames, voice or text). Only numbers are kept.

```js
// what comes out in the draft of a video about bears at dusk
ambiente: {nombre: 'linde', hora: 19.4, persona: {especie: 'oso', expresion: 'furioso'},
	opciones: {fondo: 'pinos', cielo: ['#3A1E30', '#8F4F54'], suelo: '#859C50', siluetas: '#28423D'}},
```

## Letting the style learn with every video {#que-el-estilo-aprenda-con-cada-video}

Every time you make a video (render or animatic) with a cloned style, Morfeo compares it with the original video and says
how close it is:

```text
[1/1] osos-01: listo en 30 s
    parecido a su estilo: 60/100 · el siguiente video arranca con el grado aprendido (color 87 → 98)
```

- **It learns by itself:** it finds the color grade that would have brought it closest and uses it in the next video with that style.
  It doesn't redo the one already made.
- **Your vote decides:** `npx morfeo aprobar osos-01` makes that video a reference for the style and locks its grade (it no longer changes
  by itself). `npx morfeo rechazar osos-01` stops using what was learned from it.
- **It works with any style:** if you approve videos in a style you didn't clone, those videos become its reference.
- `npx morfeo ajustar osos-01` gives the score whenever you want. What was learned lives in `~/.morfeo/aprendido/`.
- If a video sets its own `grado`, that one wins.

## What can be adjusted {#que-se-puede-ajustar}

| Key | Values |
|---|---|
| `fondo` | `{tipo: 'color', color}` · `{tipo: 'degradado', colores, angulo}` · `{tipo: 'imagen', src, oscurecer, desenfoque}` · `{tipo: 'video', src}` · `{tipo: 'escenario', nombre}` |
| `rayos` | `{color, fuerza}`: light rays from above |
| `foco` | `{color, x, y, radio, fuerza}`: a spotlight |
| `vineta` | `0` to `1`: darkens the edges |
| `textura` | `'papel'`, `'grano'` or `'ninguna'` |
| `particulas` | `{tipo: 'burbujas' \| 'polvo' \| 'estrellas' \| 'nieve' \| 'confeti', cantidad, color}` |
| `colores` | `texto`, `acento`, `acento2`, `suave`, `tarjeta`, `tarjetaTexto`, `borde` |
| `fuentes` | `titulo`, `texto`, `mono` |
| `subtitulos` | `tipo` (`karaoke`, `bloque`, `palabra`, `pop`, `ninguno`), `y`, `tam`, `color`, `pendiente`, `resalte`, `fondo`, `maxPalabras` |
| `transicion` | `'corte'`, `'fundido'`, `'deslizar'` or `'zoom'` |
| `marca` | `'esquina'` (avatar and name at the top left) or `'ninguna'` |
| `zoomLento` | A gentle push-in on each scene (`1` or `0` = no movement) |

<style>
.estilos img { width: 120px; min-width: 120px; border-radius: 8px; }
.estilos td:first-child { width: 132px; }
</style>

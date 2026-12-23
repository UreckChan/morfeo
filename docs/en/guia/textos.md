---
description: 'Text in Morfeo 3.0: 50 typefaces that download themselves, 15 new title styles, custom titles, new subtitles, color grading, per-video art direction and new landscapes.'
---

# Text, color and variety

## Typefaces {#tipografias}

Around 50 free typefaces (OFL/Apache) from the Google Fonts repository. Write the name and Morfeo downloads it the first time,
with all its weights:

```js
// in the channel's style
estilos: {mio: {base: 'documental', fuentes: {titulo: 'Bebas Neue', texto: 'Nunito'}}}
// in a title
{say: '…', rotulo: 'Años después', rotuloEstilo: 'cine', rotuloFuente: 'DM Serif Display'}
// in any layer with text
{tipo: 'kpi', valor: 38e9, fuente: 'Oswald'}
```

| Type | Typefaces |
|---|---|
| Condensed | Bebas Neue, Oswald, League Gothic, Big Shoulders Display, Barlow Condensed, Fjalla One, Teko, Staatliches |
| Rounded | Nunito, Fredoka, Baloo 2, Quicksand, Varela Round |
| Serif | Playfair Display, DM Serif Display, Abril Fatface, Lora, Alfa Slab One |
| Sans | Poppins, Rubik, Space Grotesk, Sora, Unbounded, Syne, Kanit |
| Display | Archivo Black, Luckiest Guy, Bangers, Lilita One, Russo One, Titan One, Black Ops One, Rubik Mono One, Passion One, Bungee, Righteous, Shrikhand, Monoton, Orbitron, Audiowide, Press Start 2P, Chakra Petch |
| Handwritten | Pacifico, Caveat, Permanent Marker, Patrick Hand, Dancing Script, Lobster, Gloria Hallelujah |
| Typewriter | Space Mono, Courier Prime |

A typeface of your own: `fuentes: {'MiLetra': './fuentes/MiLetra.ttf'}` in the config.

## New title styles {#rotulos-nuevos}

<figure><img src="/img/rotulos-3.jpg" alt="The 15 new title styles" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The 15 title styles in 3.0, each with a different typeface</figcaption></figure>

`rotuloEstilo`: `tarjeta` (big figure with a subtitle), `etiqueta` (colored pill), `cinta` (caution tape),
`neon`, `sticker`, `marcador` (highlighter), `periodico` (front page), `cine` (black bars), `maquina` (letter by
letter), `glitch`, `comic`, `precio`, `recuadro`, `degradado` and `subrayado`. All accept `rotuloColor`,
`rotuloColor2`, `rotuloY`, `rotuloTam` and `rotuloFuente`; `tarjeta`, `etiqueta`, `periodico` and `cine` have a second
line with `rotuloPie`.

Since 3.3 also: `kicker` (a small «• ASÍ» tag with `rotuloPie` and a big headline at the top left, as in
tech reviews) and `onomatopeya` («¡PLAF!», «¡POP!»: letters falling one after another, action lines, a camera
hit and sound). Each title style has its sound (a stamp thuds, a typewriter types).

**Custom titles**: a React component that receives `{texto, t, pie, color, color2, fuente, fuenteTexto, tam, y,
mayusculas, claro}`:

```js
// morfeo.config.mjs
rotulos: {grafiti: './rotulos/Grafiti.tsx'},
// script
{say: '…', rotulo: 'Barrio', rotuloEstilo: 'grafiti'}
```

## New subtitles {#subtitulos-nuevos}

In the style's `tema` (`subtitulos: {tipo}`): `cine` (at the bottom, on a dark strip), `llenado` (each word fills with
color as it is said), `resaltador` (a highlighter sweeps behind), `neon` and `maquina`.

## Making every video look different {#que-cada-video-se-vea-distinto}

<figure><img src="/img/variedad-3.jpg" alt="The same place in three videos" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The same office in three videos: another person, another tone for walls and floor, another color</figcaption></figure>

- **The person and the background people** change with every video (in a series they stay the same).
- **Set variant**: walls, floor and furniture take on another tone per video. `ambiente: {nombre, variante: false}` turns it off.
- **Color grade**: `grado: 'calido' | 'frio' | 'vivo' | 'pastel' | 'dramatico' | 'sepia' | 'noche' | 'desaturado'`
  on the video or on a scene. If you don't say, Morfeo picks one per video; `direccion: false` turns it off.
- **Warning**: `npx morfeo revisar <id>` (and `render`) tells you if a video is too similar to the last ones you made
  (same place, character style, titles and color) and what to change.

## Landscapes {#paisajes}

<figure><img src="/img/paisajes-3.jpg" alt="The 14 landscapes" loading="lazy" style="width:60%;border-radius:12px"><figcaption>The 14 landscapes: the earlier ones with more detail, and the new canyon, volcano, river, meadow, jungle and waterfall</figcaption></figure>

Terrain with fractal relief and ridges, rock on the slopes, snow with an irregular edge, a gradient sky with sun,
turquoise water at the shore and blue in the deep, and rocks, bushes, grass and flowers that change place in every video.
New: `canon`, `volcan`, `rio`, `pradera`, `selva` and `cascada` (`ambiente: 'auto'` also picks them).

## Polished 2D {#_2d-con-acabado}

2D styles have soft light and a vignette, and some have paper or grain (`acabado: 'luz' | 'papel' | 'grano' | 'ninguno'`).
Cartoons have shading and highlights as in animation.

## New, used or broken objects {#objetos-nuevos-usados-o-rotos}

```js
{say: 'Así quedó la tele.', objeto: {forma: 'tele', estado: 'roto'}}
{say: 'Y el celular se cayó.', objeto: {forma: 'celular', romper: {en: 'cayó', tipo: 'estrellar'}}}
```

States: `nuevo`, `usado`, `gastado`, `sucio`, `oxidado`, `quemado`, `maltratado`, `roto`, `destrozado`. Hits:
`estrellar`, `romper`, `aplastar`, `choque`, `explotar`, `caer`, `quemar` (with fragments, sparks, smoke and their sound).
It works with any object: Morfeo's pieces, library models, your own pieces and, in your worlds, by wrapping anything
in `<Desgaste>` (a car that crashes, a screen that shatters).

## From the inside {#por-dentro}

<figure><img src="/img/adentro-3.jpg" alt="Open objects with one piece highlighted" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Cartridge, console, controller, phone, TV, car, house, a clock with custom pieces and a rocket that comes apart</figcaption></figure>

When the voice says what is inside something, the object opens and the piece being named glows, moves closer and carries its
label:

```js
{say: 'Dentro de cada cartucho va una pila de reloj.', objeto: {forma: 'cartucho'}}   // opens by itself
{say: 'El motor del carro.', objeto: {forma: 'carro', adentro: {resaltar: 'motor'}}}
{say: 'La soldadura del chip.', objeto: {forma: 'consola', adentro: {modo: 'rayos', resaltar: 'soldadura'}}}
```

If the voice says “dentro”, “adentro” (inside) or “componentes” (components), it opens by itself and highlights the piece it names (`adentro: false`
turns it off). Modes: `abrir` (the casing lifts; default), `rayos` (becomes transparent) and `despiece` (the pieces
separate). Also: `en` (when it opens), `resaltarEn` (by default, when the voice names the piece), `etiqueta`
(text or `false`) and `color`.

| Object | Pieces |
|---|---|
| `cartucho` | placa, juego (the chip), memoria (the saved game), pila, controlador, reloj, contactos, capacitor |
| `consola` | placa, procesador, grafica, soldadura, disipador, ventilador, fuente, disco, lector, memoria |
| `control` | placa, procesador, palancas, botones, vibracion, pilas, gatillos |
| `celular`, `tableta` | bateria, placa, procesador, memoria, camara, bocina, conector, vibracion |
| `tele`, `monitor` | panel, luces (LED), placa, procesador, fuente, bocinas |
| `carro` | motor, bateria, radiador, transmision, flecha, tanque, escape, frenos, amortiguadores, llantas, asientos, volante, chasis |
| `casa` | cimientos, castillos, varillas, muros (bricks), losa, tuberia, cables, piso |

It accepts synonyms (“batería”, “ladrillos”, “cableado”). Any other object comes apart by itself, or builds its interior with
Morfeo's 3D pieces:

```js
objeto: {forma: 'reloj', adentro: {
	piezas: [{nombre: 'engrane', forma: 'engrane', pos: [0, 0, 0], escala: 0.35}, {nombre: 'resorte', forma: 'resorte', pos: [0.4, -0.3, 0], escala: 0.2}],
	resaltar: 'engrane',
}}
```

It works the same way in `modelo` layers.

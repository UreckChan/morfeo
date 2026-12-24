---
description: 'Text in Morfeo: titles, subtitles, 50 typefaces that download themselves, color grading and how to make every video look different.'
---

# Text and color

<Pide guia="textos" />

## Text on two levels {#texto-en-dos-niveles}

- **Subtitle**, small at the top (type `seleccion` in documental, ilustrado, historia and mesa). `claves: ['palabra']` on the
  scene picks the highlighted word.
- **Title** (`rotulo`): 2–4 big words that sum up the moment: `rotulo: '¿CUÁNTO *SUBIÓ*?'`, `rotuloEn: 'palabra'`.
- **Series**: `serie: 'MI SERIE · PARTE 5'` on the video puts a fixed pill at the top.
- **Header**: `cabecera: 'El control *más vendido* de la historia'` on the video keeps the hook headline fixed
  at the top for the whole video, with the words between asterisks in a colored box (`{texto, color, tam, y}` to adjust it;
  `cabecera: false` on a scene removes it there; it doesn't appear in the ending).

### Title styles {#estilos-de-rotulo}

| `rotuloEstilo` | What it looks like | Options |
|---|---|---|
| `normal` / `contorno` | Big in the center; with outline, white with a dark border | `rotuloInclinar` |
| `pastilla` | A slanted dark box: “¡CUIDADO!” | `rotuloInclinar` |
| `sello` | A slanted rubber stamp with worn ink that slams down (with sound): “¡SIN LUZ!” | `rotuloColor` (red by default), `rotuloInclinar`, `rotuloY` |
| `paso` | A headline at the top left with the key word in color and a numbered badge | `rotuloPaso: 3`, `rotuloColor` |
| `pixel` | Video game lettering in a colored box; the letters come out one by one | `rotuloColor: 'verde'` (right) or `'rojo'` (wrong) |
| `placa` | A documentary date plaque: golden frame, dark background and gold letters with a gleam that crosses them on entry. `' / '` breaks lines: `'13 DE AGOSTO / DE 1971'` | `rotuloPie` (small text below), `rotuloColor` (the gold), `rotuloY` |

`rotuloColor` accepts `rojo`, `verde`, `azul`, `amarillo`, `naranja`, `gris`, `negro`, `morado` or any CSS color.

```js
{say: 'Y el portón se fue rodando por la calle.', rotulo: '¡SE FUE RODANDO!', rotuloEstilo: 'sello', rotuloEn: 'rodando'}
{say: 'Primero, un sensor bajo el pavimento.', rotulo: 'UN *SENSOR* BAJO TIERRA', rotuloEstilo: 'paso', rotuloPaso: 1}
{say: 'Diez años después, duerme mejor.', rotulo: 'RESULTADO', rotuloEstilo: 'pixel', rotuloColor: 'verde'}
{say: 'Todo empezó en mil ochocientos noventa y ocho.', show: 'Todo empezó en 1898.', rotulo: '1898', rotuloEstilo: 'placa', rotuloPie: 'LA HABANA'}
```

With `palabra` or `pop` subtitles, `tema: {subtitulos: {coloresClave: ['#FF3B30', '#FF9F0A', '#FFD60A', '#34C759']}}`
paints each key word with the next color in the list.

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

## More title styles {#rotulos-nuevos}

<figure><img src="/img/rotulos-3.jpg" alt="15 title styles" loading="lazy" style="width:100%;border-radius:12px"><figcaption>15 of the title styles, each with a different typeface</figcaption></figure>

`rotuloEstilo`: `tarjeta` (big figure with a subtitle), `etiqueta` (colored pill), `cinta` (caution tape),
`neon`, `sticker`, `marcador` (highlighter), `periodico` (front page), `cine` (black bars), `maquina` (letter by
letter), `glitch`, `comic`, `precio`, `recuadro`, `degradado` and `subrayado`. All accept `rotuloColor`,
`rotuloColor2`, `rotuloY`, `rotuloTam` and `rotuloFuente`; `tarjeta`, `etiqueta`, `periodico` and `cine` have a second
line with `rotuloPie`.

Also: `kicker` (a small «• ASÍ» tag with `rotuloPie` and a big headline at the top left, as in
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

## More subtitles {#subtitulos-nuevos}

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

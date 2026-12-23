---
description: 'One world per video in Morfeo: a travelling camera, annotations attached to objects, titles, X-rays and a structure review.'
---

# World, annotations and structure

New in 0.2. What makes a video look “produced” rather than like loose objects in the middle of a background.

## One world per video {#un-mundo-por-video}

Instead of changing background in every scene, the video lives in **one world** (normally a component of yours, larger
than the frame) and the camera travels between **shots**: wide → detail → close-up.

```js
export default {
	estilo: 'ilustrado',
	mundo: [{tipo: 'componente', nombre: 'MiBosque', x: 540, y: 960, entrada: 'ninguna'}],
	scenes: [
		{say: 'En lo profundo del bosque…', toma: {x: 1080, y: 960, zoom: 0.6}},
		{say: 'vivía un oso.', toma: {x: 700, y: 1100, zoom: 1.2, duracion: 1.2}},
		{say: 'que no podía dormir.', toma: {a: {zoom: 1.5}}},
	],
};
```

- `toma`: the point of the world that sits at the center (`x`, `y`), `zoom`, `giro`. The camera travels from the previous shot over
  `duracion` seconds (`corte: true` jumps) and then drifts slowly (`deriva`) or moves to `a`.
- The world component receives `t`, `cuando('palabra')`, `escena` (1, 2, 3…), `tEscena`, `inicios` and `camara`.
- A layer with `enMundo: true` lives in world coordinates and moves with the camera.

## Kit for custom scenes {#kit-para-escenas-a-medida}

The quickest way to start is with a base that already renders:

```bash
npx morfeo nuevo-video mi-video --look 2d     # or --look 3d
```

It creates `guiones/mi-video.mjs` and `escenas/MundoMiVideo.tsx` (already registered in `componentes`) with the full structure:
hook, labels, question, reveal and ending. Change the text and the world from there.

```tsx
import {Persona2D, Globo, CiudadNoche, Paralaje} from 'morfeo/kit';       // 2D, inside an <svg>
import {Lienzo3D, Persona3D, Ciudad, Camino, Terreno, Tubo} from 'morfeo/kit';   // 3D
import {GraficaBarras, GraficaLinea, Comparacion, Lupa} from 'morfeo/kit';  // 2D charts
```

Any topic can go in 2D or 3D; the kit doesn't tie the look to the type of video.

- **2D characters:** `Persona2D` (skin, hair, `peinado`, clothes, `complexion`, `accesorio`), with `expresion` (feliz, triste,
  enojado, sorpresa, miedo, dormido, pensativo, neutral), `pose` (parado, caminar, señalar, brazosArriba, pensar, cruzado,
  sentado), `estados: [{en, expresion, pose}]` to change along with the story and `habla: [[inicio, fin]]` to move the mouth.
  `silueta` turns it into a single-color figure. `Multitud` lines several up in rows and `Globo` is a speech bubble
  (`en`, `hasta`, `pensar`).
- **2D sets:** `CiudadNoche`, `Cuarto`, `Campo`, `Calle`, `Oficina` and `Mar`, wider than the frame so the
  camera can travel along them. Loose pieces: sky, stars, moon, mountains, pines, ground, grass, fireflies, `ConoLuz` and
  `Paralaje` (layers that move differently with the camera).
- **3D:** `Lienzo3D` (`luz="dia"` or `luz="calida"`) with `Persona3D` (with a face and the same expressions and poses),
  `Ciudad`, `Camino`, `Cuarto3D`, `Terreno`, `Tubo` (with water), `Arbol`, `Casa`, `Agua`, `Mesa`, `Pila` and `Bloque`; for
  dioramas, the [3D model](./maqueta) pieces. In 3D the camera lives inside the component: one shot per scene based on
  `escena`/`tEscena`.
- **2D charts:** `GraficaBarras`, `GraficaLinea`, `Comparacion` (before/after) and `Lupa`; they draw themselves starting at `en`.
- Use a single `Lienzo3D` per video and animate everything with `t` (no `useFrame`).
- With `show`, word-driven moments are looked up in the subtitle: if it says “1.560.000”, use `en: '1.560.000'`, not `'millón'`.
  When rendering, Morfeo warns with `!` when a word doesn't appear.

## Annotations {#anotaciones}

They point at and explain what is on screen. They are layers like any other (`en`, `entrada`, `sigue: 'id'` to stick to another layer):

| Layer | What for |
|---|---|
| `dato` | a number that counts up with its unit (`valor`, `de`, `unidad`) |
| `medida` | a dimension between two points (`de`, `a`, `texto`) |
| `trazo` | a line or arrow that draws itself (`puntos`, `flecha`, `punteado`) |
| `contorno` | a rectangle, circle or ring around something |
| `fuente` | a citation of the fact's source |
| `seccion`, `insignia`, `sello` | section labels, badges and stamps (“ENVIADO”) |
| `nombre`, `accion` | “DOÑA ROSA · la mamá”, “▶ Te despiertas” |
| `cursor` | a cursor that goes to a point and clicks |
| `terminal` | a terminal window that types lines |

### Documentary infographics (4.6) {#infografia-de-documental-4-6}

<figure><img src="/img/infografia-46.jpg" alt="Label attached to the object, dotted trajectory, stopwatch and GUÁRDALO" loading="lazy" style="width:100%;border-radius:12px"><figcaption>A label attached to the object, an arched trajectory, a stopwatch with decimals and the GUÁRDALO (save it) ending</figcaption></figure>

Small black labels with the exact figure, as in the science videos people save:

```js
// thin dotted dimension; with `curva`, the arched trajectory (a jump, a shot) with a dot travelling along it
{tipo: 'medida', estilo: 'tecnico', de: [180, 1250], a: [900, 1250], curva: 260, texto: '2,5 m', en: 'avientas'}
// a stopwatch that counts with decimals: 0.004 s
{tipo: 'cronometro', estilo: 'etiqueta', a: 0.004, decimales: 3, x: 540, y: 760, en: 'botón'}
// a fact on a black label (it counts up if it has `de`)
{tipo: 'dato', estilo: 'etiqueta', valor: 300, de: 0, unidad: 'ms', color: '#E5484D', x: 540, y: 880}
// a label attached to the scene's 3D object
{say: 'Pesa apenas 280 gramos.', objeto: {buscar: 'control', etiqueta: '280 g'}}
```

- `objeto.etiqueta` accepts text or `{texto, lado, en}`; in the realistic look the setting's `etiquetas`
  also come out black (`estilo: 'tecnico'`).
- Keep them away from the subtitles (above ~y 1000 or below ~1450).

## Text on two levels {#texto-en-dos-niveles}

- **Subtitle**, small at the top (type `seleccion` in documental, ilustrado, historia and mesa). `claves: ['palabra']` on the
  scene picks the highlighted word.
- **Title** (`rotulo`): 2–4 big words that sum up the moment: `rotulo: '¿CUÁNTO *SUBIÓ*?'`, `rotuloEn: 'palabra'`.
- **Series**: `serie: 'MI SERIE · PARTE 5'` on the video puts a fixed pill at the top.
- **Header** (4.6): `cabecera: 'El control *más vendido* de la historia'` on the video keeps the hook headline fixed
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

## X-ray, blueprint and hologram {#rayos-x-plano-y-holograma}

To “open” something and show what is inside, a scene changes the image with a sweep right on a word:

```js
{say: 'Si lo vieras por dentro, su corazón no para.', modo: 'rayosx', modoEn: 'dentro', modoHasta: 'para+0.4'}
{say: 'Así que dibujamos el plano de la cueva.', modo: 'plano', modoEn: 'plano'}
{say: 'Imagina la ciudad entera conectada.', modo: 'holograma'}
{say: 'Tus ojos mandan la imagen al cerebro.', modo: 'esquema', modoEn: 'imagen'}
```

- `rayosx`: bright cyan on black. `plano`: blueprint blue with white lines and a grid. `holograma`: translucent
  blue with a grid and scanning. `esquema` (4.5): a flat blue diagram with flowing yellow particles, to
  explain a process (how light, blood or a signal travels) in the middle of any style.
- It changes the world, the background and the layers; the title and subtitles stay the same. It works in 2D, in 3D and with your components.
- If the next scene has the same `modo`, it carries on without sweeping again. `modoHasta` returns to the normal image.
- In light styles (`3d`, `maqueta`, `explicativo`, `infografia`, `minimal`) the image is inverted so that the
  background ends up dark; `modoInvertir: true | false` forces it.
- It shines more in shots with objects than in a flat close-up.

## An ending that asks for something {#cierre-que-pide-algo}

```js
{type: 'cta', pide: 'comenta', palabra: 'CAJA', say: 'Escribe CAJA si todavía las guardas.'}
{type: 'cta', pide: 'comparte', a: 'tu amigo gamer', say: 'Mándaselo a tu amigo gamer.'}
{type: 'cta', pide: 'sabias', si: 'PINZA', no: 'CABLE', say: '¿Ya lo sabías? Comenta tu palabra.'}   // “did you already know?”
{type: 'cta', pide: 'guarda', say: 'Guárdalo para tu próxima compra.'}   // “save it”: useful facts (`sub`, `aviso`)
```

## Reviewing the structure {#revisar-la-estructura}

```bash
npx morfeo revisar [id]   # hook and backup hooks, pace, questions, titles and ending
npx morfeo hoja <id>      # PNG contact sheet in salida/<id>-hoja.png (--desde 8 --hasta 11)
```

The rules come from measuring short videos that perform well:
- Nobody opens with a title or logo: the subject is there from the first frame and the voice starts immediately.
- A hook in second person (“Imagine you…”, “What if your…?”) or with an impossible figure.
- Something new on screen every 2–4 s (or a cut every 2.5–5 s).
- A question before revealing the strongest fact.
- Typical length: 30–65 s.

`render` shows this advice while preparing (it doesn't stop anything); turn it off with `render: {consejos: false}` in the config.

## Transitions and finish {#transiciones-y-acabado}

- New transitions: `barrido`, `empuje`, `mascara` and `destello`.
- In the theme: `movimiento: {curva: 'resorte' | 'seca' | 'suave'}` and `post: {tinte, luz, desenfoqueBordes}` for a cinematic finish.

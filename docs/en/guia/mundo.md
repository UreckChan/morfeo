---
description: 'One world per video in Morfeo: a travelling camera, a kit for custom scenes and annotations attached to objects.'
---

# One world and its camera

<Pide guia="mundo" />

What makes a video look “produced” rather than like loose objects in the middle of a background.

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

### Documentary infographics {#infografia-de-documental-4-6}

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

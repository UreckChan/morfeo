---
description: 'Explainers in a low-poly 3D diorama with Morfeo: a model with a cutaway of the ground, traffic, X-rays, 3D labels and data cards.'
---

# 3D diorama

<Pide guia="maqueta" />

Long explainers (90–130 s) inside **a single low-poly 3D model**: a floating island with a cutaway of the ground
on show, and the camera cutting every 2–3 s between angles of the same world (wide, detail, ground level, inside).
It is the format of “Imagine you're a beaver…” or “How is a toll booth built?”.

## The video {#el-video}

```js
// guiones/semaforo.mjs
export default {
	estilo: 'maqueta',
	voice: 'em_alex',
	music: 'chillpop',
	mundo: [{tipo: 'componente', nombre: 'MiCruce', entrada: 'ninguna',
		props: {ambulancia: {tipo: 'recurso', buscar: 'ambulancia', estilo: '3d'}}}],
	scenes: [
		{say: 'Imagina que eres un semáforo.', claves: ['semáforo']},
		{say: 'Si te equivocas, se arma el caos.', rotulo: '¡CAOS!', rotuloEstilo: 'pastilla'},
		{say: 'Cambiabas cada noventa segundos.', show: 'Cambiabas cada 90 segundos.', rotulo: 'CADA *90 S*',
			capas: [{tipo: 'cronometro', de: 0, a: 90, x: 540, y: 700}]},
		// ...one scene per camera shot, 2 to 4 s each
		{type: 'cta', pide: 'comenta', palabra: 'VERDE'},
	],
};
```

- A **resource** inside `props` reaches the component already downloaded (`props.ambulancia.src`): use it with `<Modelo>`.
- `claves` picks the word shown in yellow; `rotulo` is the big text at the top.

## The world {#el-mundo}

```tsx
// escenas/MiCruce.tsx  (register it in morfeo.config.mjs → componentes)
import {Lienzo3D, Maqueta, Trafico, Modelo, Persona, Corte, Bloque, type Toma3D, type Etiqueta3D} from 'morfeo/kit';

const TOMAS: Toma3D[] = [
	{pos: [-17, 14, 27], mirar: [0, -1, 3], fov: 40, a: {pos: [-15, 12.5, 24]}}, // 1 · wide
	{pos: [-1, 2.6, 13], mirar: [-7, 0.4, 7], corte: true},                         // 2 · the line of cars
	// one per scene
];
const ETIQUETAS: Etiqueta3D[] = [{escena: 2, pos: [-2.4, 3.2, 8.2], texto: 'SEMÁFORO', color: '#2D7BFF', lado: 'der'}];

export default function MiCruce({t, escena, tEscena, inicios, ambulancia}) {
	const rojo: [number, number][] = [[inicios[1], inicios[2]]]; // red during scene 2
	return (
		<Lienzo3D tomas={TOMAS} escena={escena} tEscena={tEscena} inicios={inicios} hora={12} etiquetas={ETIQUETAS}>
			<Maqueta ancho={24} fondo={18} libres={[[0, 6, 24, 4.6]]} />
			<Bloque tam={[24, 0.05, 3.2]} pos={[0, 0.03, 6]} color="#3E4149" />
			<Trafico camino={[[-11.6, 0.06, 6.8], [11.6, 0.06, 6.8]]} t={t} n={5} pluma={{d: 8.7, cerrada: rojo}} />
			<Persona pos={[5, 0, 7.6]} pose="saludar" t={t} />
			{ambulancia ? <Modelo src={ambulancia} pos={[0, 0, 6.8]} rot={[0, 90, 0]} tam={2.6} /> : null}
		</Lienzo3D>
	);
}
```

| Piece | What for |
|---|---|
| `Maqueta` | Island with strata (`capas`), grass, flowers and shrubs; `libres` keeps areas clear for streets or rivers |
| `Modelo` | A `.glb` of yours or from the library: it scales it to `tam`, rests it on the ground and plays its `animacion` with `t` |
| `Persona` | Low-poly character: `pose` `parado`, `saludar`, `caminar`, `senalar`, `celebrar`; optional helmet and vest |
| `Coche`, `Trafico` | Cars along a `camino`; with `pluma: {d, cerrada: [[desde, hasta]]}` they stop and queue |
| `Pluma` | Toll barrier that rises with `abierta` (0..1) |
| `Corte` | X-ray: cuts away whatever it wraps to see inside (`k` from 0 to 1) |
| `Tubo`, `Gotas` | Transparent pipes or cables with their contents, falling drops |
| `Confeti3D`, `Linterna` | Celebration, and a spotlight with its cone (at night) |
| `Arbol`, `Arbusto`, `Casa`, `Bloque`, `Agua`, `Piedras` | Landscape basics |

`Lienzo3D`:
- `hora`: `12`, `'atardecer'`, `'noche'` or any number from 0 to 24. Animate it to make night fall.
- `etiquetas`: a colored pill with an arrow pointing at a 3D point, which it follows as the camera moves. Use `escena` to show it only in that scene and `en` (seconds) to bring it in later.
- `encima`: elements in screen coordinates.

Only one `Lienzo3D` per video. Everything is computed from `t`, `escena` and `tEscena`; no `useFrame`.

## Data cards {#tarjetas-de-datos}

These are layers that fill up or tick themselves:

| Layer | Example |
|---|---|
| `reloj` | `{tipo: 'reloj', de: 0, a: 22, max: 24, segmentos: [[0, 7, '#2D3A6B'], [7, 19, '#FFC928']]}` |
| `cronometro` | `{tipo: 'cronometro', de: 90, a: 45, max: 90}` |
| `termometro` | `{tipo: 'termometro', valor: 38, unidad: '°C'}` |
| `recipientes` | `{tipo: 'recipientes', n: 3, valor: 2.5, total: '50 L'}` (water jugs or `forma: 'vaso'`) |
| `ficha` | `{tipo: 'ficha', titulo: 'Credencial', foto: 'buey.png', campos: [['Nombre', 'Buey prieto']]}` |
| `checklist` | `{tipo: 'checklist', items: [{texto: 'Cornudo', en: 'cuernos'}, {texto: 'Dormido', pendiente: true}]}` |
| `mapa` | `{tipo: 'mapa', distancia: '850 M', ruta: [[0.1, 0.7], [0.9, 0.3]]}` |

## Structure {#estructura}

`npx morfeo revisar` knows that in `maqueta` (or with `formato: 'largo'`) a 90–130 s video is fine.
- It warns you if a scene lasts more than ~4.5 s, because here the camera cuts every 2–3 s.
- Hooks that work: “Imagine you're…” and “How is … made?”.
- Endings that work: “Congratulations, you are…!” with an `eleccion` scene (I knew / I didn't know) or a `cta` asking people to comment a word.

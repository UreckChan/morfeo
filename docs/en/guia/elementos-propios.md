---
description: '3D places, objects, 2D backgrounds and characters made to measure for each video, kept in a library that works in all your projects. Your AI creates them when Morfeo lacks what the video needs.'
---

# Your own pieces and library

<Pide guia="elementos-propios" />

The 113 places, the hundreds of objects, the 20 2D backgrounds and the characters that ship with Morfeo are **the base, not the limit**.
The videos that retain the most have a world made for their topic: the stadium built piece by piece, the prison
in cutaway, the roundabout from above, the scale with each player's goals. When the topic calls for something the base
doesn't have, your AI (Claude Code, Codex or another) **creates it** with the kit's pieces, checks it and **saves it in your
library**. Next time it already exists, in any project.

<div class="galeria-docs">
<figure><img src="/img/propio-estadio-1.jpg" alt="Custom stadium: scene 1, just the pitch" loading="lazy"><figcaption>Scene 1: “if you put down just a pitch…”</figcaption></figure>
<figure><img src="/img/propio-estadio-2.jpg" alt="Custom stadium: scene 3, stands" loading="lazy"><figcaption>Scene 3: stands that grow</figcaption></figure>
<figure><img src="/img/propio-estadio-3.jpg" alt="Custom stadium: scene 5, full" loading="lazy"><figcaption>Scene 5: roof, lights and a full house</figcaption></figure>
</div>

## What you can add {#que-se-puede-agregar}

| The topic calls for… | Type | Key in `morfeo.config.mjs` | Used with |
|---|---|---|---|
| A place where everything happens (stadium, prison, mine, roundabout) | 3D place | `ambientes` | `ambiente: 'nombre'` or `'auto'` |
| An object being talked about (scale, reactor, seismograph) | 3D piece | `piezas` | `objeto: 'nombre'`, `{tipo: 'modelo', forma: 'nombre'}` |
| An illustrated background (hallway, map, a classroom in another country) | 2D set | `escenarios` | `fondo: {tipo: 'escenario', nombre}`, `fondos: 'auto'` |
| Someone in the story (grandparent, child, monster) | 3D character | `personajes3d` | `persona: 'nombre'`, `gente: [{personaje}]` |
| Your own chart or panel | layer | `componentes` | `{tipo: 'componente', nombre}` |
| A profession or wardrobe (lifeguard, retro astronaut) | clothing recipe | `atuendos` | `persona: {atuendo: 'nombre'}` |
| A movement (bicycle kick, somersault) | action | `animaciones` | `accion: 'nombre'` |
| A title with another design (graffiti, blackboard) | title | `rotulos` | `rotuloEstilo: 'nombre'` |
| Clothing, accessory or body part (Viking helmet, tattoo, tail) | garment | `prendas` | in its slot or `extras` |
| An animal that isn't included (axolotl, griffin) | species | `especies` | `persona: {especie}` |

```js
// morfeo.config.mjs
export default defineConfig({
	ambientes: {'estadio-por-partes': './lugares/EstadioPorPartes.tsx'},
	piezas: {balanza: './piezas/Balanza.tsx'},
	personajes3d: {abuelo: {piel: '#C98E62', pelo: '#D8D2C8', ropa: '#6A5A3A', pantalon: '#2E2A26', peinado: 'calvo', bigote: true, edad: 'mayor'}},
});
```

## Starting a piece with `plantilla nueva` {#empezar-una-pieza-con-plantilla-nueva}

```bash
npx morfeo plantilla nueva escena MiEscena --base transforma
npx morfeo plantilla nueva lugar faro
```

It creates the file, registers it in `morfeo.config.mjs` and leaves it working: you swap the drawing for your story's. The types
are `escena`, `lugar`, `pieza`, `sistema`, `escenario`, `pantalla`, `rotulo`, `prenda`, `personaje`, `especie`, `atuendo` and `animacion` (a body
movement: `plantilla nueva animacion saludo`, then `persona: {accion: 'saludo'}`).

| Scene base | For |
|---|---|
| `juego` | Something played on screen |
| `transforma` | An object that changes on the key word |
| `corte` | A place seen from the inside, room by room |
| `libre` | Starting almost blank |

Scenes use the drawings in `morfeo/kit`: `EscenaViva` with a place (`Sala2D`, `Campo2D`, `Rayos2D`), who acts (`Gente2D`, and
`Vivo2D`, which gives any drawing a face, arms and legs), furniture (`Lampara2D`, `Mesa2D`, `Tele2D`…), `Cartel2D` and
`Globo2D`. If you don’t need a new drawing, the [`escena2d`](./capas#escena2d) layer builds the shot without code.

### Check it before using it {#revisala-antes-de-usarla}

```bash
npx morfeo plantilla nueva pieza baul --metros 0.8     # its real-life size
npx morfeo plantilla revisar baul
```

`plantilla revisar` draws your piece in vertical and horizontal, from the front, rotated and placed in a setting, and says what to fix. If you
change it later, the render warns you that it still needs checking.

Is it something that only makes sense in one video? Add `--solo <id>` when creating it: Morfeo won't pick it on its own in others.

If the scene fills the frame in a video with 3D places, give it `ambiente: false`; that way the last place doesn't peek out behind it.

## Your own 3D place {#un-lugar-3d-propio}

A custom place has everything the built-in ones have: named shots, a person, people, a line, a sign, an object, time, weather,
an audience and `plano: 'cenital'`. Only `Set` and `planos` are required.

```tsx
// @palabras estadio que se construye, construir un estadio
import React from 'react';
import {Crece, Gradas, Pasto3D, Porteria, TorreLuz, defineAmbiente, type PropsSet} from 'morfeo/kit';

const Set: React.FC<PropsSet> = ({t, escena, tEscena}) => (
	<group>
		<Pasto3D w={20} l={32} />
		<Porteria z={16} dir={1} />
		<Porteria z={-16} dir={-1} />
		{/* the place grows with the story: it appears in scene 2 */}
		<Crece escena={escena} tEscena={tEscena} desde={2}>
			<Gradas t={t} pos={[-12.6, 0, 0]} rot={Math.PI / 2} largo={30} />
		</Crece>
	</group>
);

export default defineAmbiente({
	Set,
	luz: 'dia',
	exterior: true,
	planos: {
		general: {pos: [0, 30, 46], mirar: [0, 0, -2], fov: 50, a: {pos: [0, 27, 42]}},
		cancha: {pos: [0, 2.4, 24], mirar: [0, 2, 0], fov: 55},
	},
});
```

- **The place changes with the story.** The `Set` receives the current scene: with `<Crece desde={3}>` a part appears
  in scene 3. That is how the “if you put X… but… then…” formula works.
- **`@palabras`** are the phrases the voice uses to name it. With `ambiente: 'auto'`, when a scene says them, the video
  goes to that place. Inside a custom place, the built-in ones' words don't take you out of it.
- Kit pieces for building: `Bloque`, `Arbol`, `Casa`, `Ciudad`, `Coche`, `Camino`, `Terreno`, `Agua`, `Tubo`,
  `Mesa`, `Gradas`, `TorreLuz`, `Porteria`, `Pasto3D`, `Marcador3D`, `Fila3D`, `Letrero3D`, `Fuego`, `Persona3D`,
  `Multitud3D` and `Modelo` (for `.glb` files).

## The library {#la-biblioteca}

```bash
npx morfeo plantillas                          # what you have saved
npx morfeo plantillas buscar "estadio"         # by name, words or description
npx morfeo plantilla guardar estadio-por-partes --descripcion "Estadio que se construye" --vista hoja.png
npx morfeo plantilla usar estadio-por-partes   # copies it into the project to change it (and registers it)
```

Whatever you save lives in `~/.morfeo/plantillas/` and works in **all** your projects, by its name or its words, without
registering it. Only what the video uses goes into the video.

### Editing and making variants {#editar-y-hacer-variantes}

```bash
npx morfeo plantilla editar estadio-por-partes          # saves a copy and tells you which file to change
npx morfeo plantilla deshacer estadio-por-partes        # goes back to how it was
npx morfeo plantilla variante estadio-por-partes estadio-de-noche --palabras "estadio de noche"
```

- **Editing** changes the template for every project that uses it.
- **A variant** creates another with its own name (at night, in ruins, bigger) and leaves the original as is.
- **Varying without copying**: if the place reads `opciones`, the script passes them:
  `ambiente: {nombre: 'estadio-por-partes', opciones: {noche: true}}`. Pieces receive their options the same way:
  `objeto: {forma: 'balanza', lado: -1}`.

## With your AI {#con-tu-ia}

New projects include the `morfeo-plantillas` guide (see [Skills](./skills)). Ask for a video about something that
doesn't exist (“make me a video about how a stadium is built”) and your AI searches the library and, if there is nothing, creates the
place, checks it in the animatic and offers to save it.

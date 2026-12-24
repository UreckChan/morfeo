---
description: 'Direct a 3D place in Morfeo: the object of the scene and what it does, lines of people, time of day and weather, actors that move, chases, camera, person and point of view.'
---

# Directing a place

<Pide guia="dirigir-lugares" />

[Places](./ambientes) give you the set. This page is about what happens in it: which object is shown and what it does, who
is there, what time it is, what moves and where the camera looks.

## The object being talked about, inside the scene {#el-objeto-del-que-se-habla-dentro-de-la-escena}

If the scene talks about an object, add it with `objeto` rather than as a layer on top: it sits **inside the set** (on the
desk, the counter, the laboratory bench, the pedestal), with its shadow, and the camera goes in for
a close look (the `objeto` shot):

```js
{say: 'Esta es la consola que lo cambió todo.', objeto: 'consola'}
{say: 'Y en la cueva, una espada.', ambiente: 'cueva', objeto: {buscar: 'espada', escala: 1.2}}
```

With `ambiente: 'auto'`, if a scene names an object Morfeo has ready (console, controller, cartridge, flask…) and
has no layers, the object appears on its own. `girar: true` makes it spin; `girar: false` keeps it still.

### What the object does {#lo-que-hace-el-objeto-4-7}

<figure><img src="/img/acciones-objeto.jpg" alt="The controller flies off spinning when the voice says avientas (you throw)" loading="lazy" style="width:100%;border-radius:12px"><figcaption>«Lo avientas al aire» (you throw it in the air): the controller goes up spinning and comes down right on the word</figcaption></figure>

The object doesn't just sit there: it does what the voice says, right on that word, with a sound.

| You say | Action | What it does |
|---|---|---|
| avientas, lanzas, arrojas (throw) | `lanzar` | goes up spinning, falls and bounces |
| cae, se te cae, sueltas (falls, you drop it) | `caer` | comes in falling from above and bounces |
| rebota (bounces) | `rebotar` | bounces that die down |
| gira, rota (spins) | `girar` | one full turn |
| voltea (flips) | `voltear` | turns over in the air |
| desliza, resbala (slides, slips) | `deslizar` | slides in from the side |
| empuja (pushes) | `empujar` | shifts a little |
| aprietas, presionas, pulsas (press) | `presionar` | two presses, like a button |
| vibra, tiembla, sacude (vibrates, shakes) | `vibrar` | vibrates for one second |
| enciende, prende, ilumina (turns on, lights up) | `encender` | a warm light comes on above it |
| salta, brinca (jumps) | `saltar` | jumps, squashing on landing |
| se derrite (melts) | `derretir` | melts into a puddle |
| se hunde (sinks) | `hundir` | goes down until it is under the liquid |
| se llena de agua, lava, aceite, arena… (fills with water, lava, oil, sand) | `llenar` | the level rises with that liquid |
| se parte en dos, lo corta a la mitad (splits in two) | `partir` | opens into two halves |
| se agranda · se encoge (grows · shrinks) | `crecer` · `encoger` | changes size |
| desaparece, se esfuma (disappears) | `desaparecer` | leaves the place |

It also gets damaged on its own: «explota» (explodes), «se rompe» (breaks), «se quema» (burns), «choca» (crashes), «lo
aplasta» (crushes it) or «se derrumba» (collapses) happen to the object on that word, with its debris, smoke and sound.
Figurative uses («explotó en ventas», sales exploded) and negatives («casi se quema», it almost burned) don't count.
`romper: false` turns it off; damage by hand is in [Worn or broken objects](./recursos#objetos-nuevos-usados-o-rotos).

```js
{say: 'Lo avientas al aire y siempre cae de pie.', objeto: 'control'}               // automatic: lanzar on «avientas»
{say: 'Mira esto.', objeto: {buscar: 'control', accion: {tipo: 'vibrar', en: 1.2}}} // by hand
{say: 'Si lo avientas…', objeto: {buscar: 'control', accion: false}}                 // off
```

With `etiqueta: '280 g'` the object also carries an attached black label.

**`estudio`**: a set for when the object is the protagonist. It has a rotating pedestal, a curved backdrop and display
lighting. Its shots are `frente`, `detalle`, `arriba`, `rodear` and `contra`.

### Realistic look {#apariencia-realista-4-4}

<figure><img src="/img/realista.jpg" alt="Photorealistic objects on a wooden table, with a blurred background" loading="lazy"><figcaption>The realistic look: Poly Haven models, a wooden table and a bokeh background</figcaption></figure>

When the object is the protagonist, Morfeo shows it **photorealistically**: on a real table (wood, marble,
concrete, fabric or soil), lit by a 360° photo of a real place. That same photo becomes the background, blurred
as in a product shot, and each scene uses another shot: macro at table level, detail, from above or backlit.
The light, textures and models come from [Poly Haven](https://polyhaven.com) (CC0). They download the first time and are
kept for later videos.

```js
apariencia: 'auto',        // default: realistic in the scenes that would go to the studio, stylized in the rest
apariencia: 'realista',    // every scene with an object goes to the table
apariencia: 'estilizada',  // the usual studio
fondoRealista: 'bar',      // bar, cafe, estudio, taller, hogar, atardecer, campo, dia, noche
```

Without `fondoRealista`, the background comes from the words in the script; if none match, a different one is chosen for each
video. Poly Haven has around 520 models. If the object isn't among them (an egg, a Tamagotchi), **that scene
stays in the stylized studio**, because a toy-like object on a real table looks out of place. The other scenes stay
on the table. With `pulido: false` everything comes out as before.

**`cueva`**: rock, stalactites, glowing crystals, torches and the entrance with daylight in the background.

## Lines of people and signs {#filas-y-letreros}

<div class="galeria-docs">
<figure><img src="/img/fila.jpg" alt="<code>fila: 7</code> and <code>letrero</code>" loading="lazy"><figcaption><code>fila: 7</code> and <code>letrero</code></figcaption></figure>
</div>

- `fila: 6` forms a line of different people (in the store in front of the counter, in the neighborhood toward the corner store…)
  and adds the `fila` shot to see it from the side.
- `letrero: 'VIDEOJUEGOS'` puts the store or brand name on its sign (`{texto, fondo, color}` to change the
  colors).

**For stories** (see [First-person stories](./primera-persona)): `combi` (a minibus at night with seated
people), `campamento` (a campfire with friends), `recamara` (alone in your bed) and the `sala` with its three places on the couch.

For sports and serious topics there are courts and fields (`cancha-futbol`, `cancha-basquet`, `cancha-voleibol`, `cancha-beisbol`,
`cancha-tenis`), `auditorio`, `teatro`, `conferencia`, `sala-juntas` and `vlog`: see
[Business, sports and life stories](/en/guia/temas-serios).

## By day or night, with rain or snow {#de-dia-o-de-noche-con-lluvia-o-nieve}

Every place accepts `hora` and `clima`:

```js
ambiente: {nombre: 'calle', hora: 'dia'}                       // the street at midday
{say: '…', ambiente: {nombre: 'salon', hora: 'noche', clima: 'tormenta'}}
```

- A night place at midday is lit as daytime, and a day place at 22:00 goes dark.
- `hora`: a number from 0 to 24 or `'amanecer'`, `'mañana'`, `'dia'`, `'tarde'`, `'atardecer'`, `'noche'`.
- Rain and snow don't fall indoors, but the lightning of a storm lights up the room.

### The light of each hour {#la-luz-de-cada-hora-4-8}

With `hora` the sun is in its real position and the sky matches that hour: pink dawn, clear midday, orange
sunset with long shadows, moonlit night. Indoors, the light comes through the window in the color of the hour and leaves a
patch of sun on the floor, and the window shows the sky outside.

```js
ambiente: {nombre: 'parque', hora: 6.6}                         // dawn
ambiente: {nombre: 'sala', hora: {de: 17, a: 20.5}}             // the sun sets while you talk
```

`{de, a}` runs the time across the whole video; `en` and `dur` (seconds) limit it to a section.

## Actors: what moves when the voice says so {#actores-lo-que-se-mueve-cuando-lo-dice-la-voz-4-8}

`actores` on a scene adds cars, people or animals to the place that start, brake or cross on their word:

```js
{say: 'Vas manejando y de pronto un niño cruza.', ambiente: 'calles-cenital', actores: [
	{tipo: 'carro', desde: [0.75, 10], hasta: [0.75, -6], en: 'manejando', frena: 'niño', derrapa: true, camara: 'arriba'},
	{tipo: 'persona', desde: [-2.4, -3], hasta: [0.2, -3], en: 'cruza', edad: 'nino', accion: 'correr'},
]}
```

- `[x, z]` points or the name of an anchor in the place; `ruta` for several points.
- `en`, `frena` and `llega` are a word or seconds of the scene.
- Car: `derrapa`, `faros`, `direccional: 'izq' | 'der' | 'ambas'`, `color`.
- `camara: 'arriba' | 'atras' | 'lado'` adds a shot that follows it.

### Chases {#persecuciones}

If the voice says that someone **persigue a** (chases) someone and the scene is in `calle`, `barrio` or `parque`, both of them
run: whoever is fleeing goes in front and the camera follows from the side.

```js
{say: 'El perro persigue al ladrón.', ambiente: 'barrio'}                         // the dog chases the thief
{say: 'Y el policía persiguió a un niño.', ambiente: 'parque', actores: false}   // turned off
```

It recognizes animals, police officers, children and people. It doesn't trigger if the scene already has `plano`, `objeto` or
`jugada`, nor with figurative phrases («persigue un sueño», chases a dream).

## Changing place within a video {#cambiar-de-lugar-dentro-de-un-video}

A scene with its own `ambiente` changes place there, and the following ones stay in it until another names a different one.
The first time a place is reached the scene opens with the `general` shot, so you can see where we are; on
coming back, it doesn't:

```js
ambiente: {nombre: 'laboratorio', persona: true},
scenes: [
	{say: 'En el laboratorio descubrieron algo raro.'},
	{say: 'Y lo fueron a probar al parque.', ambiente: 'parque'},
	{say: 'Al otro día lo explicaron en clase.', ambiente: {nombre: 'salon', persona: 'gus'}},
],
```

Whatever the video's `ambiente` says (person, post…) applies to all places; each scene can change it.

A scene with `ambiente: false` comes out **without** the 3D place: with its style's background and 2D layers, for a
figure or a diagram in the middle of the story. The next one returns to the place where it was.

Everything moves even if the scene does nothing: the TV flickers and lights the wall, the LED changes color, it rains on the
window, dust floats in the light.

## Camera {#camara}

- **No repeated shot**: without `plano`, each scene takes an angle that place hasn't used in the whole
  video (even if you return to it several scenes later, at another time or without the person). If the place runs out of
  shots, a new derived one appears (closer, higher or lower, from the side, with another lens). Cuts within a
  scene also go to angles not yet seen. Between scenes the camera cuts hard (without travelling through the
  furniture). `npx morfeo revisar` warns you if you wrote the same `plano` of the same place in two scenes.
- **Scenes with layers in the center** (counter, checklist, card…) use wide shots, without a face hidden behind the layer.
- **Cuts on the key word**: if a scene lasts more than 3.5 s, the camera cuts hard to another angle of the same set
  on the first of its `claves` (in those over 7 s without key words, halfway through). `cortes: [2.1]` sets them and
  `cortes: false` turns them off. Each cut has a soft whoosh.
- **The person, at a good size**: in the `general` shot Morfeo picks on its own, the camera moves in until the person takes up
  about 40% of the height. If you write `plano: 'general'` yourself, the wide shot is respected.
- **Clear lens**: if something ends up right against the camera (a head or a piece of furniture), the camera moves forward past it.
- **Emphasis hit**: when a `sello` or `pixel` title drops, the whole frame does a small shaking zoom.
  `golpe: false` on the scene removes it, and `golpe: true` adds it to any title.

## Text and layers on top {#textos-y-capas-encima}

- With a setting, the **subtitles go lower** (around y 1380) and there is a shadow at the top for the title. Put `fecha`,
  `cintillo` and cards at the top or in the middle (y 560–640): lower down they overlap the subtitle.
- The `pixel` title uses a video game font without arrows (↑ ↓ ← →): they come out as dashes. For arrows, use
  `rotuloEstilo: 'pastilla'` or `'contorno'`.
- On a `modelo` layer (for example `{tipo: 'modelo', forma: 'alcancia'}`), the on-screen size is `ancho` (in px);
  `tamano` is the object's scale (1 = normal).

## Person {#persona}

Each scene can say who appears: `persona: true`, `persona: false` (an empty place) or a name, `persona: 'ana'`.

With `persona: true` a person appears in their place on the set (sitting in front of the TV, on the couch or standing at the
arcade machine) and **reacts to what is said**: thoughtful at questions, surprised by figures or exclamations and
happy at “felicidades” (congratulations). `reaccionar: false` keeps them still.

**With a name:** `persona: {personaje: 'gus', nombre: 'Satoru Iwata', sub: 'presidente de Nintendo'}` puts a
label above their head with their name and role.

**It isn't always the same person.** There are 10 characters with different skin, hair, clothes, glasses or beard, and each video
takes one according to its title. To choose: `persona: 'ana'`. To adjust: `persona: {personaje: 'ana', ropa: '#30A46C'}`.

| Character | What they're like |
|---|---|
| `beto` | Short hair, blue hoodie |
| `ana` | Long hair, red T-shirt |
| `caro` | Red-haired with a ponytail and glasses |
| `dani` | Curly hair, yellow T-shirt |
| `eli` | Blonde with a bun, purple T-shirt |
| `fer` | Red cap and beard, black hoodie |
| `gus` | Bald man with a gray beard and glasses |
| `lu` | Long hair, brown skin, orange T-shirt |
| `memo` | Blue cap, turquoise T-shirt |
| `sofi` | Ponytail, pink T-shirt |

They can also be adjusted piece by piece: `peinado` (`corto`, `largo`, `cola`, `chongo`, `chino`, `calvo`, `gorra`), `lentes`,
`barba`, `bata` (worn in the laboratory), `piel`, `pelo`, `ropa` and `pantalon`. In a custom component,
`Persona3D` from `morfeo/kit` accepts the same.

## First person (POV) {#primera-persona-pov}

To make the viewer the protagonist, `pov` puts their hands on camera in every shot:

```js
ambiente: {nombre: 'cuarto-gamer', pov: {sostiene: 'movil', manos: 'ambas'}}
```

`sostiene`: `'movil'`, `'control'` or `'nada'`; `manos`: `'derecha'` or `'ambas'`; `camina: true` sways them with each step.
Combine it with `hora` (a clock with a place) and `habla` for series narrated in second person. In a custom world, the
`ManosPOV` component from `morfeo/kit` does the same with your `tomas`.

## Post-processing and sound {#postproceso-y-sonido}

- Settings use the `'cine'` post-processing: the background blurs and whatever the shot looks at stays sharp, screens
  and lights glow, and there is a vignette. `ambiente: {nombre: 'sala', post: 'suave'}` changes it (`'miniatura'` = miniature
  effect, `false` = no post-processing).
- Each setting has very quiet sound: rain and the TV's game in the bedroom, rain and murmur in the living room, machines in the arcade,
  tools in the workshop, keys with air conditioning in the office, murmur and the demo TV in the
  store, rain, wind and the odd distant car in the street, extractor fan and bubbling in the laboratory, murmur and birds in the
  classroom, birds and the fountain in the park, and birds with passing cars in the neighborhood.
  It stays low and steps aside when the voice speaks. `ambiente: {nombre: 'arcade', sonido: false}` turns it off.

## In your own component {#en-tu-propio-componente}

```tsx
import {Ambiente} from 'morfeo/kit';

<Ambiente nombre="sala" t={t} escena={escena} tEscena={tEscena} inicios={inicios} persona
	etiquetas={[{ancla: 'gato', texto: 'MICHI', escena: 3, en: 0.5}]}>
	{/* your own things, inside the same set */}
</Ambiente>
```

Labels can point to an object in the set by name (`ancla: 'tele'`, `'consola'`, `'gato'`…).

### Pieces for your worlds {#piezas-para-tus-mundos}

`Tele3D` (a lit TV that casts light), `Gato3D`, `Chip` (with `calor`), `Ventilador` (`tipo: 'pie' | 'pc'`),
`Escritorio`, `Puerta` (`abierta`), `Audifonos`, `Nube3D` (dust or smoke that fades by itself at the end of its section) and
`tomaA(objetivo, {tipo: 'detalle' | 'media' | 'general', tam, desde})`, which calculates a shot where the whole object
fits in the vertical frame.

In `Lienzo3D`: `post` (post-processing), `despejado` (clear lens) and `cuando` (to use words in the labels'
`en`: the pill appears together with the object that arrives on that word).

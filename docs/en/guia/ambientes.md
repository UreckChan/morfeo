---
description: 'Ready-made 3D settings (by night: gamer room, living room, arcade; by day: laboratory, classroom, park, neighborhood) as a living background for any video, with camera shots, cuts on key words, a person who reacts, post-processing and background sound.'
---

# 3D settings (living background)

A video that only puts text and objects over a flat color feels like a slideshow. A **setting** (`ambiente`) is a complete
3D set, already built and alive, that serves as the background for any video, whether 2D or 3D:

```js
export default {
	estilo: 'minimal',             // works with any style in the layer engine
	ambiente: 'cuarto-gamer',      // or {nombre: 'sala', persona: true}
	scenes: [
		{say: 'Imagina que juegas una hora al día.'},                        // each scene takes another angle by itself
		{say: '¿Cuánto es en diez años?', plano: 'persona'},                  // or the shot you say
		{say: 'Son 3650 horas.', capas: [{tipo: 'contador', a: 3650, sufijo: ' h'}]},
	],
};
```

There are night and day settings. In the night ones, with a dark-text style (such as `explicativo`), the text switches to light on its own, and a soft shadow at the top keeps subtitles and headline readable even if the set is bright.

| Setting | What it has | Shots |
|---|---|---|
| `cuarto-gamer` | Desk with the TV on, console and controller, gaming chair, shelf with games, posters, LED strip, rainy window, bed, dust in the light | `general`, `persona`, `escritorio`, `tele`, `consola`, `estante`, `ventana`, `contrapicado`, `cenital` |
| `sala` | Couch facing the TV, coffee table, floor lamp, plants, pictures, rainy window and a breathing cat | `general`, `persona`, `espalda`, `tele`, `sillon`, `gato`, `ventana`, `lampara` |
| `casa-abuela` | Living room and kitchen of grandma's house (7.4) | the ones in `sala`, `cocina`, `cocina-dentro`, `estufa` |
| `casa-abuela-recamara` | Her bedroom: bed, wardrobe, mirror and window | `general`, `persona`, `cama`, `puerta`, `ventana`, `ropero`, `espejo`, `pov` |
| `casa-abuela-pasillo` | The hallway with doors on both sides | `general`, `persona`, `espalda`, `fondo`, `puerta-izq`, `puerta-der` |
| `casa-abuela-fachada` | The house from outside, with the street and a water tank | `general`, `persona`, `puerta`, `ventana`, `calle`, `tinaco` |
| `arcade` | Rows of arcade machines with animated screens, glowing carpet, neon signs and ceiling spots | `general`, `persona`, `maquina`, `espalda`, `pasillo`, `contrapicado` |
| `taller` | Repair bench with an open controller, a smoking soldering iron, magnifier on an arm, tool board, arm lamp and a shelf with boxes | `general`, `persona`, `mesa`, `control`, `tablero`, `repisa`, `cenital` |
| `oficina` | Two desks with monitors, a sunset window over the city, whiteboard with a chart, water cooler and plants | `general`, `persona`, `monitor`, `ventana`, `pizarron`, `companero` |
| `tienda` | Video game store: wall of games, counter with register and display case, demo TV, sale island and neon sign | `general`, `persona`, `estantes`, `mostrador`, `tele`, `isla` |
| `calle` | Rainy night street: façades with lit windows, a shop with display window, awning and sign, street lamp, bench and a parked car | `general`, `persona`, `vitrina`, `edificios`, `coche`, `farola` |

**Some of the places:**

<div class="galeria-docs">
<figure><img src="/img/isla.jpg" alt="<code>isla</code>" loading="lazy"><figcaption><code>isla</code></figcaption></figure>
<figure><img src="/img/montana.jpg" alt="<code>montana</code> with snow" loading="lazy"><figcaption><code>montana</code> with snow</figcaption></figure>
<figure><img src="/img/laboratorio.jpg" alt="<code>laboratorio</code> with a name" loading="lazy"><figcaption><code>laboratorio</code> with a name</figcaption></figure>
<figure><img src="/img/cueva.jpg" alt="<code>cueva</code> with its object" loading="lazy"><figcaption><code>cueva</code> with its object</figcaption></figure>
<figure><img src="/img/plano.jpg" alt="Technical <code>plano</code>" loading="lazy"><figcaption>Technical <code>plano</code></figcaption></figure>
<figure><img src="/img/estudio.jpg" alt="<code>estudio</code>" loading="lazy"><figcaption><code>estudio</code></figcaption></figure>
<figure><img src="/img/inundacion.jpg" alt="Flooded <code>barrio</code>" loading="lazy"><figcaption>Flooded <code>barrio</code></figcaption></figure>
<figure><img src="/img/otono.jpg" alt="<code>parque</code> in autumn" loading="lazy"><figcaption><code>parque</code> in autumn</figcaption></figure>
</div>

**From above:** `plano: 'cenital'` works in every place, including [your own](./elementos-propios):
it is good for explaining traffic, formations, routes or how something is arranged. Indoors it looks down from the ceiling.

<div class="galeria-docs">
<figure><img src="/img/cenital-cancha.jpg" alt="Soccer field from above" loading="lazy"><figcaption><code>cancha-futbol</code> from above</figcaption></figure>
<figure><img src="/img/cenital-parque.jpg" alt="Park from above" loading="lazy"><figcaption><code>parque</code> from above</figcaption></figure>
<figure><img src="/img/cenital-beisbol.jpg" alt="Baseball from above" loading="lazy"><figcaption><code>cancha-beisbol</code> from above</figcaption></figure>
</div>

**By day:**

| Setting | What it has | Shots |
|---|---|---|
| `laboratorio` | Benches with bubbling flasks, microscope, test tube rack, fume hood, screens with charts and a large window. The person wears a lab coat | `general`, `persona`, `mesa`, `matraces`, `microscopio`, `pantallas`, `ventana`, `cenital` |
| `salon` | Classroom: chalkboard, desks, teacher's desk, clock, map and sunny windows | `general`, `persona`, `pizarron`, `pupitres`, `ventana`, `reloj`, `mapa` |
| `parque` | Grass, path, trees, fountain with water, bench, lamps, swing, birds and clouds | `general`, `persona`, `fuente`, `camino`, `banca`, `arboles`, `columpio`, `cielo` |
| `barrio` | Daytime street with colorful houses, a corner store with an awning, parked cars, one passing by, trees and clouds | `general`, `persona`, `tiendita`, `casas`, `coche`, `calle`, `cielo` |

**More interiors (5.1)**, so a video doesn't always repeat the same office:

<figure><img src="/img/v51-interiores.jpg" alt="5.1 interiors: startup office, data center, podcast studio and TV studio" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>oficina-startup</code>, <code>centro-datos</code>, <code>estudio-podcast</code> and <code>estudio-tv</code></figcaption></figure>

| Setting | What it has | Shots |
|---|---|---|
| `oficina-ejecutiva` | Wood-paneled office: large desk with lamp, bookcase, large window, leather armchair, diplomas and rug | `general`, `persona`, `escritorio`, `librero`, `ventana`, `sillon`, `diplomas` |
| `oficina-startup` | Brick wall with a neon sign, board with notes, long table with laptops, beanbags, hanging plants and a large window | `general`, `persona`, `mesa`, `neon`, `pizarron`, `ventanal`, `puffs` |
| `oficina-cubiculos` | Six cubicles with partitions, monitors each with a program, clock, goals poster, printer and water cooler | `general`, `persona`, `cubiculo`, `pasillo`, `reloj`, `garrafon`, `impresora` |
| `laboratorio-quimica` | Island with colored flasks, rack, lit burner, fume hood, jars and periodic table | `general`, `persona`, `matraces`, `campana`, `estantes`, `tabla`, `mechero` |
| `laboratorio-electronica` | Bench with oscilloscope, power supply, board with chips, soldering iron, drawers, robot arm and a 3D printer at work | `general`, `persona`, `banco`, `osciloscopio`, `robot`, `cajones`, `impresora` |
| `centro-datos` | Aisle between racks with blinking lights, cable trays and a monitoring board | `general`, `persona`, `rack`, `leds`, `tablero`, `cables`, `esquina` |
| `estudio-grabacion` | Mixing console with moving levels, booth with microphone and “on air” light, speakers, keyboard and guitar | `general`, `persona`, `consola`, `faders`, `cabina`, `teclado`, `guitarra` |
| `estudio-podcast` | Table with two boom-arm microphones, hexagonal panels, neon ring, camera on a tripod and ring light | `general`, `persona`, `microfono`, `mesa`, `neon`, `tripie`, `repisa` |
| `estudio-tv` | News set: video wall, desk with a color strip, studio cameras with their red light and a lighting grid | `general`, `persona`, `pantalla`, `escritorio`, `camaras`, `lateral`, `luces` |

**Places with several versions**: `oficina` and `laboratorio` are families. Each different place in the video takes another
version (the usual office, the executive one, the startup or the cubicles; the general laboratory, the chemistry one or
the electronics one), and each video starts with a different one. If the script already asked for one by name, scenes that only say
`oficina` take another. `{nombre: 'oficina', variar: false}` keeps the usual one. With `ambiente: 'auto'`, “podcast”,
“estudio de grabación” (recording studio), “noticiero” (newscast) and “servidores” (servers) lead to their studio or to the data center.

**More places (5.3)**:

<figure><img src="/img/v53-lugares.jpg" alt="5.3 places: library, physics laboratory, crystal cave and electronics store" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>biblioteca</code>, <code>laboratorio-fisica</code>, <code>cueva-cristales</code> and <code>tienda-electronica</code></figcaption></figure>

| Setting | What it has | Shots |
|---|---|---|
| `biblioteca` | A two-story wall of books with railing and ladder, tall windows, reading tables with green lamps, globe | `general`, `persona`, `estantes`, `mesa`, `escalera`, `lampara`, `pasillo` |
| `biblioteca-moderna` | Arched shelves, reading steps with cushions, white table with screens, beanbags and light panels | `general`, `persona`, `estantes`, `gradas`, `mesa`, `pufs` |
| `libreria` | Bookstore: sign with its name, new-release tables with stacks of books, counter with register and reading armchair | `general`, `persona`, `estantes`, `novedades`, `mostrador`, `letrero`, `sillon` |
| `laboratorio-biologia` | Growth chamber with plants, microscopes, Petri dishes, fish tank and a spinning DNA model | `general`, `persona`, `microscopio`, `camara`, `pecera`, `adn` |
| `laboratorio-fisica` | Optical table with a laser bouncing off mirrors, Tesla coil with sparks, Newton's cradle and a board with equations | `general`, `persona`, `laser`, `tesla`, `pendulo`, `pizarron` |
| `laboratorio-robotica` | A robot arm at work, two little robots in the test area, tool board and shelf with robots | `general`, `persona`, `brazo`, `robots`, `tablero`, `estante` |
| `cueva-cristales` | Cave with giant glowing crystals | same as `cueva` |
| `cueva-hielo` | Ice vault and stalactites, blue light | same as `cueva` |
| `mina` | Tunnel with beams, rails, bulbs and a cart with ore | same as `cueva` |
| `cueva-lava` | River of glowing lava, red-hot rocks and smoke | same as `cueva` |
| `gruta` | Turquoise underground lake beneath a skylight | same as `cueva` |
| `tienda-abarrotes` | Corner store: shelves with cans and bottles, soda fridge, counter with scale and candy jars, awning | `general`, `persona`, `anaqueles`, `refri`, `mostrador`, `dulces` |
| `tienda-electronica` | Wall of TVs, table with phones and tablets, headphone and speaker display, laptops and register | `general`, `persona`, `teles`, `mesa`, `audio`, `laptops` |

New families: `biblioteca` (library, modern and bookstore), `cueva` (the six caves) and `tienda` (video games
and electronics; the grocery store only appears if asked for or if the voice says “tiendita”, “abarrotes” or “miscelánea”).
`laboratorio` adds biology, physics and robotics. With `ambiente: 'auto'`, the voice leads to each one (“una mina
abandonada”, “un cenote”, “el robot”, “el ADN”, “compró un iPhone”).

**More places (5.5) — extreme sports, esports, swimming and culture:**

<figure><img src="/img/v55-deportes-cultura.jpg" alt="5.5 places: ring-box, skatepark, museo and concierto" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>ring-box</code>, <code>skatepark</code>, <code>museo</code> and <code>concierto</code></figcaption></figure>

| Setting | What it has | Shots |
|---|---|---|
| `ring-box` | Ring with canvas, ropes, red/blue corners, floodlights and a crowd around it (boxing, MMA, UFC) | `general`, `partido`, `persona`, `esquina`, `cenital` |
| `cancha-americano` | Field with yard lines, end zones and Y-shaped goalposts (NFL, rugby) | `general`, `partido`, `zona`, `persona`, `cenital` |
| `pista-carreras` | Straight and corner with red/white kerbs, LED start gantry, stands and 3D cars (F1, racing) | `general`, `partido`, `salida`, `curva`, `persona`, `cenital` |
| `skatepark` | Quarter pipes, funbox, metal grind rail, 3D skateboard and street graffiti | `general`, `partido`, `rampa`, `riel`, `persona`, `cenital` |
| `arena-esports` | Two RGB team booths, a giant live HUD screen, a lit trophy and stands | `general`, `partido`, `pantalla`, `cabina`, `persona`, `cenital` |
| `alberca-olimpica` | A 6-lane pool with lane lines, starting blocks and swimmers in action | `general`, `partido`, `salida`, `carriles`, `persona`, `cenital` |
| `estadio-arena` | Multipurpose stadium with floodlights and a central floor (automatic fallback for any other sport) | `general`, `partido`, `persona`, `cenital` |
| `museo` | Gallery with framed pictures, pedestals with a rotating sculpture/bust and warm lighting | `general`, `persona`, `escultura`, `cuadros`, `pasillo`, `cenital` |
| `concierto` | Festival stage with an animated LED equalizer, moving light beams and a jumping crowd | `general`, `persona`, `escenario`, `publico`, `luces`, `cenital` |
| `templo` | A stepped pyramid monument with a colonnade, open sky and lit braziers | `general`, `persona`, `altar`, `columnas`, `cenital` |

The three cultural venues (`museo`, `concierto`, `templo`) and the seven sports ones are chosen automatically with `ambiente: 'auto'` according to the voice. 3D interiors also use PBR walls and floors with realistic texture and grain.

**Each place in several versions (5.3)**: the same set no longer looks the same in every video. Depending on the video, what changes is
the palette (wall, wood, fabrics), the back wall (bookcase, credenza, pictures, trophies, board, green wall,
brick, map, filing cabinets, diplomas, neon) and details such as the rug, the plants or the view through the window.
Landscapes change tone (autumn, dry, mist, snow…), terrain shape (the mountain has five: peaks, hills,
range, lone peak and two peaks with a lake) and how much vegetation they have. If the same set appears in two different
places in the video, each comes out in another version; if only the time or the weather changes, it is the same place and keeps its version.
To fix one: `ambiente: {nombre: 'montana', opciones: {version: 3}}` (`variante` works too).

**Generated landscapes** (the terrain comes from a function, with rippling water, vegetation and a moving drone camera):

| Setting | What it has |
|---|---|
| `isla` | An island with a beach, palm trees, trees, sea and a boat |
| `montana` | A mountain with a snowy summit, hills, pines and meadow (5 terrain shapes since 5.3) |
| `playa` | Sand sloping to the sea, palm trees, waves and a sailboat |
| `desierto` | Dunes, cacti and a big sun |
| `bosque` | Tree-covered hills |
| `nevado` | All white, snowy pines and falling snow |
| `oceano` | Open sea with islets and a boat |
| `ciudad` | Blocks of buildings by day |
| `canon` | A red mesa cut by a canyon with strata and a river at the bottom (3.0) |
| `volcan` | A volcano with glowing lava in the crater and smoke (3.0) |
| `rio` | A meadow with a winding river and trees on its banks (3.0) |
| `pradera` | Gentle hills full of flowers (3.0) |
| `selva` | Dense jungle with palm trees and hills (3.0) |
| `cascada` | A river falling over a cliff into a pool (3.0) |

Their shots move: `general`, `dron` (crosses from side to side), `acercar` (moves in on what matters), `persona`,
`espalda`, `cielo` and `rodear`.

## Technical blueprint (`plano`) {#plano-tecnico-plano}

The look of an engineering blueprint or CAD program: a navy background with a grid, a light-blue wireframe
skyscraper with translucent faces that **assembles floor by floor**, a tower crane that rises with it, annotations in orange
boxes with arrows, and a CAD bar at the bottom (“Comando: _LINE_”, which changes to EXTRUDE, ARRAY, COPY…).

```js
export default {
	estilo: 'explicativo',
	ambiente: {
		nombre: 'plano',
		etiquetas: [
			{ancla: 'cimientos', texto: 'CIMIENTOS 40 M', lado: 'der', escena: 1},
			{ancla: 'cima', texto: '381 M', lado: 'der', escena: 4, en: 'metros'},
		],
	},
	scenes: [
		{say: 'Así se arma un rascacielos, empezando por los cimientos.', plano: 'base'},
		{say: 'Cada piso sube en acero y concreto.', plano: 'contrapicado'},
		{say: 'Una grúa torre crece junto con el edificio.', plano: 'grua'},
		{say: 'Hasta llegar a trescientos ochenta y un metros.', show: 'Hasta llegar a 381 metros.', plano: 'cima'},
	],
};
```

| Option | What it does |
|---|---|
| `armado: {pisos, cada, en}` | How many floors (20 by default, up to 60), seconds between floors and when it starts (a word or seconds). Without `cada`, the building finishes around 80% of the video, before the ending |
| `comando: 'LINE'` | Fixes the CAD bar's command; without it, it keeps changing |
| `etiquetas` | In this setting they appear as orange CAD boxes. Anchors: `cimientos`, `base`, `podio`, `piso`, `cima`, `aguja`, `grua` |

Shots: `general`, `base`, `contrapicado`, `cima`, `grua`, `rodear`, `cenital`.

Not to be confused with `modo: 'plano'` (a blue filter applied over any scene): the `plano` setting is its own
set, with the piece that assembles. For your components, `Alambre` (a wireframe box or cylinder that grows with `k` from 0 to 1),
`Cuadricula` and `BarraCAD` are in `morfeo/kit`, and `Lienzo3D post="plano"` makes the lines glow.

## Letting the place follow the story: `ambiente: 'auto'` {#que-el-lugar-siga-a-la-historia-ambiente-auto}

With `ambiente: 'auto'` each scene goes to the place it talks about: “llegaron a una **isla**” → island, “subieron la
**montaña**” → mountain, “en la **escuela**” → classroom, “hicieron **fila** en la **tienda**” → store, “en el
**laboratorio**” → laboratory, “juegas con tu **consola**” → gamer room. If a scene names no place, it
stays where it was. `ambiente: {nombre: 'auto', persona: 'ana'}` takes the same person everywhere.

## Weather, seasons and disasters {#clima-estaciones-y-desastres}

<div class="galeria-docs">
<figure><img src="/img/inundacion.jpg" alt="storm and flood" loading="lazy"><figcaption>storm and flood</figcaption></figure>
<figure><img src="/img/montana.jpg" alt="snow" loading="lazy"><figcaption>snow</figcaption></figure>
<figure><img src="/img/otono.jpg" alt="autumn" loading="lazy"><figcaption>autumn</figcaption></figure>
</div>

```js
ambiente: {nombre: 'barrio', estacion: 'otono', clima: 'lluvia'}
{say: 'Y entonces se inundó todo.', ambiente: {nombre: 'barrio', clima: 'tormenta', desastre: 'inundacion', desastreEn: 'inundó'}}
```

- `estacion`: `primavera` (trees with blossoms and petals), `verano`, `otono` (falling orange leaves; without the ñ),
  `invierno` (snow on the ground and falling).
- `clima`: `lluvia`, `nieve`, `tormenta` (with lightning), `niebla`, `viento` (flying leaves). The sky clouds over.
- `desastre`: `inundacion` (the water rises and things float), `incendio` (fire and smoke), `sismo` (everything shakes),
  `tornado`, `volcan` (an eruption in the distance), `meteorito` (falls and flashes), `calor`. `desastreEn` (a word or
  seconds) says when it starts; it builds up in about 3 seconds.
- `hora` in the daytime ones: `'amanecer'`, `'atardecer'`, `'noche'` or a number from 0 to 24.
- Each one has a sound: rain, thunder, wind, crackling fire, running water or the rumble of the earthquake.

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

### What the object does (4.7) {#lo-que-hace-el-objeto-4-7}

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

```js
{say: 'Lo avientas al aire y siempre cae de pie.', objeto: 'control'}               // automatic: lanzar on «avientas»
{say: 'Mira esto.', objeto: {buscar: 'control', accion: {tipo: 'vibrar', en: 1.2}}} // by hand
{say: 'Si lo avientas…', objeto: {buscar: 'control', accion: false}}                 // off
```

With `etiqueta: '280 g'` the object also carries an attached black label.

**`estudio`**: a set for when the object is the protagonist. It has a rotating pedestal, a curved backdrop and display
lighting. Its shots are `frente`, `detalle`, `arriba`, `rodear` and `contra`.

### Realistic look (4.4) {#apariencia-realista-4-4}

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

### The light of each hour (4.8) {#la-luz-de-cada-hora-4-8}

With `hora` the sun is in its real position and the sky matches that hour: pink dawn, clear midday, orange
sunset with long shadows, moonlit night. Indoors, the light comes through the window in the color of the hour and leaves a
patch of sun on the floor, and the window shows the sky outside.

```js
ambiente: {nombre: 'parque', hora: 6.6}                         // dawn
ambiente: {nombre: 'sala', hora: {de: 17, a: 20.5}}             // the sun sets while you talk
```

`{de, a}` runs the time across the whole video; `en` and `dur` (seconds) limit it to a section.

### Forest edge (4.8) {#linde-del-bosque-4-8}

A ground-level place with pines, buildings or hills in the background and a gradient sky. It is the one built by
[`morfeo clonar`](./estilos#clonar-el-estilo-de-un-video) when the measured video is outdoors.

```js
ambiente: {nombre: 'linde', hora: 19.4, persona: {especie: 'oso', expresion: 'furioso'},
	opciones: {fondo: 'pinos', cielo: ['#4A3C7A', '#E59A86'], suelo: '#5E7A2C', siluetas: '#1E3A2A'}}
```

- `fondo`: `'pinos'`, `'edificios'`, `'montes'` or `'nada'`.
- `cielo`: `[top, horizon]`.
- Shots: `frente`, `cerca`, `lado`, `general` and `suelo`.
- An animal with `expresion: 'furioso'` roars: it bares its fangs, flattens its ears and lunges with its head.

### Ranch and its kitchen (4.8) {#rancho-y-su-cocina-4-8}

For village stories: `rancho` (an adobe house with a lit window, a corral, a flickering lantern, a pepper tree, prickly pears and
agaves) and `cocina-rancho` (a wooden table with tortillas and beans, an oil lamp, a wood stove, a window onto the night). In the
kitchen people sit at `izq`, `der`, `cabecera`, `otra-cabecera` and `frente`.

```js
{say: '¿Y esa chiva?', ambiente: {nombre: 'rancho', hora: 'noche', figuras: [{animal: 'cabra', color: '#1E1B1A', ojos: '#FFD23F', ancla: 'corral-frente'}]}, plano: 'corral'}
{say: 'Esa chiva no tiene sombra.', quien: 'abuela', plano: 'quien', ambiente: {nombre: 'cocina-rancho', hora: 'noche', gente: [
	{asiento: 'izq', quien: 'abuelo', personaje: 'abuelo'}, {asiento: 'der', quien: 'abuela', personaje: 'abuela'}, {asiento: 'frente', quien: 'tomas', personaje: 'niño'},
]}}
```

Ranch shots: `general`, `corral`, `casa`, `puerta`, `ventana`, `pirul`, `cielo`. Kitchen shots: `general`, `mesa`,
`quinque`, `ventana`, `fogon`, `puerta`. With `ambiente: 'auto'`, «rancho», «corral», «chiva» or «hacienda» lead to the
ranch, and «tortillas» or «la cocina de mi abuela» to its kitchen.

### Stadium in layers (4.8) {#estadio-por-capas-4-8}

`estadio-capas` is a cutaway model of a stadium that assembles while you explain: loose chairs around the
pitch, then stepped stands (each row higher: the sightline curve, or isóptica), the concrete frame with its rebar showing in the cut,
the cantilevered roof, the drainage under the grass and the vomitories.

```js
ambiente: {nombre: 'estadio-capas', opciones: {capas: {gradas: 2, vigas: 5, techo: 6, drenaje: 7, vomitorios: 8}, brincan: [4]}}
```

- `capas`: the scene in which each layer enters (it grows in one second). If not stated: 2, 3, 4, 5 and 6.
- `brincan`: scenes in which the fans jump (the goal). `gente: false` removes them.
- Shots: `general`, `corte`, `gradas`, `tribuna`, `techo`, `drenaje`, `vomitorio`, `aereo` and `centro`.
- Anchors for labels: `isoptica`, `varilla`, `vigas`, `techo`, `drenaje`, `vomitorio`, `gradas`, `sillas`.

Each scene's `etiquetas` appear only in that scene, even if several scenes share the place.

### Platform levels (6.2) {#niveles-de-plataformas-6-2}

`mundo-plataformas` is a video game level the person jumps through, and `piezas` puts chests, traps or flags in
any other 3D place. See [Levels, powers and transformations](./niveles-y-poderes).

### Actors: what moves when the voice says so (4.8) {#actores-lo-que-se-mueve-cuando-lo-dice-la-voz-4-8}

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

A scene with `ambiente: false` (4.7) comes out **without** the 3D place: with its style's background and 2D layers, for a
figure or a diagram in the middle of the story. The next one returns to the place where it was.

Everything moves even if the scene does nothing: the TV flickers and lights the wall, the LED changes color, it rains on the
window, dust floats in the light.

## Camera {#camara}

- **No repeated shot** (5.1): without `plano`, each scene takes an angle that place hasn't used in the whole
  video (even if you return to it several scenes later, at another time or without the person). If the place runs out of
  shots, a new derived one appears (closer, higher or lower, from the side, with another lens). Cuts within a
  scene also go to angles not yet seen. Between scenes the camera cuts hard (without travelling through the
  furniture). `npx morfeo revisar` warns you if you wrote the same `plano` of the same place in two scenes.
- **Scenes with layers in the center** (counter, checklist, card…) use wide shots, without a face hidden behind the layer.
- **Cuts on the key word**: if a scene lasts more than 3.5 s, the camera cuts hard to another angle of the same set
  on the first of its `claves` (in those over 7 s without key words, halfway through). `cortes: [2.1]` sets them and
  `cortes: false` turns them off. Each cut has a soft whoosh.
- **The person, at a good size** (7.4): in the `general` shot Morfeo picks on its own, the camera moves in until the person takes up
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

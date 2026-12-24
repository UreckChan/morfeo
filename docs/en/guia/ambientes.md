---
description: 'Ready-made 3D settings (by night: gamer room, living room, arcade; by day: laboratory, classroom, park, neighborhood) as a living background for any video, with camera shots, cuts on key words, a person who reacts, post-processing and background sound.'
---

# 3D places

<Pide guia="ambientes" />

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

This page is the catalog. To choose the camera, the time of day, who appears and what happens there, go to [Directing a place](./dirigir-lugares).

## Catalog {#catalogo}

There are night and day settings. In the night ones, with a dark-text style (such as `explicativo`), the text switches to light on its own, and a soft shadow at the top keeps subtitles and headline readable even if the set is bright.

| Setting | What it has | Shots |
|---|---|---|
| `cuarto-gamer` | Desk with the TV on, console and controller, gaming chair, shelf with games, posters, LED strip, rainy window, bed, dust in the light | `general`, `persona`, `escritorio`, `tele`, `consola`, `estante`, `ventana`, `contrapicado`, `cenital` |
| `sala` | Couch facing the TV, coffee table, floor lamp, plants, pictures, rainy window and a breathing cat | `general`, `persona`, `espalda`, `tele`, `sillon`, `gato`, `ventana`, `lampara` |
| `casa-abuela` | Living room and kitchen of grandma's house | the ones in `sala`, `cocina`, `cocina-dentro`, `estufa` |
| `casa-abuela-recamara` | Her bedroom: bed, wardrobe, mirror and window | `general`, `persona`, `cama`, `puerta`, `ventana`, `ropero`, `espejo`, `pov` |
| `casa-abuela-pasillo` | The hallway with doors on both sides | `general`, `persona`, `espalda`, `fondo`, `puerta-izq`, `puerta-der` |
| `casa-abuela-fachada` | The house from outside, with the street and a water tank | `general`, `persona`, `puerta`, `ventana`, `calle`, `tinaco` |
| `arcade` | Rows of arcade machines with animated screens, glowing carpet, neon signs and ceiling spots | `general`, `persona`, `maquina`, `espalda`, `pasillo`, `contrapicado` |
| `taller` | Repair bench with an open controller, a smoking soldering iron, magnifier on an arm, tool board, arm lamp and a shelf with boxes | `general`, `persona`, `mesa`, `control`, `tablero`, `repisa`, `cenital` |
| `oficina` | Two desks with monitors, a sunset window over the city, whiteboard with a chart, water cooler and plants | `general`, `persona`, `monitor`, `ventana`, `pizarron`, `companero` |
| `tienda` | Video game store: wall of games, counter with register and display case, demo TV, sale island and neon sign | `general`, `persona`, `estantes`, `mostrador`, `tele`, `isla` |
| `calle` | Rainy night street: façades with lit windows, a shop with display window, awning and sign, street lamp, bench and a parked car | `general`, `persona`, `vitrina`, `edificios`, `coche`, `farola` |

### What they look like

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

### From above

`plano: 'cenital'` works in every place, including [your own](./elementos-propios):
it is good for explaining traffic, formations, routes or how something is arranged. Indoors it looks down from the ceiling.

<div class="galeria-docs">
<figure><img src="/img/cenital-cancha.jpg" alt="Soccer field from above" loading="lazy"><figcaption><code>cancha-futbol</code> from above</figcaption></figure>
<figure><img src="/img/cenital-parque.jpg" alt="Park from above" loading="lazy"><figcaption><code>parque</code> from above</figcaption></figure>
<figure><img src="/img/cenital-beisbol.jpg" alt="Baseball from above" loading="lazy"><figcaption><code>cancha-beisbol</code> from above</figcaption></figure>
</div>

### By day

| Setting | What it has | Shots |
|---|---|---|
| `laboratorio` | Benches with bubbling flasks, microscope, test tube rack, fume hood, screens with charts and a large window. The person wears a lab coat | `general`, `persona`, `mesa`, `matraces`, `microscopio`, `pantallas`, `ventana`, `cenital` |
| `salon` | Classroom: chalkboard, desks, teacher's desk, clock, map and sunny windows | `general`, `persona`, `pizarron`, `pupitres`, `ventana`, `reloj`, `mapa` |
| `parque` | Grass, path, trees, fountain with water, bench, lamps, swing, birds and clouds | `general`, `persona`, `fuente`, `camino`, `banca`, `arboles`, `columpio`, `cielo` |
| `barrio` | Daytime street with colorful houses, a corner store with an awning, parked cars, one passing by, trees and clouds | `general`, `persona`, `tiendita`, `casas`, `coche`, `calle`, `cielo` |

### More interiors

So that a video doesn't always repeat the same office:

<figure><img src="/img/v51-interiores.jpg" alt="Interiors: startup office, data center, podcast studio and TV studio" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>oficina-startup</code>, <code>centro-datos</code>, <code>estudio-podcast</code> and <code>estudio-tv</code></figcaption></figure>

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

### Families of places

`oficina` and `laboratorio` are families. Each different place in the video takes another
version (the usual office, the executive one, the startup or the cubicles; the general laboratory, the chemistry one or
the electronics one), and each video starts with a different one. If the script already asked for one by name, scenes that only say
`oficina` take another. `{nombre: 'oficina', variar: false}` keeps the usual one. With `ambiente: 'auto'`, “podcast”,
“estudio de grabación” (recording studio), “noticiero” (newscast) and “servidores” (servers) lead to their studio or to the data center.

### More places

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

### Extreme sports, esports and culture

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

### The same place, different in every video

The same set no longer looks the same in every video. Depending on the video, what changes is
the palette (wall, wood, fabrics), the back wall (bookcase, credenza, pictures, trophies, board, green wall,
brick, map, filing cabinets, diplomas, neon) and details such as the rug, the plants or the view through the window.
Landscapes change tone (autumn, dry, mist, snow…), terrain shape (the mountain has five: peaks, hills,
range, lone peak and two peaks with a lake) and how much vegetation they have. If the same set appears in two different
places in the video, each comes out in another version; if only the time or the weather changes, it is the same place and keeps its version.
To fix one: `ambiente: {nombre: 'montana', opciones: {version: 3}}` (`variante` works too).

### Generated landscapes

The terrain comes from a function, with rippling water, vegetation and a moving drone camera:

| Setting | What it has |
|---|---|
| `isla` | An island with a beach, palm trees, trees, sea and a boat |
| `montana` | A mountain with a snowy summit, hills, pines and meadow (5 terrain shapes) |
| `playa` | Sand sloping to the sea, palm trees, waves and a sailboat |
| `desierto` | Dunes, cacti and a big sun |
| `bosque` | Tree-covered hills |
| `nevado` | All white, snowy pines and falling snow |
| `oceano` | Open sea with islets and a boat |
| `ciudad` | Blocks of buildings by day |
| `canon` | A red mesa cut by a canyon with strata and a river at the bottom |
| `volcan` | A volcano with glowing lava in the crater and smoke |
| `rio` | A meadow with a winding river and trees on its banks |
| `pradera` | Gentle hills full of flowers |
| `selva` | Dense jungle with palm trees and hills |
| `cascada` | A river falling over a cliff into a pool |

Their shots move: `general`, `dron` (crosses from side to side), `acercar` (moves in on what matters), `persona`,
`espalda`, `cielo` and `rodear`.

## Courts, stages and business {#lugares-nuevos}

They all work like any other [setting](/en/guia/ambientes): by day or night, with weather, with `persona` and with
`ambiente: 'auto'`, which picks them on its own when the script mentions them.

| Setting | Shots | The script picks it if it says… |
|---|---|---|
| `cancha-futbol` | general, persona, balon, porteria, tribuna, aereo, gradas, centro | futbol, gol, portería, estadio |
| `cancha-basquet` | general, persona, aro, balon, gradas, duela, marcador | básquet, NBA, canasta, triple |
| `cancha-voleibol` | general, persona, red, balon, gradas, cancha | voleibol, volley |
| `cancha-beisbol` | general, persona, home, monticulo, jardin, aereo, gradas | béisbol, jonrón, bateador, pitcher |
| `cancha-tenis` | general, persona, red, pelota, fondo, gradas | tenis, raqueta, Wimbledon |
| `auditorio` | general, persona, pantalla, publico, escenario, atril | auditorio, discurso, graduación |
| `teatro` | general, persona, escenario, telon, palcos, publico, candil | teatro, actor, telón, musical |
| `conferencia` | general, persona, pantalla, panel, grafica, publico | conferencia, keynote, startup |
| `sala-juntas` | general, persona, pantalla, mesa, equipo, ventana | inversionistas, socios, ventas, finanzas |
| `vlog` | frente, cerca, general, lado, mic, repisa | vlog, mi canal, hoy les cuento |

Courts and fields come with stands full of people, players in uniform, a referee, light towers, a scoreboard and their ball.

### Background people {#gente-de-fondo}

No place looks empty unless the video asks for it: the street has people walking, the classroom students, the shop
customers, and sports venues players and full stands. `publico` changes it:

```js
ambiente: {nombre: 'salon', publico: 'lleno'}     // 'vacio' | 'poco' | 'normal' (default) | 'lleno'
```

With `ambiente: 'auto'` it is detected from the script: “el estadio estaba vacío” (the stadium was empty) or “no había nadie” (there was nobody) empty it; “lleno” (full),
“repleto” (packed) or “miles de personas” (thousands of people) fill it. The auditorium and the conference have a
screen with a rising chart. The meeting room has four seated colleagues (change them with `gente`), and in
the vlog the person talks to you face on.

For 2D videos there are illustrated backgrounds of the same places: `fondo: {tipo: 'escenario', nombre: 'estadio'}`, and also
`cancha-basquet`, `teatro`, `auditorio`, `sala-juntas`, `ciudad-noche`, `campo`, `calle`, `oficina` and `mar`.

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

## Forest edge {#linde-del-bosque-4-8}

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

## Ranch and its kitchen {#rancho-y-su-cocina-4-8}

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

## Stadium in layers {#estadio-por-capas-4-8}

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

## Platform levels {#niveles-de-plataformas-6-2}

`mundo-plataformas` is a video game level the person jumps through, and `piezas` puts chests, traps or flags in
any other 3D place. See [Levels, powers and transformations](./niveles-y-poderes).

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

## What the landscapes look like {#paisajes}

<figure><img src="/img/paisajes-3.jpg" alt="The 14 landscapes" loading="lazy" style="width:60%;border-radius:12px"><figcaption>The 14 landscapes: the earlier ones with more detail, and the new canyon, volcano, river, meadow, jungle and waterfall</figcaption></figure>

Terrain with fractal relief and ridges, rock on the slopes, snow with an irregular edge, a gradient sky with sun,
turquoise water at the shore and blue in the deep, and rocks, bushes, grass and flowers that change place in every video.
New: `canon`, `volcan`, `rio`, `pradera`, `selva` and `cascada` (`ambiente: 'auto'` also picks them).

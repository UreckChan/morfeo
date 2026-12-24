---
description: 'Morfeo characters: bodies with natural proportions, 24 templates of women and men, features, eyes, eyebrows, beards, tattoos, clothing by pieces, 84 outfits, animated actions and 54 animals, in 3D and 2D.'
---

# Characters, clothing and actions

<Pide guia="personajes" />

Each person is assembled from pieces. Nothing is fixed: the trade, clothing, accessories, face and what they do
are chosen in the script, and whatever you don't say Morfeo fills in **differently in every video** and to suit the place (formal at the
office, light at the beach, warm in the snow).

<figure><img src="/img/personajes-3.jpg" alt="Random people in the four styles, and trades" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Random people in four styles (redondo, bloques, chibi and estilizado) and their trades</figcaption></figure>

## Quick start: a template {#rapido-una-plantilla}

```js
persona: 'mujer-rizada'
persona: {personaje: 'hombre-barbon', atuendo: 'chef'}   // whatever you add takes priority
```

<figure><img src="/img/v7-personajes.jpg" alt="Templates of women and men with different bodies, hairstyles and features" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Some of the 24 templates, in 3D and in 2D</figcaption></figure>

- **Women:** `mujer-rizada`, `mujer-pelirroja`, `mujer-rubia`, `mujer-afro`, `mujer-atleta`, `mujer-gotica`, `mujer-ejecutiva`,
  `mujer-gordita`, `mujer-tatuada`, `mujer-asiatica`, `mujer-embarazada`, `mujer-canosa`.
- **Men:** `hombre-barbon`, `hombre-fuerte`, `hombre-flaco`, `hombre-gordo`, `hombre-calvo`, `hombre-rubio`, `hombre-rastas`,
  `hombre-tatuado`, `hombre-asiatico`, `hombre-bigoton`, `hombre-vikingo`, `hombre-intelectual`.

Everything on this page also applies to the 2D `caricatura` layer. To see them: `npx morfeo capacidades ver mujer-rizada hombre-vikingo`.

## Body styles {#estilos-de-cuerpo}

```js
ambiente: {nombre: 'oficina', persona: {estilo: 'bloques'}}
```

| Style | What it looks like |
|---|---|
| `natural` | The default: human proportions, elbows, knees and hands with fingers. |
| `redondo` | The one from versions 3 to 6. Use it to continue a series that already started that way. |
| `bloques` | A cube body and head, like a block toy. |
| `chibi` | A huge head, a small body. |
| `estilizado` | Tall and slim, more realistic. |
| `comic` | 3D cartoon: a huge head, big eyes and rosy cheeks (for comic-style stories with `onomatopeya`). |
| `muneco` | A clay-like toy figure: big head, doll eyes and smooth skin. Ideal for stories. |
| `clasico` | The body from versions 2.x, unchanged. |

Also: `altura` (0.6 to 1.5), `cuerpo` (`delgado`, `flaco`, `normal`, `robusto`, `gordo`,
`panzon`, `atletico`, `musculoso`, `fornido`, `espigado`, `curvilineo`, `embarazada`) and `edad` (`bebe`, `nino`,
`joven`, `adulto`, `mayor`, `anciano`).

## Clothing and accessories by pieces {#ropa-y-accesorios-por-piezas}

Each piece is a name or `{tipo, color, color2}`:

```js
persona: {
	torso: {tipo: 'sudadera', color: '#2F6FE0'},
	piernas: 'jeans',
	pies: {tipo: 'tenis', color: '#FFFFFF', color2: '#E5484D'},
	cabeza: 'gorra-atras',
	collar: 'cadena',
	aretes: 'aro',
	munecas: 'reloj',
	espalda: 'mochila',
}
```

| Slot | Options |
|---|---|
| `pelo` | rapado, corto, copete, flequillo, lacio, ondulado, rizado, afro, rastas, trenzas, mohicano, cola, cola-alta, chongo, dos-chongos, bob, largo, largo-ondulado, melena, calvo, entradas, picos, raya, chino, capucha (+ `colorPelo`) |
| `cabeza` | gorra, gorra-atras, sombrero, vaquero, gorro, casco, casco-obra, boina, diadema, corona, chef, enfermera, graduado, policia, piloto, militar, bombero, monja, astronauta, mago, pirata, charro, audifonos, banda |
| `lentes` | redondos, cuadrados, sol, aviador, gogles |
| `aretes` | boton, aro, colgante |
| `collar` | cadena, perlas, dije, gafete, estetoscopio, silbato |
| `cuello` | corbata, mono, bufanda, cuello-blanco, paliacate |
| `torso` | playera, camisa, polo, blusa, sudadera, chamarra, saco, chaleco, top, vestido, uniforme, bata, delantal, overol, traje-espacial, tunica, armadura, sueter (+ `patron`: rayas, cuadros, lunares, banda, mitades; `manga`; `numero`) |
| `piernas` | jeans, pantalon, pants, short, falda, falda-larga, overol, mallas |
| `pies` | tenis, botas, zapatos, tacones, sandalias, tachones, botas-obra, descalzo |
| `munecas` | reloj, pulsera, reloj-pulsera |
| `espalda` | mochila, capa, alas-ave, alas-murcielago, alas-hada, tanque, caja, guitarra |

## Trades (recipes) {#oficios-recetas}

`atuendo` is a recipe of pieces, and whatever you add changes it piece by piece:

```js
persona: {atuendo: 'doctor', pies: 'tenis', lentes: 'redondos'}
```

There are 84 built in. Some of them: ranchero, ranchera (palm hat, shawl), policía, enfermera, obrero, escolar, payaso, monja, chef, pijama, abrigo, vestido, militar, traje,
deportivo, vaquero, bombero, doctor, sacerdote, repartidor, charro, futbolista, basquetbolista, beisbolista, tenista,
voleibolista, árbitro, piloto, astronauta, mecánico, científico, programador, maestro, oficinista, ejecutiva, mesero,
granjero, surfista, skater, rapero, rockero, gamer, pirata, mago, rey, reina, superhéroe, caballero, hada, ángel,
vampiro, músico, pescador, bailarina, turista, graduado and sudadera.

Missing a profession? Create it in `morfeo.config.mjs` without programming:

```js
atuendos: {
	salvavidas: {torso: {tipo: 'top', color: '#E5484D'}, piernas: {tipo: 'short', color: '#E5484D'}, pies: 'descalzo', collar: 'silbato'},
},
```

And save it in your library for other projects (`npx morfeo plantillas guardar salvavidas`).

### Roles: the grandfather, the grandmother, the child {#roles-el-abuelo-la-abuela-el-nino-4-8}

In family stories it is enough to name the role. `personaje: 'abuela'` (or `persona: 'abuela'`) already comes out as an
older lady with a bun; `abuelo` with a mustache and receding hairline, `niño` as a boy:

```js
gente: [
	{asiento: 'izq', quien: 'abuelo', personaje: 'abuelo', atuendo: 'ranchero'},
	{asiento: 'der', quien: 'abuela', personaje: 'abuela', atuendo: 'ranchera'},
	{asiento: 'frente', quien: 'tomas', personaje: 'niño', expresion: 'miedo'},
]
```

Roles: abuelo, abuela, viejito, viejita, señor, señora, don, doña, papá, mamá, tío, tía, niño, niña, bebé, joven,
chavo, chava, hermano, hermana, ranchero and ranchera. Whatever you add takes priority over the role, and a custom character
with that name (in `personajes3d`) beats the built-in one.

## Skin, face, beard and mustache {#piel-cara-barba-y-bigote}

<figure><img src="/img/rasgos-modelos-3.jpg" alt="Features, beards and animated models" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Features, beards, mustaches and skin tones; animated models by Kenney and KayKit</figcaption></figure>

**Feature sets:** `facciones: 'finas'`, `marcadas`, `dulces`, `rudas`, `redondas`, `elegantes`, `cansadas` or `villano` set
the face, eyes, eyebrows, nose and lips all at once. Any feature you write separately takes priority.

```js
persona: {piel: 'morena', ojos: 'almendrados', colorOjos: 'miel', cejas: 'pobladas', nariz: 'aguilena', barba: 'chivo', bigote: 'manubrio'}
```

- `piel`: muy-clara, clara, triguena, apinonada, morena-clara, morena, morena-oscura, oscura, muy-oscura (fantasy:
  verde, azul, gris, morado, rojo, zombi) or a color.
- `ojos` (normales, grandes, chicos, almendrados, rasgados, redondos), `colorOjos`, `cejas` (gruesas, delgadas,
  pobladas, arqueadas, unicejas), `nariz` (chica, grande, respingada, ancha, aguilena), `labios` (delgados, gruesos) and
  `colorLabios`, `orejas` (chicas, grandes, puntiagudas), `pestanas`, `lunar`, `pecas`, `cicatriz`, `arrugas`,
  `maquillaje`.
- `barba`: corta, completa, larga, candado, chivo, patillas, tres-dias, perilla, degradada, lenador, vikinga, balbo, mosca ·
  `bigote`: normal, grueso, manubrio, lapiz, herradura, dali, morsa, chevron, imperial, ralo · `colorBarba`.
- `rostro` (redondo, ovalado, alargado, cuadrado, corazon, diamante, ancho), `mejillas`, `menton`, `colorCejas`,
  `piercing` and `tatuajes` (`[{tipo: 'rosa', donde: 'antebrazo-der'}]`; long sleeves cover them).
- Colors accept a name or a code: `colorPelo: 'pelirrojo'`, `colorOjos: 'miel'`, `colorLabios: '#B03A48'`.
- There are more eyes, eyebrows, noses, lips, hairstyles and garments than fit here: `npx morfeo capacidades persona`.

### Living expressions and tailored clothing {#expresiones-vivas-y-confeccion-de-ropa-5-5}

<figure><img src="/img/v55-expresiones-ropa.jpg" alt="Facial expressions and 3D clothing tailoring in redondo, estilizado and bloques" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Soft blinking, two-segment eyebrows, clenched teeth and clothing details on round, stylized and block characters</figcaption></figure>

Characters (both round/stylized and `bloques`/Roblox) no longer keep a rigid face:

- **Living blink and gaze:** soft blinking with closing eyelids and an occasional double blink, eye micro-movements (saccades), a double highlight in the iris, an upper eyelid crease and a cheek-raising (Duchenne) smile.
- **Articulated eyebrows and gestures:** arched two-segment eyebrows with natural asymmetry (`sospecha`, `pensativo`), a furrowed brow in `enojado` and `triste`, and a mouth synced to speech (including clenched teeth in `enojado`).
- **Clothing with tailoring details:** fabric texture with wrinkles and stitching, shoulder and side seams, folds at the waist, a metal zipper with a pull and slanted pockets on `chamarra`, a chest pocket and placket on `camisa` and `polo`, a pocket square on `saco`, tipped drawstrings on `sudadera`, sports stripes on `uniforme`, golden stitching on `jeans` and **striped sports socks** when combining `short` with `tenis` or `tachones`.
- **Quick change per scene:** change only the face or a garment in one scene without repeating the whole `ambiente`:

```js
{say: 'Me sorprendió muchísimo.', plano: 'persona', expresion: 'sorpresa'}
{say: 'Pero luego me enojé.', plano: 'persona', expresion: 'enojado'}
{say: 'Al final me puse el uniforme.', persona: {expresion: 'feliz', torso: {tipo: 'uniforme', color: '#1D4ED8', color2: '#FFE14D'}}}
```

## Diverse bodies and skin features {#cuerpos-diversos-y-rasgos-de-la-piel}

<figure><img src="/img/diversos-3.jpg" alt="Features, prostheses, aids and fish with fins" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Acne, dark circles, scars and an eye patch; prostheses, crutches and a wheelchair; fish with fins; the same in 2D</figcaption></figure>

```js
persona: {acne: true, ojeras: true, cicatriz: ['ojo', 'labio'], parche: 'izquierdo', manchas: true}
persona: {falta: ['pierna-izq'], protesis: ['pierna-izq-carrera'], accion: 'trotar'}
persona: {falta: ['antebrazo-der'], protesis: ['antebrazo-der']}   // with a hook
persona: {apoyo: 'silla-ruedas'}                                   // sits in their wheelchair
```

- `acne`, `ojeras`, `manchas` (vitiligo), `cicatriz` (true or where: mejilla, ojo, frente, labio, ceja; or several),
  `parche` (true, 'izquierdo' or 'derecho'), `arrugas`, `pecas`, `lunar`.
- `falta`: brazo, antebrazo, mano, pierna, ojo or oreja, on either side (`'brazo-izq'`, `'ojo-der'`…). Missing a leg and
  without a prosthesis, the person uses crutches.
- `protesis`: leg (tube and foot), running leg (blade), arm or forearm (hook), hand.
- `apoyo`: `baston`, `muletas`, `silla-ruedas`, `andadera`.

It all works the same in the 2D cartoon.

## Animated actions {#acciones-animadas}

<figure><img src="/img/acciones-3.jpg" alt="Sports actions" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Shooting a basket, spiking, heading and running, each with its ball</figcaption></figure>

```js
persona: {atuendo: 'futbolista', accion: 'patear'}                // from the start
persona: {estados: [{en: 2.4, accion: 'tirar'}, {en: 5, accion: 'celebrar'}]}
persona: {accion: {accion: 'driblar', veces: 4}}
```

Built in: correr, trotar, patear (shot on goal), gol (knee-slide celebration), tirar (basketball shot), clavar, driblar, rematar
(volleyball), cabecear, batear, lanzar, saque (tennis), saltar, celebrar, aplaudir, bailar, agacharse, caer, empujar and
levantar. The sports ones come with their ball, which flies off on impact.

Each action is made of **keyframes** (data), so you can change one or create another:

```js
animaciones: {
	chilena: {
		duracion: 1.2,
		balon: 'balon-futbol',
		claves: [
			{t: 0, bi: [0, 30], bd: [0, 30], pi: 0, pd: 0, balon: [0, 2.2, 0.5]},
			{t: 0.45, bi: [-60, 70], bd: [-60, 70], pi: -40, pd: -150, sube: 0.9, inclina: -80, balon: [0, 2.1, 0.3]},
			{t: 1, bi: [0, 30], bd: [0, 30], sube: 0, inclina: 0, balon: [0, 2.5, -9]},
		],
	},
},
```

Arms are `[forward, outward]` and legs are in degrees (negative = forward; -180 = up), `sube` (meters), `inclina`
(torso degrees), `giro`, `avanza` and `balon` `[x, y, z]`. A custom one with a built-in name replaces it.

## Animated models {#modelos-animados}

```js
persona: {modelo: 'caballero', accion: 'correr'}
```

Characters with their own animations (CC0): `bloque-a` … `bloque-r` and `mini-mujer-a…f` / `mini-hombre-a…f` (Kenney),
`caballero`, `barbaro`, `maga`, `picara`, `encapuchado`, `esqueleto`, `esqueleto-guerrero`, `esqueleto-mago`,
`esqueleto-picaro` (KayKit), or the path to your own `.glb`. The pose and the action use the model's closest clip, and
`cabeza`, `lentes` and `sostiene` attach to its bones.

## Animals {#animales}

<figure><img src="/img/animales-3.jpg" alt="Animals with accessories" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Animals with a cap, glasses, hat, cape and wings</figcaption></figure>

```js
persona: {especie: 'gato', cabeza: 'sombrero', collar: 'dije', espalda: 'capa'}
```

perro, gato, caballo, unicornio, vaca, cerdo, oveja, conejo, oso, panda, león, tigre, zorro, lobo, elefante, jirafa,
cebra, ratón, cocodrilo, tortuga, rana, dinosaurio, dragón, mono, pingüino, gallina, pato, águila, loro, pez, tiburón,
delfín, ballena and cabra (or `chiva`: curved horns, a goatee and slit pupils). They walk, run, sit and jump. Land animals can wear wings; fish swim with their fins and birds already have their wings.

They have textured fur, scales or skin, a one-piece body (rump, waist and chest), legs with knees
and claws; the whale is its own model (pleated belly, long fins, a tail that goes up and down, and its spout). When an
animal is the protagonist, the camera frames it by size: a mouse up close, a whale from afar.

On a figure, `ojos: '#FFD23F'` makes its eyes glow in the dark: `{animal: 'cabra', color: '#1E1B1A', ojos: '#FFD23F', ancla: 'corral-frente'}`.

## Trades in action {#oficios-en-accion}

`actividad` sets the person working in a loop with their tool: `picar` (knife), `revolver`, `cocinar`
(pan), `servir`, `llevar` (tray), `cobrar`, `atender`, `comer`, `beber`, `teclear`, `martillar`, `reparar`,
`revisar` (notebook), `barrer` (broom), `empacar` (box), `cargar`, `ensenar`, `explicar`, `cortar` (scissors),
`trotar` and `pesas`. If seated, they stay seated (only the arms move). See [Seeing it happen](/en/guia/en-accion).

Clothing is another layer over the body: textured fabric, hem, collar, belt, cuffs and sneakers with volume.

## What doesn't exist, you add {#lo-que-no-existe-se-agrega}

No list on this page is a limit. If the topic calls for something Morfeo doesn't have, it is created once and used like the
built-in ones (and saved in the library for other projects):

<figure><img src="/img/propias-3.jpg" alt="Custom garments: Viking helmet, sword, tattoo and horns" loading="lazy" style="width:70%;border-radius:12px"><figcaption>A Viking helmet, sword, tattoo and horns made as custom garments</figcaption></figure>

- **Garments and body parts**: a helmet, light-up sneakers, a tattoo, horns, a tail, a piercing, a
  new hairstyle. A file with `// @ranura cabeza` (or pelo, cara, lentes, aretes, torso, cuello, collar, espalda,
  cuerpo, piernas, pies, munecas, mano) registered in `prendas`. It goes in its slot (`cabeza: 'casco-vikingo'`,
  `sostiene: 'espada'`) or in `extras`, without limit. With a built-in name, it replaces it.
- **Species**: with data on top of a built-in one (`especies: {ajolote: {base: 'rana', c: '#F2A8C8', extra: ['cresta']}}`)
  or a file that draws the whole animal.
- **Trades** (`atuendos`), **actions** (`animaciones`) and **titles** (`rotulos`), as explained above.

```js
// morfeo.config.mjs
prendas: {'casco-vikingo': './prendas/CascoVikingo.tsx', 'cola-zorro': './prendas/ColaZorro.tsx'},
especies: {ajolote: {base: 'rana', c: '#F2A8C8', c2: '#FFD8E8', cola: 'larga', extra: ['cresta']}},
// script
persona: {cabeza: 'casco-vikingo', extras: [{tipo: 'cola-zorro', color: '#E0702A'}], sostiene: 'espada'}
```

Your AI knows how to make them: the `morfeo-plantillas` skill includes the guide for each slot (where the drawing's origin goes and which
body measurements it receives).

## In 2D {#en-2d}

For a complete drawn shot, with a place and several characters that act, use the [`escena2d`](./capas#escena2d) layer.

The cartoon uses the same recipes and pieces:

```js
{tipo: 'caricatura', atuendo: 'chef', peinado: 'afro', piel: 'morena', aretes: 'aro', lentesTipo: 'sol', barba: 'chivo'}
```

<figure><img src="/img/caricatura-3.jpg" alt="2D cartoons with pieces" loading="lazy" style="width:60%;border-radius:12px"><figcaption>2D cartoon with trades, hats, beard, mustache and accessories</figcaption></figure>

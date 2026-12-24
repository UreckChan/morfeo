---
description: 'Personajes de Morfeo: cuerpo con proporciones naturales, 24 plantillas de mujeres y hombres, facciones, ojos, cejas, barbas, tatuajes, ropa por piezas, 84 atuendos, acciones animadas y 54 animales, en 3D y en 2D.'
---

# Personajes, ropa y acciones

<Pide guia="personajes" />

Cada persona se arma por piezas. Nada es fijo: el oficio, la ropa, los accesorios, la cara y lo que hace
se eligen en el guion, y lo que no digas lo pone Morfeo **distinto en cada video** y acorde al lugar (formal en la
oficina, ligera en la playa, abrigada en la nieve).

<figure><img src="/img/personajes-3.jpg" alt="Personas al azar en los cuatro estilos y oficios" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Personas al azar en cuatro estilos (redondo, bloques, chibi y estilizado) y sus oficios</figcaption></figure>

## Rápido: una plantilla

```js
persona: 'mujer-rizada'
persona: {personaje: 'hombre-barbon', atuendo: 'chef'}   // lo que digas aparte manda
```

<figure><img src="/img/v7-personajes.jpg" alt="Plantillas de mujeres y hombres con distintos cuerpos, peinados y rasgos" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Algunas de las 24 plantillas, en 3D y en 2D</figcaption></figure>

- **Mujeres:** `mujer-rizada`, `mujer-pelirroja`, `mujer-rubia`, `mujer-afro`, `mujer-atleta`, `mujer-gotica`, `mujer-ejecutiva`,
  `mujer-gordita`, `mujer-tatuada`, `mujer-asiatica`, `mujer-embarazada`, `mujer-canosa`.
- **Hombres:** `hombre-barbon`, `hombre-fuerte`, `hombre-flaco`, `hombre-gordo`, `hombre-calvo`, `hombre-rubio`, `hombre-rastas`,
  `hombre-tatuado`, `hombre-asiatico`, `hombre-bigoton`, `hombre-vikingo`, `hombre-intelectual`.

Todo lo de esta página vale también en la capa 2D `caricatura`. Para verlos: `npx morfeo capacidades ver mujer-rizada hombre-vikingo`.

## Estilos de cuerpo

```js
ambiente: {nombre: 'oficina', persona: {estilo: 'bloques'}}
```

| Estilo | Cómo se ve |
|---|---|
| `natural` | El normal: proporciones humanas, codos, rodillas y manos con dedos. |
| `redondo` | El de las versiones 3 a 6. Úsalo para seguir una serie que ya empezó así. |
| `bloques` | Cuerpo y cabeza de cubo, tipo juguete de bloques. |
| `chibi` | Cabeza enorme, cuerpo chico. |
| `estilizado` | Alto y delgado, más realista. |
| `comic` | Caricatura 3D: cabeza enorme, ojos grandes y mejillas rosadas (para historias tipo cómic con `onomatopeya`). |
| `muneco` | Muñeco de juguete tipo plastilina: cabeza grande, ojos de muñeco y piel lisa. Ideal para historias. |
| `clasico` | El cuerpo de las versiones 2.x, igualito. |

Además: `altura` (0.6 a 1.5), `cuerpo` (`delgado`, `flaco`, `normal`, `robusto`, `gordo`,
`panzon`, `atletico`, `musculoso`, `fornido`, `espigado`, `curvilineo`, `embarazada`) y `edad` (`bebe`, `nino`,
`joven`, `adulto`, `mayor`, `anciano`).

## Ropa y accesorios por piezas

Cada pieza es un nombre o `{tipo, color, color2}`:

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

| Ranura | Opciones |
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

## Oficios (recetas)

`atuendo` es una receta de piezas, y lo que digas aparte la cambia pieza por pieza:

```js
persona: {atuendo: 'doctor', pies: 'tenis', lentes: 'redondos'}
```

De fábrica hay 84. Algunas: ranchero, ranchera (sombrero de palma, rebozo), policía, enfermera, obrero, escolar, payaso, monja, chef, pijama, abrigo, vestido, militar, traje,
deportivo, vaquero, bombero, doctor, sacerdote, repartidor, charro, futbolista, basquetbolista, beisbolista, tenista,
voleibolista, árbitro, piloto, astronauta, mecánico, científico, programador, maestro, oficinista, ejecutiva, mesero,
granjero, surfista, skater, rapero, rockero, gamer, pirata, mago, rey, reina, superhéroe, caballero, hada, ángel,
vampiro, músico, pescador, bailarina, turista, graduado, sudadera y pijama.

¿Falta una profesión? Créala en `morfeo.config.mjs` sin programar:

```js
atuendos: {
	salvavidas: {torso: {tipo: 'top', color: '#E5484D'}, piernas: {tipo: 'short', color: '#E5484D'}, pies: 'descalzo', collar: 'silbato'},
},
```

Y guárdala en tu biblioteca para otros proyectos (`npx morfeo plantillas guardar salvavidas`).

### Roles: el abuelo, la abuela, el niño {#roles-el-abuelo-la-abuela-el-nino-4-8}

En historias de familia basta con decir el papel. `personaje: 'abuela'` (o `persona: 'abuela'`) ya sale como una
señora mayor con chongo; `abuelo` con bigote y entradas, `niño` de niño:

```js
gente: [
	{asiento: 'izq', quien: 'abuelo', personaje: 'abuelo', atuendo: 'ranchero'},
	{asiento: 'der', quien: 'abuela', personaje: 'abuela', atuendo: 'ranchera'},
	{asiento: 'frente', quien: 'tomas', personaje: 'niño', expresion: 'miedo'},
]
```

Roles: abuelo, abuela, viejito, viejita, señor, señora, don, doña, papá, mamá, tío, tía, niño, niña, bebé, joven,
chavo, chava, hermano, hermana, ranchero y ranchera. Lo que pongas aparte manda sobre el rol, y un personaje propio
con ese nombre (en `personajes3d`) gana al de fábrica.

## Piel, cara, barba y bigote

<figure><img src="/img/rasgos-modelos-3.jpg" alt="Rasgos, barbas y modelos animados" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Rasgos, barbas, bigotes y tonos de piel; modelos animados de Kenney y KayKit</figcaption></figure>

**Juegos de facciones:** `facciones: 'finas'`, `marcadas`, `dulces`, `rudas`, `redondas`, `elegantes`, `cansadas` o `villano` ponen
de una vez cara, ojos, cejas, nariz y labios. Cualquier rasgo que escribas aparte manda.

```js
persona: {piel: 'morena', ojos: 'almendrados', colorOjos: 'miel', cejas: 'pobladas', nariz: 'aguilena', barba: 'chivo', bigote: 'manubrio'}
```

- `piel`: muy-clara, clara, triguena, apinonada, morena-clara, morena, morena-oscura, oscura, muy-oscura (de fantasía:
  verde, azul, gris, morado, rojo, zombi) o un color.
- `ojos` (normales, grandes, chicos, almendrados, rasgados, redondos), `colorOjos`, `cejas` (gruesas, delgadas,
  pobladas, arqueadas, unicejas), `nariz` (chica, grande, respingada, ancha, aguilena), `labios` (delgados, gruesos) y
  `colorLabios`, `orejas` (chicas, grandes, puntiagudas), `pestanas`, `lunar`, `pecas`, `cicatriz`, `arrugas`,
  `maquillaje`.
- `barba`: corta, completa, larga, candado, chivo, patillas, tres-dias, perilla, degradada, lenador, vikinga, balbo, mosca ·
  `bigote`: normal, grueso, manubrio, lapiz, herradura, dali, morsa, chevron, imperial, ralo · `colorBarba`.
- `rostro` (redondo, ovalado, alargado, cuadrado, corazon, diamante, ancho), `mejillas`, `menton`, `colorCejas`,
  `piercing` y `tatuajes` (`[{tipo: 'rosa', donde: 'antebrazo-der'}]`; la manga larga los tapa).
- Los colores aceptan nombre o código: `colorPelo: 'pelirrojo'`, `colorOjos: 'miel'`, `colorLabios: '#B03A48'`.
- Hay más ojos, cejas, narices, labios, peinados y prendas de los que caben aquí: `npx morfeo capacidades persona`.

### Expresiones vivas y confección de ropa {#expresiones-vivas-y-confeccion-de-ropa-5-5}

<figure><img src="/img/v55-expresiones-ropa.jpg" alt="Expresiones faciales y confección de ropa 3D en redondo, estilizado y bloques" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Parpadeo suave, cejas articuladas en 2 segmentos, dientes apretados y detalles de ropa en personajes redondos, estilizados y de bloques</figcaption></figure>

Los personajes (tanto redondos/estilizados como en `bloques`/Roblox) ya no se quedan con la cara rígida:

- **Parpadeo y mirada vivos:** parpadeo suave con cierre de párpados y doble parpadeo ocasional, micro-movimientos oculares (sacadas), doble brillo en el iris, pliegue del párpado superior y sonrisa con mejillas (Duchenne).
- **Cejas articuladas y gestos:** cejas arqueadas en 2 segmentos con asimetría natural (`sospecha`, `pensativo`), ceño fruncido en `enojado` y `triste`, y boca sincronizada al hablar (incluyendo dientes apretados en `enojado`).
- **Ropa con detalle de confección:** textura de tela con arrugas y pespuntes, costuras de hombros y costados, pliegues en la cintura, cierre metálico con jalador y bolsillos diagonales en `chamarra`, bolsillo al pecho y tapeta en `camisa` y `polo`, pañuelo en `saco`, cordones con remate en `sudadera`, franjas deportivas en `uniforme`, pespuntes dorados en `jeans` y **calcetas deportivas con franjas** al combinar `short` con `tenis` o `tachones`.
- **Cambio rápido por escena:** cambia solo la cara o alguna prenda en una escena sin repetir todo el `ambiente`:

```js
{say: 'Me sorprendió muchísimo.', plano: 'persona', expresion: 'sorpresa'}
{say: 'Pero luego me enojé.', plano: 'persona', expresion: 'enojado'}
{say: 'Al final me puse el uniforme.', persona: {expresion: 'feliz', torso: {tipo: 'uniforme', color: '#1D4ED8', color2: '#FFE14D'}}}
```

## Cuerpos diversos y rasgos de la piel

<figure><img src="/img/diversos-3.jpg" alt="Rasgos, prótesis, apoyos y peces con aletas" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Acné, ojeras, cicatrices y parche; prótesis, muletas y silla de ruedas; peces con aletas; lo mismo en 2D</figcaption></figure>

```js
persona: {acne: true, ojeras: true, cicatriz: ['ojo', 'labio'], parche: 'izquierdo', manchas: true}
persona: {falta: ['pierna-izq'], protesis: ['pierna-izq-carrera'], accion: 'trotar'}
persona: {falta: ['antebrazo-der'], protesis: ['antebrazo-der']}   // con gancho
persona: {apoyo: 'silla-ruedas'}                                   // va sentada en su silla
```

- `acne`, `ojeras`, `manchas` (vitíligo), `cicatriz` (true o dónde: mejilla, ojo, frente, labio, ceja; o varias),
  `parche` (true, 'izquierdo' o 'derecho'), `arrugas`, `pecas`, `lunar`.
- `falta`: brazo, antebrazo, mano, pierna, ojo u oreja, de cada lado (`'brazo-izq'`, `'ojo-der'`…). Sin una pierna y
  sin prótesis, la persona va con muletas.
- `protesis`: pierna (tubo y pie), pierna de carrera (hoja), brazo o antebrazo (gancho), mano.
- `apoyo`: `baston`, `muletas`, `silla-ruedas`, `andadera`.

Todo vale igual en la caricatura 2D.

## Acciones animadas

<figure><img src="/img/acciones-3.jpg" alt="Acciones deportivas" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Tiro a la canasta, remate, cabezazo y correr, con su balón</figcaption></figure>

```js
persona: {atuendo: 'futbolista', accion: 'patear'}                // desde que empieza
persona: {estados: [{en: 2.4, accion: 'tirar'}, {en: 5, accion: 'celebrar'}]}
persona: {accion: {accion: 'driblar', veces: 4}}
```

De fábrica: correr, trotar, patear (tiro a gol), gol (festejo de rodillas), tirar (canasta), clavar, driblar, rematar
(voleibol), cabecear, batear, lanzar, saque (tenis), saltar, celebrar, aplaudir, bailar, agacharse, caer, empujar y
levantar. Las deportivas traen su balón, que vuela con el golpe.

Cada acción son **cuadros clave** (datos), así que puedes cambiar una o crear otra:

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

Brazos `[adelante, afuera]` y piernas en grados (negativo = al frente; -180 = arriba), `sube` (metros), `inclina`
(grados del torso), `giro`, `avanza` y `balon` `[x, y, z]`. Una propia con el nombre de una de fábrica la reemplaza.

## Modelos animados

```js
persona: {modelo: 'caballero', accion: 'correr'}
```

Personajes con sus propias animaciones (CC0): `bloque-a` … `bloque-r` y `mini-mujer-a…f` / `mini-hombre-a…f` (Kenney),
`caballero`, `barbaro`, `maga`, `picara`, `encapuchado`, `esqueleto`, `esqueleto-guerrero`, `esqueleto-mago`,
`esqueleto-picaro` (KayKit), o la ruta a tu propio `.glb`. La pose y la acción usan el clip más parecido del modelo, y
`cabeza`, `lentes` y `sostiene` se pegan a sus huesos.

## Animales

<figure><img src="/img/animales-3.jpg" alt="Animales con accesorios" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Animales con gorra, lentes, sombrero, capa y alas</figcaption></figure>

```js
persona: {especie: 'gato', cabeza: 'sombrero', collar: 'dije', espalda: 'capa'}
```

perro, gato, caballo, unicornio, vaca, cerdo, oveja, conejo, oso, panda, león, tigre, zorro, lobo, elefante, jirafa,
cebra, ratón, cocodrilo, tortuga, rana, dinosaurio, dragón, mono, pingüino, gallina, pato, águila, loro, pez, tiburón,
delfín, ballena y cabra (o `chiva`: cuernos curvos, barbilla y pupila de raya). Caminan, corren, se sientan y saltan. Los de tierra pueden llevar alas; los peces nadan con sus aletas y las aves ya traen sus alas.

Tienen pelo, escamas o piel con relieve, cuerpo de una pieza (grupa, cintura y pecho), patas con rodilla
y garras; la ballena es propia (vientre con pliegues, aletas largas, cola que sube y baja y su chorro). Cuando un
animal es el protagonista, la cámara lo encuadra según su tamaño: un ratón de cerca, una ballena de lejos.

En una figura, `ojos: '#FFD23F'` los hace brillar en la oscuridad: `{animal: 'cabra', color: '#1E1B1A', ojos: '#FFD23F', ancla: 'corral-frente'}`.

## Oficios en acción

`actividad` pone a la persona a trabajar en bucle con su herramienta: `picar` (cuchillo), `revolver`, `cocinar`
(sartén), `servir`, `llevar` (charola), `cobrar`, `atender`, `comer`, `beber`, `teclear`, `martillar`, `reparar`,
`revisar` (libreta), `barrer` (escoba), `empacar` (caja), `cargar`, `ensenar`, `explicar`, `cortar` (tijeras),
`trotar` y `pesas`. Sentada sigue sentada (solo mueve los brazos). Ver [Que se vea pasar](/guia/en-accion).

La ropa es otra capa sobre el cuerpo: tela con textura, dobladillo, cuello, cinturón, puños y tenis con volumen.

## Lo que no existe, se agrega

Ninguna lista de esta página es un tope. Si el tema pide algo que Morfeo no trae, se crea una vez y se usa como las de
fábrica (y se guarda en la biblioteca para otros proyectos):

<figure><img src="/img/propias-3.jpg" alt="Prendas propias: casco vikingo, espada, tatuaje y cuernos" loading="lazy" style="width:70%;border-radius:12px"><figcaption>Casco vikingo, espada, tatuaje y cuernos hechos como prendas propias</figcaption></figure>

- **Prendas y partes del cuerpo**: un casco, unos tenis con luces, un tatuaje, cuernos, una cola, un piercing, un
  peinado nuevo. Un archivo con `// @ranura cabeza` (o pelo, cara, lentes, aretes, torso, cuello, collar, espalda,
  cuerpo, piernas, pies, munecas, mano) registrado en `prendas`. Va en su ranura (`cabeza: 'casco-vikingo'`,
  `sostiene: 'espada'`) o en `extras`, sin límite. Con el nombre de una de fábrica, la reemplaza.
- **Especies**: con datos sobre una de fábrica (`especies: {ajolote: {base: 'rana', c: '#F2A8C8', extra: ['cresta']}}`)
  o un archivo que dibuja al animal completo.
- **Oficios** (`atuendos`), **acciones** (`animaciones`) y **rótulos** (`rotulos`), como se explicó arriba.

```js
// morfeo.config.mjs
prendas: {'casco-vikingo': './prendas/CascoVikingo.tsx', 'cola-zorro': './prendas/ColaZorro.tsx'},
especies: {ajolote: {base: 'rana', c: '#F2A8C8', c2: '#FFD8E8', cola: 'larga', extra: ['cresta']}},
// guion
persona: {cabeza: 'casco-vikingo', extras: [{tipo: 'cola-zorro', color: '#E0702A'}], sostiene: 'espada'}
```

Tu IA sabe hacerlas: la skill `morfeo-plantillas` trae la guía de cada ranura (dónde va el origen del dibujo y qué
medidas del cuerpo recibe).

## En 2D

Para una toma dibujada completa, con lugar y varios personajes que actúan, usa la capa [`escena2d`](./capas#escena2d).

La caricatura usa las mismas recetas y piezas:

```js
{tipo: 'caricatura', atuendo: 'chef', peinado: 'afro', piel: 'morena', aretes: 'aro', lentesTipo: 'sol', barba: 'chivo'}
```

<figure><img src="/img/caricatura-3.jpg" alt="Caricaturas 2D con piezas" loading="lazy" style="width:60%;border-radius:12px"><figcaption>Caricatura 2D con oficios, sombreros, barba, bigote y accesorios</figcaption></figure>

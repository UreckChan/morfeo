---
description: 'Ambientes 3D listos (de noche: cuarto gamer, sala, arcade; de día: laboratorio, salón, parque, barrio) como fondo vivo de cualquier video, con planos de cámara, cortes en las palabras clave, persona que reacciona, postproceso y sonido de fondo.'
---

# Lugares 3D

<Pide guia="ambientes" />

Un video que solo pone texto y objetos sobre un color liso se siente como una presentación. Un **ambiente** es un set
3D completo, ya armado y con vida, que sirve de fondo a cualquier video, sea 2D o 3D:

```js
export default {
	estilo: 'minimal',             // sirve con cualquier estilo del motor de capas
	ambiente: 'cuarto-gamer',      // o {nombre: 'sala', persona: true}
	scenes: [
		{say: 'Imagina que juegas una hora al día.'},                        // cada escena toma otro ángulo sola
		{say: '¿Cuánto es en diez años?', plano: 'persona'},                  // o el plano que tú digas
		{say: 'Son 3650 horas.', capas: [{tipo: 'contador', a: 3650, sufijo: ' h'}]},
	],
};
```

Esta página es el catálogo. Para elegir la cámara, la hora, quién sale y qué pasa ahí, ve a [Dirigir un lugar](./dirigir-lugares).

## Catálogo

Hay ambientes de noche y de día. En los de noche, con un estilo de texto oscuro (como `explicativo`), el texto pasa solo a claro, y una sombra suave arriba deja leer subtítulos y titular aunque el set sea claro.

| Ambiente | Qué trae | Planos |
|---|---|---|
| `cuarto-gamer` | Escritorio con tele encendida, consola y control, silla gamer, estante con juegos, pósters, tira LED, ventana con lluvia, cama, polvo en la luz | `general`, `persona`, `escritorio`, `tele`, `consola`, `estante`, `ventana`, `contrapicado`, `cenital` |
| `sala` | Sillón frente a la tele, mesa de centro, lámpara de pie, plantas, cuadros, ventana con lluvia y un gato que respira | `general`, `persona`, `espalda`, `tele`, `sillon`, `gato`, `ventana`, `lampara` |
| `casa-abuela` | Sala y cocina de la casa de la abuela | los de `sala`, `cocina`, `cocina-dentro`, `estufa` |
| `casa-abuela-recamara` | Su recámara: cama, ropero, espejo y ventana | `general`, `persona`, `cama`, `puerta`, `ventana`, `ropero`, `espejo`, `pov` |
| `casa-abuela-pasillo` | El pasillo con puertas a los lados | `general`, `persona`, `espalda`, `fondo`, `puerta-izq`, `puerta-der` |
| `casa-abuela-fachada` | La casa por fuera, con calle y tinaco | `general`, `persona`, `puerta`, `ventana`, `calle`, `tinaco` |
| `arcade` | Filas de maquinitas con pantallas animadas, alfombra que brilla, letreros de neón y focos de techo | `general`, `persona`, `maquina`, `espalda`, `pasillo`, `contrapicado` |
| `taller` | Mesa de reparación con un control abierto, cautín humeando, lupa con brazo, tablero de herramientas, lámpara de brazo y repisa con cajas | `general`, `persona`, `mesa`, `control`, `tablero`, `repisa`, `cenital` |
| `oficina` | Dos escritorios con monitor, ventanal de atardecer con la ciudad, pizarrón con gráfica, garrafón y plantas | `general`, `persona`, `monitor`, `ventana`, `pizarron`, `companero` |
| `tienda` | Tienda de videojuegos: pared de juegos, mostrador con caja y vitrina, tele de demostración, isla de ofertas y letrero de neón | `general`, `persona`, `estantes`, `mostrador`, `tele`, `isla` |
| `calle` | Calle de noche con lluvia: fachadas con ventanas encendidas, un local con vitrina, toldo y letrero, farola, banca y un coche estacionado | `general`, `persona`, `vitrina`, `edificios`, `coche`, `farola` |

### Cómo se ven

<div class="galeria-docs">
<figure><img src="/img/isla.jpg" alt="<code>isla</code>" loading="lazy"><figcaption><code>isla</code></figcaption></figure>
<figure><img src="/img/montana.jpg" alt="<code>montana</code> con nieve" loading="lazy"><figcaption><code>montana</code> con nieve</figcaption></figure>
<figure><img src="/img/laboratorio.jpg" alt="<code>laboratorio</code> con nombre" loading="lazy"><figcaption><code>laboratorio</code> con nombre</figcaption></figure>
<figure><img src="/img/cueva.jpg" alt="<code>cueva</code> con su objeto" loading="lazy"><figcaption><code>cueva</code> con su objeto</figcaption></figure>
<figure><img src="/img/plano.jpg" alt="<code>plano</code> técnico" loading="lazy"><figcaption><code>plano</code> técnico</figcaption></figure>
<figure><img src="/img/estudio.jpg" alt="<code>estudio</code>" loading="lazy"><figcaption><code>estudio</code></figcaption></figure>
<figure><img src="/img/inundacion.jpg" alt="<code>barrio</code> inundado" loading="lazy"><figcaption><code>barrio</code> inundado</figcaption></figure>
<figure><img src="/img/otono.jpg" alt="<code>parque</code> en otoño" loading="lazy"><figcaption><code>parque</code> en otoño</figcaption></figure>
</div>

### Desde arriba

`plano: 'cenital'` funciona en todos los lugares, también en los [propios](./elementos-propios):
sirve para explicar tráfico, formaciones, recorridos o cómo está acomodado algo. En interiores mira desde el techo.

<div class="galeria-docs">
<figure><img src="/img/cenital-cancha.jpg" alt="Cancha desde arriba" loading="lazy"><figcaption><code>cancha-futbol</code> cenital</figcaption></figure>
<figure><img src="/img/cenital-parque.jpg" alt="Parque desde arriba" loading="lazy"><figcaption><code>parque</code> cenital</figcaption></figure>
<figure><img src="/img/cenital-beisbol.jpg" alt="Béisbol desde arriba" loading="lazy"><figcaption><code>cancha-beisbol</code> cenital</figcaption></figure>
</div>

### De día

| Ambiente | Qué trae | Planos |
|---|---|---|
| `laboratorio` | Mesas con matraces que burbujean, microscopio, gradilla con tubos, campana de extracción, pantallas con gráficas y ventanal. La persona trae bata | `general`, `persona`, `mesa`, `matraces`, `microscopio`, `pantallas`, `ventana`, `cenital` |
| `salon` | Salón de clases: pizarrón con gis, pupitres, escritorio del maestro, reloj, mapa y ventanas con sol | `general`, `persona`, `pizarron`, `pupitres`, `ventana`, `reloj`, `mapa` |
| `parque` | Pasto, camino, árboles, fuente con agua, banca, faroles, columpio, pájaros y nubes | `general`, `persona`, `fuente`, `camino`, `banca`, `arboles`, `columpio`, `cielo` |
| `barrio` | Calle de día con casas de colores, tiendita con toldo, coches estacionados, uno que pasa, árboles y nubes | `general`, `persona`, `tiendita`, `casas`, `coche`, `calle`, `cielo` |

### Más interiores

Para que un video no repita siempre la misma oficina:

<figure><img src="/img/v51-interiores.jpg" alt="Interiores: oficina startup, centro de datos, estudio podcast y estudio TV" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>oficina-startup</code>, <code>centro-datos</code>, <code>estudio-podcast</code> y <code>estudio-tv</code></figcaption></figure>

| Ambiente | Qué trae | Planos |
|---|---|---|
| `oficina-ejecutiva` | Despacho de madera: escritorio grande con lámpara, librero, ventanal, sillón de piel, diplomas y tapete | `general`, `persona`, `escritorio`, `librero`, `ventana`, `sillon`, `diplomas` |
| `oficina-startup` | Muro de ladrillo con letrero de neón, pizarrón con notas, mesa larga con laptops, puffs, plantas colgantes y ventanal | `general`, `persona`, `mesa`, `neon`, `pizarron`, `ventanal`, `puffs` |
| `oficina-cubiculos` | Seis cubículos con mamparas, monitores con su programa, reloj, póster de metas, impresora y garrafón | `general`, `persona`, `cubiculo`, `pasillo`, `reloj`, `garrafon`, `impresora` |
| `laboratorio-quimica` | Isla con matraces de colores, gradilla, mechero encendido, campana de extracción, frascos y tabla periódica | `general`, `persona`, `matraces`, `campana`, `estantes`, `tabla`, `mechero` |
| `laboratorio-electronica` | Banco con osciloscopio, fuente, placa con chips, cautín, cajoneras, brazo robot y una impresora 3D trabajando | `general`, `persona`, `banco`, `osciloscopio`, `robot`, `cajones`, `impresora` |
| `centro-datos` | Pasillo entre racks con luces que parpadean, charolas de cables y un tablero de monitoreo | `general`, `persona`, `rack`, `leds`, `tablero`, `cables`, `esquina` |
| `estudio-grabacion` | Consola de mezcla con niveles que se mueven, cabina con micrófono y foco de "al aire", bocinas, teclado y guitarra | `general`, `persona`, `consola`, `faders`, `cabina`, `teclado`, `guitarra` |
| `estudio-podcast` | Mesa con dos micrófonos de brazo, paneles hexagonales, aro de neón, cámara en tripié y aro de luz | `general`, `persona`, `microfono`, `mesa`, `neon`, `tripie`, `repisa` |
| `estudio-tv` | Set de noticias: muro de video, escritorio con franja de color, cámaras de estudio con su foco rojo y parrilla de luces | `general`, `persona`, `pantalla`, `escritorio`, `camaras`, `lateral`, `luces` |

### Familias de lugares

`oficina` y `laboratorio` son familias. Cada lugar distinto del video toma otra
versión (la oficina de siempre, la ejecutiva, la startup o la de cubículos; el laboratorio general, el de química o el
de electrónica), y cada video empieza por una distinta. Si el guion ya pidió una por nombre, las escenas que solo dicen
`oficina` toman otra. `{nombre: 'oficina', variar: false}` deja la de siempre. Con `ambiente: 'auto'`, "podcast",
"estudio de grabación", "noticiero" y "servidores" llevan a su estudio o al centro de datos.

### Más lugares

<figure><img src="/img/v53-lugares.jpg" alt="Lugares: biblioteca, laboratorio de física, cueva de cristales y tienda de electrónica" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>biblioteca</code>, <code>laboratorio-fisica</code>, <code>cueva-cristales</code> y <code>tienda-electronica</code></figcaption></figure>

| Ambiente | Qué trae | Planos |
|---|---|---|
| `biblioteca` | Muro de libros en dos pisos con barandal y escalera, ventanales altos, mesas de lectura con lámpara verde, globo terráqueo | `general`, `persona`, `estantes`, `mesa`, `escalera`, `lampara`, `pasillo` |
| `biblioteca-moderna` | Estantes en arco, gradas de lectura con cojines, mesa blanca con pantallas, puffs y paneles de luz | `general`, `persona`, `estantes`, `gradas`, `mesa`, `pufs` |
| `libreria` | Tienda de libros: letrero con nombre, mesas de novedades con pilas de libros, mostrador con caja y sillón de lectura | `general`, `persona`, `estantes`, `novedades`, `mostrador`, `letrero`, `sillon` |
| `laboratorio-biologia` | Cámara de crecimiento con plantas, microscopios, cajas Petri, pecera con peces y un modelo de ADN que gira | `general`, `persona`, `microscopio`, `camara`, `pecera`, `adn` |
| `laboratorio-fisica` | Mesa óptica con un láser que rebota en espejos, bobina de Tesla con chispas, péndulo de Newton y pizarrón con ecuaciones | `general`, `persona`, `laser`, `tesla`, `pendulo`, `pizarron` |
| `laboratorio-robotica` | Brazo robot que trabaja, dos robotitos en la zona de pruebas, tablero de herramientas y estante con robots | `general`, `persona`, `brazo`, `robots`, `tablero`, `estante` |
| `cueva-cristales` | Cueva con cristales gigantes que brillan | los de `cueva` |
| `cueva-hielo` | Bóveda y estalactitas de hielo, luz azul | los de `cueva` |
| `mina` | Túnel con vigas, rieles, focos y una carretilla con mineral | los de `cueva` |
| `cueva-lava` | Río de lava que brilla, rocas al rojo y humo | los de `cueva` |
| `gruta` | Lago subterráneo turquesa bajo un tragaluz | los de `cueva` |
| `tienda-abarrotes` | Tiendita: anaqueles con latas y botellas, refri de refrescos, mostrador con báscula y frascos de dulces, toldo | `general`, `persona`, `anaqueles`, `refri`, `mostrador`, `dulces` |
| `tienda-electronica` | Muro de teles, mesa con celulares y tabletas, exhibidor de audífonos y bocinas, laptops y caja | `general`, `persona`, `teles`, `mesa`, `audio`, `laptops` |

Familias nuevas: `biblioteca` (biblioteca, moderna y librería), `cueva` (las seis cuevas) y `tienda` (la de videojuegos
y la de electrónica; la de abarrotes sale solo si se pide o la voz dice "tiendita", "abarrotes" o "miscelánea").
`laboratorio` suma biología, física y robótica. Con `ambiente: 'auto'`, la voz lleva a cada uno ("una mina
abandonada", "un cenote", "el robot", "el ADN", "compró un iPhone").

### Deportes extremos, esports y cultura

<figure><img src="/img/v55-deportes-cultura.jpg" alt="Lugares: ring-box, skatepark, museo y concierto" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>ring-box</code>, <code>skatepark</code>, <code>museo</code> y <code>concierto</code></figcaption></figure>

| Ambiente | Qué trae | Planos |
|---|---|---|
| `ring-box` | Ring con lonas, cuerdas, esquinas roja/azul, reflectores y público alrededor (boxeo, MMA, UFC) | `general`, `partido`, `persona`, `esquina`, `cenital` |
| `cancha-americano` | Campo con yardas, zonas de anotación y postes en Y (NFL, rugby) | `general`, `partido`, `zona`, `persona`, `cenital` |
| `pista-carreras` | Recta y curva con pianos rojo/blanco, pórtico LED de salida, gradas y autos 3D (F1, carreras) | `general`, `partido`, `salida`, `curva`, `persona`, `cenital` |
| `skatepark` | Quarter-pipes, funbox, riel metálico de grind, patineta 3D y grafitis urbanos | `general`, `partido`, `rampa`, `riel`, `persona`, `cenital` |
| `arena-esports` | Dos cabinas RGB de equipo, pantalla HUD gigante en vivo, trofeo iluminado y graderío | `general`, `partido`, `pantalla`, `cabina`, `persona`, `cenital` |
| `alberca-olimpica` | Alberca de 6 carriles con boyas, bancos de salida y nadadores en acción | `general`, `partido`, `salida`, `carriles`, `persona`, `cenital` |
| `estadio-arena` | Estadio multiusos con reflectores y pista central (respaldo automático para cualquier otro deporte) | `general`, `partido`, `persona`, `cenital` |
| `museo` | Galería con cuadros enmarcados, pedestales con escultura/busto giratorio y luz cálida de sala | `general`, `persona`, `escultura`, `cuadros`, `pasillo`, `cenital` |
| `concierto` | Escenario de festival con ecualizador LED animado, haces de luz móviles y público saltando | `general`, `persona`, `escenario`, `publico`, `luces`, `cenital` |
| `templo` | Monumento piramidal escalonado con columnata, cielo abierto y braseros encendidos | `general`, `persona`, `altar`, `columnas`, `cenital` |

Los tres escenarios culturales (`museo`, `concierto`, `templo`) y los siete deportivos se eligen solos con `ambiente: 'auto'` según la voz. Además, los interiores 3D usan paredes y pisos PBR con textura y grano realistas.

### El mismo lugar, distinto en cada video

El mismo set ya no se ve igual en todos los videos. Según el video cambian
la paleta (pared, madera, telas), el muro del fondo (librero, credenza, cuadros, trofeos, pizarrón, muro verde,
ladrillo, mapa, archiveros, diplomas, neón) y detalles como el tapete, las plantas o lo que se ve por la ventana. Los
paisajes cambian de tono (otoño, seco, bruma, nieve…), de forma del terreno (la montaña tiene cinco: picos, lomas,
cordillera, pico solitario y dos picos con lago) y de cuánta vegetación tienen. Si el mismo set aparece en dos sitios
distintos del video, cada uno sale en otra versión; si solo cambia la hora o el clima, es el mismo sitio y la conserva.
Para fijar una: `ambiente: {nombre: 'montana', opciones: {version: 3}}` (`variante` también sirve).

### Paisajes generados

El terreno sale de una función, con agua que ondea, vegetación y cámara de dron que se mueve:

| Ambiente | Qué trae |
|---|---|
| `isla` | Isla con playa, palmeras, árboles, mar y un barco |
| `montana` | Montaña nevada en la cima, cerros, pinos y pradera (5 formas de terreno) |
| `playa` | Arena que baja al mar, palmeras, olas y velero |
| `desierto` | Dunas, cactus y un sol grande |
| `bosque` | Lomas cubiertas de árboles |
| `nevado` | Todo blanco, pinos con nieve y nevando |
| `oceano` | Mar abierto con islotes y un barco |
| `ciudad` | Cuadras de edificios de día |
| `canon` | Meseta roja cortada por un cañón con estratos y un río al fondo |
| `volcan` | Volcán con lava que brilla en el cráter y humo |
| `rio` | Pradera con un río que serpentea y árboles en las orillas |
| `pradera` | Lomas suaves llenas de flores |
| `selva` | Selva tupida con palmeras y cerros |
| `cascada` | Río que cae por un acantilado a una poza |

Sus planos se mueven: `general`, `dron` (cruza de lado a lado), `acercar` (se acerca a lo importante), `persona`,
`espalda`, `cielo` y `rodear`.

## Canchas, escenarios y negocios {#lugares-nuevos}

Todos funcionan como cualquier [ambiente](/guia/ambientes): de día o de noche, con clima, con `persona` y con
`ambiente: 'auto'`, que los elige solos cuando el guion los menciona.

| Ambiente | Planos | El guion lo elige si dice… |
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

Las canchas traen gradas con público, jugadores con su uniforme, árbitro, torres de luz, marcador y su balón.

### Gente de fondo

Ningún lugar se ve solo a menos que el video lo pida: la calle tiene gente caminando, el salón alumnos, la tienda
clientes y las canchas jugadores y gradas llenas. `publico` lo cambia:

```js
ambiente: {nombre: 'salon', publico: 'lleno'}     // 'vacio' | 'poco' | 'normal' (por defecto) | 'lleno'
```

Con `ambiente: 'auto'` se detecta del guion: "el estadio estaba vacío" o "no había nadie" lo vacían; "lleno",
"repleto" o "miles de personas" lo llenan. El auditorio y la conferencia traen una
pantalla con una gráfica que sube. La sala de juntas trae a cuatro compañeros sentados (cámbialos con `gente`), y en
el vlog la persona te habla de frente.

Para videos 2D hay fondos ilustrados de los mismos lugares: `fondo: {tipo: 'escenario', nombre: 'estadio'}`, y también
`cancha-basquet`, `teatro`, `auditorio`, `sala-juntas`, `ciudad-noche`, `campo`, `calle`, `oficina` y `mar`.

## Plano técnico (`plano`)

El look de plano de ingeniería o programa de CAD: fondo azul marino con cuadrícula, un rascacielos de alambre azul
claro con caras translúcidas que **se arma piso por piso**, una grúa torre que sube con él, anotaciones en cajas
naranjas con flecha y una barra de CAD abajo ("Comando: _LINE_", que va cambiando a EXTRUDE, ARRAY, COPY…).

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

| Opción | Qué hace |
|---|---|
| `armado: {pisos, cada, en}` | Cuántos pisos (20 por defecto, hasta 60), segundos entre piso y piso y cuándo empieza (palabra o segundos). Sin `cada`, el edificio termina hacia el 80 % del video, antes del cierre |
| `comando: 'LINE'` | Deja fijo el comando de la barra de CAD; sin él, va cambiando |
| `etiquetas` | En este ambiente salen como cajas naranjas de CAD. Anclas: `cimientos`, `base`, `podio`, `piso`, `cima`, `aguja`, `grua` |

Planos: `general`, `base`, `contrapicado`, `cima`, `grua`, `rodear`, `cenital`.

No confundir con `modo: 'plano'` (un filtro azul que se pone sobre cualquier escena): el ambiente `plano` es un set
propio, con la pieza que se arma. En tus componentes, `Alambre` (caja o cilindro de alambre que crece con `k` de 0 a 1),
`Cuadricula` y `BarraCAD` vienen en `morfeo/kit`, y `Lienzo3D post="plano"` hace que las líneas brillen.

## Linde del bosque {#linde-del-bosque-4-8}

Un lugar a ras de suelo con pinos, edificios o montes al fondo y el cielo en degradado. Es el que arma
[`morfeo clonar`](./estilos#clonar-el-estilo-de-un-video) cuando el video medido es un exterior.

```js
ambiente: {nombre: 'linde', hora: 19.4, persona: {especie: 'oso', expresion: 'furioso'},
	opciones: {fondo: 'pinos', cielo: ['#4A3C7A', '#E59A86'], suelo: '#5E7A2C', siluetas: '#1E3A2A'}}
```

- `fondo`: `'pinos'`, `'edificios'`, `'montes'` o `'nada'`.
- `cielo`: `[arriba, horizonte]`.
- Tomas: `frente`, `cerca`, `lado`, `general` y `suelo`.
- Un animal con `expresion: 'furioso'` ruge: enseña los colmillos, pega las orejas y embiste con la cabeza.

## Rancho y su cocina {#rancho-y-su-cocina-4-8}

Para historias de pueblo: `rancho` (casa de adobe con la ventana encendida, corral, farol que tiembla, pirul, nopales y
magueyes) y `cocina-rancho` (mesa de madera con tortillas y frijoles, quinqué, fogón, ventana a la noche). En la
cocina la gente se sienta en `izq`, `der`, `cabecera`, `otra-cabecera` y `frente`.

```js
{say: '¿Y esa chiva?', ambiente: {nombre: 'rancho', hora: 'noche', figuras: [{animal: 'cabra', color: '#1E1B1A', ojos: '#FFD23F', ancla: 'corral-frente'}]}, plano: 'corral'}
{say: 'Esa chiva no tiene sombra.', quien: 'abuela', plano: 'quien', ambiente: {nombre: 'cocina-rancho', hora: 'noche', gente: [
	{asiento: 'izq', quien: 'abuelo', personaje: 'abuelo'}, {asiento: 'der', quien: 'abuela', personaje: 'abuela'}, {asiento: 'frente', quien: 'tomas', personaje: 'niño'},
]}}
```

Tomas del rancho: `general`, `corral`, `casa`, `puerta`, `ventana`, `pirul`, `cielo`. De la cocina: `general`, `mesa`,
`quinque`, `ventana`, `fogon`, `puerta`. Con `ambiente: 'auto'`, «rancho», «corral», «chiva» o «hacienda» llevan al
rancho, y «tortillas» o «la cocina de mi abuela» a su cocina.

## Estadio por capas {#estadio-por-capas-4-8}

`estadio-capas` es la maqueta de un estadio en corte que se arma mientras explicas: sillas sueltas alrededor de la
cancha, luego gradas escalonadas (cada fila más alta: la isóptica), el marco de concreto con su varilla en el corte,
el techo en voladizo, el drenaje bajo el pasto y los vomitorios.

```js
ambiente: {nombre: 'estadio-capas', opciones: {capas: {gradas: 2, vigas: 5, techo: 6, drenaje: 7, vomitorios: 8}, brincan: [4]}}
```

- `capas`: en qué escena entra cada capa (crece en un segundo). Sin decir: 2, 3, 4, 5 y 6.
- `brincan`: escenas en que la afición brinca (el gol). `gente: false` la quita.
- Tomas: `general`, `corte`, `gradas`, `tribuna`, `techo`, `drenaje`, `vomitorio`, `aereo` y `centro`.
- Anclas para etiquetas: `isoptica`, `varilla`, `vigas`, `techo`, `drenaje`, `vomitorio`, `gradas`, `sillas`.

Las `etiquetas` de cada escena salen solo en su escena, aunque varias escenas compartan el lugar.

## Niveles de plataformas {#niveles-de-plataformas-6-2}

`mundo-plataformas` es un nivel de videojuego que la persona recorre saltando, y `piezas` pone cofres, trampas o banderas en
cualquier otro lugar 3D. Ver [Niveles, poderes y transformaciones](./niveles-y-poderes).

## Que el lugar siga a la historia: `ambiente: 'auto'`

Con `ambiente: 'auto'` cada escena va al lugar del que habla: "llegaron a una **isla**" → isla, "subieron la
**montaña**" → montaña, "en la **escuela**" → salón, "hicieron **fila** en la **tienda**" → tienda, "en el
**laboratorio**" → laboratorio, "juegas con tu **consola**" → cuarto gamer. Si una escena no nombra ningún lugar, se
queda donde iba. `ambiente: {nombre: 'auto', persona: 'ana'}` lleva la misma persona a todos lados.

## Clima, estaciones y desastres

<div class="galeria-docs">
<figure><img src="/img/inundacion.jpg" alt="tormenta e inundación" loading="lazy"><figcaption>tormenta e inundación</figcaption></figure>
<figure><img src="/img/montana.jpg" alt="nieve" loading="lazy"><figcaption>nieve</figcaption></figure>
<figure><img src="/img/otono.jpg" alt="otoño" loading="lazy"><figcaption>otoño</figcaption></figure>
</div>

```js
ambiente: {nombre: 'barrio', estacion: 'otono', clima: 'lluvia'}
{say: 'Y entonces se inundó todo.', ambiente: {nombre: 'barrio', clima: 'tormenta', desastre: 'inundacion', desastreEn: 'inundó'}}
```

- `estacion`: `primavera` (árboles con flores y pétalos), `verano`, `otono` (hojas naranjas que caen; sin tilde),
  `invierno` (nieve en el piso y cayendo).
- `clima`: `lluvia`, `nieve`, `tormenta` (con relámpagos), `niebla`, `viento` (hojas volando). El cielo se nubla.
- `desastre`: `inundacion` (el agua sube y flotan cosas), `incendio` (fuego y humo), `sismo` (todo tiembla),
  `tornado`, `volcan` (erupción a lo lejos), `meteorito` (cae y destella), `calor`. `desastreEn` (palabra o
  segundos) dice cuándo empieza; sube en unos 3 segundos.
- `hora` en los de día: `'amanecer'`, `'atardecer'`, `'noche'` o un número de 0 a 24.
- Cada uno suena: lluvia, truenos, viento, fuego que truena, agua corriendo o el retumbo del sismo.

## Así se ven los paisajes {#paisajes}

<figure><img src="/img/paisajes-3.jpg" alt="Los 14 paisajes" loading="lazy" style="width:60%;border-radius:12px"><figcaption>Los 14 paisajes: los de antes con más detalle y los nuevos cañón, volcán, río, pradera, selva y cascada</figcaption></figure>

Terreno con relieve fractal y crestas, roca en las pendientes, nieve con borde irregular, cielo en degradado con sol,
agua turquesa en la orilla y azul en lo hondo, y rocas, arbustos, pasto y flores que cambian de lugar en cada video.
Nuevos: `canon`, `volcan`, `rio`, `pradera`, `selva` y `cascada` (también los elige `ambiente: 'auto'`).

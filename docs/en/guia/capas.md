---
description: 'All Morfeo layers: text, figures, data cards, phone, call, vote, globe, timeline and more.'
---

# Layers

<Pide guia="capas" />

A layer is anything that appears on screen. They all share position and
[animations](./animacion). Each type adds its own fields.

```js
{tipo: 'imagen', src: 'oso.png', ancho: 600, x: 540, y: 1000, en: 'oso', entrada: 'rebote', flotar: true}
```

## Position {#posicion}

The canvas measures **1080 × 1920**. `x` and `y` are the center of the layer (by default, the center of the screen). Inside a
`grupo` or a `telefono`, coordinates are relative to its center. `ancla: 'izquierda'` or `'derecha'` aligns by an edge.

::: tip Safe zones
The apps cover the top (~200 px), the bottom (~370 px) and the right column (~160 px). Only leave there what can be covered.
:::

## A complete drawn scene: `escena2d` {#escena2d}

A single layer fills the screen with a 2D scene: the place with its furniture, who appears, what they do and on which word. No
coding needed.

```js
{say: 'De pronto la consola se prendió sola.', capas: [{
  tipo: 'escena2d', lugar: 'sala', noche: true, cosas: ['lampara', 'tele'],
  personajes: [
    {quien: 'consola', antes: 'duerme', gesto: 'susto', hace: 'salta', en: 'prendió'},
    {quien: 'nina', gesto: 'risa'},
  ],
  globo: {de: 2, texto: '¿Qué?', en: 'sola'},
}]}
```

<figure><img src="/img/escena2d.jpg" alt="Four shots from a video made with the escena2d layer" loading="lazy" style="border-radius:12px"><figcaption>Shots from the video that <code>morfeo nuevo-video my-video --look 2d</code> creates</figcaption></figure>

| Field | Options |
|---|---|
| `lugar` (place) | `sala`, `cuarto`, `cocina`, `escuela`, `oficina`, `tienda`, `campo`, `parque`, `calle`, `playa`, `espacio`, `escenario`, `rayos` |
| `personajes` (characters) | From 1 to 4. `quien` (who): `nino`, `nina`, `mama`, `papa`, `abuela`, `abuelo`, `caja`, `consola`, `control`, `tele`, `celular`, `computadora`, `foco`, `libro`, `moneda`, `pelota`, `planeta`, `corazon`, `estrella`, `taza`, `casa`, `coche`, `fantasma`, `robot` |
| `hace` (what they do) | `salta`, `camina`, `corre`, `baila`, `tiembla`, `celebra`, `senala`, `cae`, `crece`, `entra`, `huye`, `quieto` |
| `gesto`, `antes` (face) | `feliz`, `risa`, `susto`, `pena`, `enojo`, `duerme`. `antes` is the face they have until their word arrives |
| `en` | The spoken word (or the second) when they act |
| `cosas` (things) | Furniture and details: `lampara`, `sillon`, `mesa`, `planta`, `librero`, `cama`, `refri`, `ventana`, `reloj`, `pizarron`… |
| `cartel`, `globo` | A big sign, or what a character says (`de: 2` = the second one) |
| `noche`, `muro`, `patron`, `rayos`, `efecto`, `camara` | Night, wall color and pattern, background rays, `impacto` or `confeti`, and how the camera moves |

The full list: `npx morfeo capacidades escena2d`.

## Image and video {#imagen-y-video}

| Type | Fields |
|---|---|
| `imagen` | `src` (a file in `assets/`) or `generar` (a description for the AI), `ancho`, `alto`, `redondo`, `radio`, `voltear`, `sombra` |
| `video` | `src`, `ancho`, `alto`, `radio`, `desde` (the second of the clip it starts at), `velocidad`, `recortar` (fills the box; `false` = complete), `sombra`, `borde`. It has no sound and starts with its scene: good for collages |

To turn one image into another, with a fade, a sweep or an opening circle (for example, to switch to an X-ray):

```js
{tipo: 'imagen', src: 'mano.png', ancho: 700, cambiarA: {src: 'mano-rayosx.png', en: 'tendón', efecto: 'circulo'}}
```

## Text {#texto}

```js
{tipo: 'texto', texto: 'CREA UNA *CARPETA*', tam: 110, x: 80, ancla: 'izquierda', alinear: 'left'}
```

| Field | What for |
|---|---|
| `texto` | Accepts line breaks (`\n`). `*word*` paints it in the accent color |
| `tam`, `color`, `acento`, `peso` | Size, colors and weight |
| `fuente` | `'titulo'`, `'texto'`, `'mono'` or the name of a font of yours |
| `mayusculas` | By default, depends on the style |
| `contorno`, `colorContorno` | Letter outline |
| `fondo`, `borde`, `relleno`, `radio` | For making pills and buttons |
| `maxAncho`, `ancho`, `alinear`, `interlineado` | Text measurements and alignment |
| `escribir` | Appears letter by letter (`true`, or letters per second) |
| `subrayado` | Underlines what is highlighted |

## Numbers and data {#numeros-y-datos}

| Type | Fields |
|---|---|
| `contador` | `de`, `a`, `prefijo`, `sufijo`, `decimales`, `duracion`, `curva` (`suave`, `lineal`, `exponencial`), `formato` (`grande`, `lcd`, `chip`), `tam`, `color` |
| `chip` | `texto`, `unidad` (smaller), `tam`, `color`, `fondo`, `borde`: labels such as “230 dB” or “×5” |
| `barra` | `titulo`, `valor` (0–100, or up to `max`), `unidad`, `color`, `ancho`: a progress bar that fills up |
| `medidor` | `valor`, `min`, `max`, `unidad`, `tam`, `zonas`: a speedometer with a needle |
| `votacion` | `cabecera`, `titulo`, `opciones: [{texto, valor, sub}]`: results as percentages |
| `grafica` | `forma` (`barras`, `columnas`, `linea`, `area`, `dona`), `datos: [{etiqueta, valor}]`, `titulo`, `prefijo`, `unidad`, `resaltar`: a chart that grows on entry |
| `kpi` | `etiqueta`, `valor`, `prefijo`, `sufijo`, `cambio` (% with ▲/▼), `periodo`: an indicator with a figure that counts up |
| `proceso` | `pasos` (text or `{titulo, texto, en}`), `direccion` (`vertical`/`horizontal`): numbered steps that enter in turn |
| `pictograma`, `icono-linea`, `leyenda` | Pictogram people, 36 outline icons and spaced text: see [Business, sports and life stories](/en/guia/temas-serios) |
| `numero` | `texto`: a step number in a square |
| `etiqueta` | `texto`: small text in a mono font (“// paso 1”) |

## Interface {#interfaz}

| Type | Fields |
|---|---|
| `tarjeta` | `cabecera`, `titulo`, `texto`, `items: [{texto, check, en}]`, `ancho`: rows that get ticked on their word |
| `telefono` | `src` (image or video on the screen), `capas` (inside the screen), `ancho`, `pantalla` (color) |
| `estado` | `dia`, `hora`, `bateria`, `aviso`, `contador`: a phone status bar |
| `noticia` | `etiqueta`, `titular`, `cintillo` (running text), `vivo` |
| `chat` | `mensajes: [{usuario, texto}]`, `cada` (seconds between messages), `maximo` |
| `onda` | `barras`, `ancho`, `alto`, `color`, `siempre`: an audio wave that moves with the voice |
| `globo` | `texto`, `cola` (`abajo`, `arriba`, `izq`, `der`, `ninguna`), `fondo`, `color` |
| `seguir` | `usuario`, `texto`, `pulsar` (seconds): a card with a button that changes to “Siguiendo” (following) |
| `ventana` | `diametro`, `src` or `capas`, `borde` (`metal`, `ninguno` or a color), `remaches`, `zoom` (`[start, end]`), `fondo`: a porthole or circular magnifier |
| `marca` | `tam`: your avatar |
| `app` | `pantalla` (`menu`, `pago`, `chat`, `notificacion`, `panel`, `qr`, `lista`), `titulo`, `items`, `toque: {en, item}` (a finger taps that option on that word): a real app on the phone |
| `puntos` | `etiqueta`, `inicial`, `cambios: [{en, valor}]`: an «AURA +500» style counter that goes up or down on each word |
| `numero3d` | `valor`, `estilo` (`oro`, `plata`, `neon`, `fuego`), `pie`: a giant embossed figure that slams in |
| `casillas` | `total`, `llenas`, `columnas`: a grid that lights up square by square (“won 73 of 82”) |

### Circular window {#ventana-circular}

To show the inside of something (a submarine, a cell, an engine) with a metal rim and rivets:

```js
{tipo: 'ventana', diametro: 640, src: 'interior-submarino.png', zoom: [1, 1.2], en: 'dentro'}
```

## Data cards {#tarjetas-de-datos}

| Type | Fields |
|---|---|
| `reloj` | `de`, `a`, `max` (24 by default), `segmentos: [[from, to, color]]`, `etiqueta`: a dial that fills up |
| `cronometro` | `de`, `a`, `max`, `color`: it counts and its ring advances |
| `termometro` | `valor`, `max`, `color` |
| `recipientes` | `n`, `forma` (`garrafon`, `vaso`), `total` (“50 L”): they fill up one by one |
| `ficha` | `titulo`, `foto`, `campos: [[name, value]]`: an ID card |
| `checklist` | `items: [{texto, en, pendiente}]`, `titulo`: ticked on each word |
| `mapa` | `ruta: [[x, y]]`, `distancia` (“8 CUADRAS”), `inclinar`: a map with a route that draws itself |

## Stories, series and documentary {#historias-series-y-documental}

See [Stories, series and formulas](./historias) with examples.

| Type | Fields |
|---|---|
| `bloqueo` | `hora`, `fecha`, `anio` (or `[2026, 2031]` with `anioEn` to make it jump), `notificaciones: [{app, titulo, texto, en}]` |
| `llamada` | `estado` (`entrante`, `curso`, `terminada`), `nombre`, `numero`, `desde`, `duracion` |
| `recuento` | `cabecera`, `titulo`, `opciones: [{texto, valor, sub}]`: what people voted in the previous chapter |
| `capitulo` | `serie`, `capitulo`, `pregunta`, `opciones: [{texto, sub}]`, `siguiente`, `horario`: end of chapter |
| `vigilancia` | `hora`, `fecha`, `etiqueta`, `zoom`, `mira`: a camera view over everything |
| `cintillo` | `nombre`, `cargo`, `color`: a person's name, at the bottom left |
| `fecha` | `anio`, `de`, `pie`, `color`: a year card that counts. `estilo: 'placa'` turns it into a golden documentary plaque (`texto: '13 DE AGOSTO / DE 1971'`, lines split with ` / `) |
| `calendario` | `titulo`, `de`, `a`: a page that flips |
| `linea` | `hitos: [{anio, texto, en}]`, `color`: a timeline that advances on each word |
| `tierra` | `lat`, `lon`, `etiqueta`, `acercar` (flies to the place, e.g. `3`): a globe that spins and drops a pin |
| `dividida` | `izq` / `der` (or `arriba` / `abajo` with `vertical`): `{etiqueta, color, fondo, capas}` |
| `marcador` | `filas: [{texto, valor, color, pasos: [{en, valor}]}]`: a scoreboard that keeps adding up (the running joke). `en` accepts `{escena: 3}`. Put it in `hud`, away from the subtitles |
| `caricatura` | A big-headed 2D character: `expresion` (`neutral`, `feliz`, `triste`, `sorpresa`, `enojado`, `miedo`, `aburrido`, `sospecha`), `pose` (`parado`, `senalar`, `brazosArriba`, `radio`, `manosAtras`), `gorra`, `sombrero`, `lentes`, `bigote`, `ropa`, `piel`, `estados: [{en, expresion, pose}]`, `habla: true` (moves the mouth with the voice). `(x, y)` = their feet |
| `fila` | People holding hands: `n`, and with `de` + `crece: 'palabra'` it adds one every `cada` seconds up to `n`; `numeros: true` numbers them. For collective challenges |
| `hora` | `etiqueta` (`'NOCHE 1 · PARTE 2'`), `hora`, `de` (`'de la mañana'`), `lugar`: a clock with a place, for series. Change the time with `cambios: [{en, hora}]` |

For dialogue, `habla` on the scene puts the speaker's name above the subtitle: `habla: 'Mamá'` or
`habla: {nombre: 'Tavo', nota: 'por radio', color: '#FFD23F'}`.

## Shapes and icons {#formas-e-iconos}

| Type | Fields |
|---|---|
| `forma` | `forma` (`rect`, `circulo`, `linea`, `flecha`), `ancho`, `alto`, `color`, `borde`, `grosor`, `punteado`, `radio`, `brillo` |
| `emoji` | `texto`, `tam` |
| `icono` | `nombre` (pixel icons: `question`, `warning`, `star`, `zap`, `eye`, `trophy`, `skull`, `coin`…), `tam`, `color` |
| `particulas` | `particulas` (`burbujas`, `polvo`, `estrellas`, `nieve`, `confeti`), `cantidad`, `color` |

## Groups {#grupos}

Several layers that move together, or one layer repeated in a formation:

```js
{tipo: 'grupo', x: 540, y: 1000, repetir: 8, disposicion: 'circulo', radio: 300, orientar: 90, retraso: 0.08, girar: 6,
	capa: {tipo: 'imagen', src: 'ballena.png', ancho: 180}}
```

| Field | What for |
|---|---|
| `capas` | The group's layers, with relative coordinates |
| `repetir` + `capa` | Copies `capa` `repetir` times |
| `disposicion` | `circulo` (with `radio` and `orientar`), `fila`, `columna`, `cuadricula` (with `columnas`), `pila` or `aleatorio` (with `area` and `girarAzar`) |
| `espacio` | Spacing between copies |
| `retraso` | Seconds between the appearance of each copy |

## Sets and resources {#escenarios-y-recursos}

| Type | Fields |
|---|---|
| `recurso` | `buscar` (a word in Spanish), `estilo` (`3d`, `realista`, `2d`), `variante`, `indice`: an object from the library. See [2D and 3D objects](./recursos) |
| `escenario` | `nombre` (`bosque`, `cuarto`, `departamento`, `tunel`, `pasillo`), `parte: 'frente'` for the foreground |

## Several copies {#varias-copias}

<div class="galeria-docs">
<figure><img src="/img/fantasmas.jpg" alt="<code>cantidad: 4</code>: colored ghosts" loading="lazy"><figcaption><code>cantidad: 4</code>: colored ghosts</figcaption></figure>
</div>

`cantidad: n` on a `recurso`, `modelo`, `emoji`, `icono` or `imagen` layer repeats it in an arrangement; each copy enters
slightly after the previous one and comes out different when the piece allows it (colored ghosts, tetrominoes of another
shape, flags of other countries):

```js
{tipo: 'recurso', buscar: 'fantasma de pacman', cantidad: 4, ancho: 300}
{tipo: 'recurso', buscar: 'tetris', cantidad: 6, acomodo: 'regados'}
```

`acomodo`: `'fila'`, `'cuadricula'`, `'pila'`, `'circulo'` or `'regados'` (by default: a row up to 5, a grid up to
9 and scattered beyond that). In 3D up to 6 copies (each one is a WebGL context); in 2D up to 40.

## Games, documents and flags {#juegos-documentos-y-banderas}

Show what is being told: if the script talks about a game, the game; if it talks about a treaty or a receipt, the sheet.

<div class="galeria-docs">
<figure><img src="/img/juego.jpg" alt="<code>juego</code>: tetris on the arcade machine" loading="lazy"><figcaption><code>juego</code>: tetris on the arcade machine</figcaption></figure>
<figure><img src="/img/documento.jpg" alt="<code>documento</code> with signature and stamp" loading="lazy"><figcaption><code>documento</code> with signature and stamp</figcaption></figure>
<figure><img src="/img/banderas.jpg" alt="<code>bandera</code>: mx and jp" loading="lazy"><figcaption><code>bandera</code>: mx and jp</figcaption></figure>
</div>

| Type | Fields |
|---|---|
| `juego` | `juego`: `tetris`, `comecocos`, `invasores`, `pong`, `snake`, `plataformas`, `carreras`, `rompebloques`. `marco`: `maquinita` (with its sign), `tele`, `portatil` or `ninguno`. The game plays itself: falling pieces, chasing ghosts, a rising score |
| `documento` | `titulo`, `sub`, `fecha`, `lineas` (written one by one; `['Salario', '$3,000']` in two columns; `'~Impuesto'` appears crossed out in red), `firma` (draws itself), `sello` (drops at the end). `estilo`: `hoja`, `recibo`, `carta` or `oficio` |
| `bandera` | `pais`: `mx`, `us`, `es`, `jp`, `fr`, `it`, `de`, `ru`, `ua`, `co`, `ve`, `ec`, `ar`, `br`, `cl`, `pe`, `cu`, `pr`, `gt`, `ca`, `cn`, `kr`, `gb`, `in`, `pt`, `eu`, `onu`. It waves; `asta: false`, `nombre: false` or a name of your own |

```js
{tipo: 'documento', titulo: 'Tratado de París', sub: '10 de diciembre de 1898', lineas: ['Artículo 1…', ['Pago', '$20,000,000']], firma: 'Los representantes', sello: 'Firmado'}
```

## Script devices {#recursos-de-guion}

The pieces that retain the most in videos that work: tests, comparisons, pauses and endings that ask people to share.

<div class="galeria-docs">
<figure><img src="/img/capa-opciones.jpg" alt="Options layer" loading="lazy"><figcaption><code>opciones</code></figcaption></figure>
<figure><img src="/img/capa-balanza.jpg" alt="Scale layer" loading="lazy"><figcaption><code>balanza</code></figcaption></figure>
<figure><img src="/img/capa-pausa.jpg" alt="Pause layer" loading="lazy"><figcaption><code>pausa</code></figcaption></figure>
<figure><img src="/img/capa-comparte.jpg" alt="Share layer" loading="lazy"><figcaption><code>comparte</code></figcaption></figure>
</div>

| Layer | What it does | Options |
|---|---|---|
| `opciones` | A color-coded A/B/C test; the chosen one lights up on its word | `opciones` (texts or `{texto, valor}`), `titulo`, `elegida: 'B'`, `revelar: 'palabra'`, `unidad` |
| `balanza` | Two sides with falling weights; it tips toward the heavier one | `izquierda` / `derecha`: `{texto, pesas, valor, unidad, color}`, `cada` |
| `panel-led` | A dot-light sign (license plate, notice, number); it scrolls if it doesn't fit | `texto`, `color`, `parpadea`, `ancho`, `alto` |
| `pausa` | Everything freezes in gray with the pause button (“Let me explain”) | `texto`, `en` |
| `rebobinar` | ◀◀ back to the past with tape lines and the year | `texto`, `etiqueta`, `dura` |
| `pie` | The cited source or law, fixed at the bottom | `texto` |
| `comparte` | A phone with contacts: the hand taps one and “Enviado” (sent) appears | `contactos`, `elegido`, `texto`, `toca` |
| `parte2` | A teaser of the next part | `numero`, `titulo`, `texto` |

```js
{say: 'Se apaga el motor. ¿Cuál eliges? La B.', capas: [{tipo: 'opciones', y: 1050, titulo: '¿Qué haces?', opciones: [{texto: 'Saltar', valor: 20}, {texto: 'Planear', valor: 85}, {texto: 'Rezar', valor: 5}], elegida: 'B', revelar: 'B'}]}
{say: 'Pausa. Déjame explicarte.', capas: [{tipo: 'pausa', en: 'Pausa', texto: 'Déjame explicarte'}]}
```

## More {#mas}

- `plataformas`, `poder`, `transformacion` and `monstruo2d`: see [Levels, powers and transformations](./niveles-y-poderes).
- `personaje`: see [Series and characters](./series#personajes).
- `modelo` and `escena3d`: see [3D](./3d).
- `componente`: see [Custom components](./componentes).

## Sound {#sonido}

Each layer makes a sound on entry according to how it enters or what it is: a stamp thuds, a fact ticks, a coin sounds like a coin.
Each `enfasis` also has a sound, and so does the ending. `sonido` changes it and `false` turns it off.

The effects are recordings by [Kenney](https://kenney.nl) under the CC0 license (free, also for commercial use, no
credit needed). They download automatically the first time, about 570 KB. Without internet, Morfeo uses its synthesized sounds and the
video comes out all the same.

| For | Sounds |
|---|---|
| Interface | `clic`, `correcto`, `error`, `pregunta`, `abrir`, `cerrar`, `sube`, `baja`, `interruptor`, `raspon`, `campanita`, `cristal` |
| Hits | `golpe`, `puno`, `metal`, `vidrio`, `madera`, `suave`, `campana`, `plato`, `paso` |
| Video games | `laser`, `zap`, `poder`, `subida`, `arcade`, `bip`, `perder` |
| Objects | `moneda`, `monedas`, `fichas`, `carta`, `dado`, `pagina`, `rechinido`, `puerta` |
| Short jingles | `victoria`, `nivel`, `revelacion`, `chiste` |
| The originals | `pop`, `tick`, `ding`, `glitch`, `whoosh`, `teclas`, `radio`, `obturador`, `notificacion`, `latido`, `alarma`, `reloj`, `caja` |

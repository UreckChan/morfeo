---
description: 'Dirige un lugar 3D en Morfeo: el objeto de la escena y lo que hace, filas de gente, hora y clima, actores que se mueven, persecuciones, cámara, persona y primera persona.'
---

# Dirigir un lugar

<Pide guia="dirigir-lugares" />

Los [lugares](./ambientes) te dan el set. Esta página es sobre lo que pasa ahí: qué objeto sale y qué hace, quién está,
qué hora es, qué se mueve y hacia dónde mira la cámara.

## El objeto del que se habla, dentro de la escena

Si la escena habla de un objeto, ponlo con `objeto` y no como capa encimada: queda **dentro del set** (sobre el
escritorio, el mostrador, la mesa del laboratorio, el pedestal), con su sombra, meciéndose despacio, y la cámara va a
verlo de cerca (plano `objeto`):

```js
{say: 'Esta es la consola que lo cambió todo.', objeto: 'consola'}
{say: 'Y en la cueva, una espada.', ambiente: 'cueva', objeto: {buscar: 'espada', escala: 1.2}}
```

Con `ambiente: 'auto'`, si una escena nombra un objeto que Morfeo tiene hecho (consola, control, cartucho, matraz…) y
no trae capas, el objeto aparece solo. `girar: true` lo hace dar vueltas; `girar: false` lo deja quieto.

### Lo que hace el objeto {#lo-que-hace-el-objeto-4-7}

<figure><img src="/img/acciones-objeto.jpg" alt="El control sale volando girando cuando la voz dice avientas" loading="lazy" style="width:100%;border-radius:12px"><figcaption>«Lo avientas al aire»: el control sube girando y cae justo en la palabra</figcaption></figure>

El objeto no solo se mece: hace lo que dice la voz, justo en esa palabra, y suena.

| Dices | Acción | Qué hace |
|---|---|---|
| avientas, lanzas, arrojas | `lanzar` | sube girando, cae y rebota |
| cae, se te cae, sueltas | `caer` | entra cayendo desde arriba y rebota |
| rebota | `rebotar` | rebotes que se apagan |
| gira, rota | `girar` | una vuelta completa |
| voltea | `voltear` | se da la vuelta en el aire |
| desliza, resbala | `deslizar` | entra deslizándose de lado |
| empuja | `empujar` | se recorre un poco |
| aprietas, presionas, pulsas | `presionar` | dos apretones, como un botón |
| vibra, tiembla, sacude | `vibrar` | vibra un segundo |
| enciende, prende, ilumina | `encender` | se prende una luz cálida sobre él |
| salta, brinca | `saltar` | salta con aplastado al caer |
| se derrite | `derretir` | se deshace en un charco |
| se hunde | `hundir` | baja hasta quedar bajo el líquido |
| se llena de agua, lava, aceite, arena… | `llenar` | el nivel sube con ese líquido |
| se parte en dos, lo corta a la mitad | `partir` | se abre en dos mitades |
| se agranda · se encoge | `crecer` · `encoger` | cambia de tamaño |
| desaparece, se esfuma | `desaparecer` | se va del lugar |

También se daña solo: «explota», «se rompe», «se quema», «choca», «lo aplasta» o «se derrumba» le pasan al objeto en esa
palabra, con sus pedazos, humo y sonido. Lo figurado («explotó en ventas», «rompió el récord») y lo negado («casi se
quema») no cuentan. `romper: false` lo apaga; los daños a mano están en [Objetos gastados o rotos](./recursos#objetos-nuevos-usados-o-rotos).

```js
{say: 'Lo avientas al aire y siempre cae de pie.', objeto: 'control'}               // sale solo: lanzar en «avientas»
{say: 'Mira esto.', objeto: {buscar: 'control', accion: {tipo: 'vibrar', en: 1.2}}} // a mano
{say: 'Si lo avientas…', objeto: {buscar: 'control', accion: false}}                 // apagada
```

Con `etiqueta: '280 g'` el objeto lleva además una etiqueta negra pegada.

**`estudio`**: un set para cuando el objeto es el protagonista. Tiene un pedestal que gira, un fondo curvo y luces de
exhibición. Sus planos son `frente`, `detalle`, `arriba`, `rodear` y `contra`.

### Apariencia realista {#apariencia-realista-4-4}

<figure><img src="/img/realista.jpg" alt="Objetos fotorrealistas sobre una mesa de madera, con el fondo desenfocado" loading="lazy"><figcaption>La apariencia realista: modelos de Poly Haven, mesa de madera y fondo con bokeh</figcaption></figure>

Cuando el objeto es el protagonista, Morfeo lo muestra **fotorrealista**: sobre una mesa de verdad (madera, mármol,
concreto, tela o tierra), con la luz de una foto de 360° de un lugar real. Esa misma foto queda de fondo, desenfocada
como en una toma de producto, y cada escena usa otra toma: macro a ras de la mesa, detalle, desde arriba o a contraluz.
La luz, las texturas y los modelos son de [Poly Haven](https://polyhaven.com) (CC0). Se bajan la primera vez y se
guardan para los siguientes videos.

```js
apariencia: 'auto',        // por defecto: realista en las escenas que iban al estudio, estilizada en lo demás
apariencia: 'realista',    // toda escena con objeto va a la mesa
apariencia: 'estilizada',  // el estudio de siempre
fondoRealista: 'bar',      // bar, cafe, estudio, taller, hogar, atardecer, campo, dia, noche
```

Sin `fondoRealista`, el fondo sale de las palabras del guion; si ninguna coincide, se elige uno distinto para cada
video. Poly Haven tiene unos 520 modelos. Si el objeto no está entre ellos (un huevo, un Tamagotchi), **esa escena se
queda en el estudio estilizado**, porque un objeto de juguete sobre una mesa real desentona. Las demás escenas siguen
en la mesa. Con `pulido: false` todo sale como antes.

**`cueva`**: roca, estalactitas, cristales que brillan, antorchas y la entrada con luz de día al fondo.

## Filas y letreros

<div class="galeria-docs">
<figure><img src="/img/fila.jpg" alt="<code>fila: 7</code> y <code>letrero</code>" loading="lazy"><figcaption><code>fila: 7</code> y <code>letrero</code></figcaption></figure>
</div>

- `fila: 6` forma una fila de personas distintas (en la tienda frente al mostrador, en el barrio hacia la tiendita…)
  y agrega el plano `fila` para verla de lado.
- `letrero: 'VIDEOJUEGOS'` pone el nombre de la tienda o marca en su letrero (`{texto, fondo, color}` para cambiar
  colores).

**Para historias** (ver [Historias en primera persona](./primera-persona)): `combi` (pesero de noche con gente
sentada), `campamento` (fogata con amigos), `recamara` (solo en tu cama) y la `sala` con sus tres lugares en el sillón.

Para deportes y temas serios hay canchas (`cancha-futbol`, `cancha-basquet`, `cancha-voleibol`, `cancha-beisbol`,
`cancha-tenis`), `auditorio`, `teatro`, `conferencia`, `sala-juntas` y `vlog`: ver
[Negocios, deportes e historias de vida](/guia/temas-serios).

## De día o de noche, con lluvia o nieve

Todos los lugares aceptan `hora` y `clima`:

```js
ambiente: {nombre: 'calle', hora: 'dia'}                       // la calle a mediodía
{say: '…', ambiente: {nombre: 'salon', hora: 'noche', clima: 'tormenta'}}
```

- Un lugar de noche a mediodía se ilumina de día, y uno de día a las 22 h se oscurece.
- `hora`: un número de 0 a 24 o `'amanecer'`, `'mañana'`, `'dia'`, `'tarde'`, `'atardecer'`, `'noche'`.
- Adentro no cae la lluvia ni la nieve, pero los relámpagos de una tormenta alumbran el cuarto.

### La luz de cada hora {#la-luz-de-cada-hora-4-8}

Con `hora` el sol va en su lugar real y el cielo es el de esa hora: amanecer rosado, mediodía limpio, atardecer
naranja con sombras largas, noche con luna. Adentro, la luz entra por la ventana con el color de la hora y deja un
parche de sol en el piso, y la ventana muestra el cielo de afuera.

```js
ambiente: {nombre: 'parque', hora: 6.6}                         // amanecer
ambiente: {nombre: 'sala', hora: {de: 17, a: 20.5}}             // atardece mientras hablas
```

`{de, a}` hace correr la hora en todo el video; `en` y `dur` (segundos) la limitan a un tramo.

## Actores: lo que se mueve cuando lo dice la voz {#actores-lo-que-se-mueve-cuando-lo-dice-la-voz-4-8}

`actores` en una escena pone carros, personas o animales del lugar que arrancan, frenan o cruzan en su palabra:

```js
{say: 'Vas manejando y de pronto un niño cruza.', ambiente: 'calles-cenital', actores: [
	{tipo: 'carro', desde: [0.75, 10], hasta: [0.75, -6], en: 'manejando', frena: 'niño', derrapa: true, camara: 'arriba'},
	{tipo: 'persona', desde: [-2.4, -3], hasta: [0.2, -3], en: 'cruza', edad: 'nino', accion: 'correr'},
]}
```

- Puntos `[x, z]` o el nombre de un ancla del lugar; `ruta` para varios puntos.
- `en`, `frena` y `llega` son una palabra o segundos de la escena.
- Carro: `derrapa`, `faros`, `direccional: 'izq' | 'der' | 'ambas'`, `color`.
- `camara: 'arriba' | 'atras' | 'lado'` pone una toma que lo sigue.

### Persecuciones {#persecuciones}

Si la voz dice que alguien **persigue a** alguien y la escena está en `calle`, `barrio` o `parque`, los dos corren: quien
huye va adelante y la cámara los sigue de lado.

```js
{say: 'El perro persigue al ladrón.', ambiente: 'barrio'}
{say: 'Y el policía persiguió a un niño.', ambiente: 'parque', actores: false}   // apagada
```

Reconoce animales, policías, niños y personas. No se activa si la escena ya trae `plano`, `objeto` o `jugada`, ni con lo
figurado («persigue un sueño»).

## Cambiar de lugar dentro de un video

Una escena con su propio `ambiente` cambia de lugar ahí, y las siguientes se quedan en él hasta que otra diga otro.
La primera vez que se llega a un lugar la escena abre con el plano `general`, para que se vea dónde estamos; al
regresar, ya no:

```js
ambiente: {nombre: 'laboratorio', persona: true},
scenes: [
	{say: 'En el laboratorio descubrieron algo raro.'},
	{say: 'Y lo fueron a probar al parque.', ambiente: 'parque'},
	{say: 'Al otro día lo explicaron en clase.', ambiente: {nombre: 'salon', persona: 'gus'}},
],
```

Lo que diga el `ambiente` del video (persona, post…) vale para todos los lugares; cada escena puede cambiarlo.

Una escena con `ambiente: false` sale **sin** el lugar 3D: con el fondo y las capas 2D de su estilo, para una
cifra o un esquema a media historia. La siguiente vuelve al lugar donde iba.

Todo se mueve aunque la escena no haga nada: la tele parpadea y alumbra la pared, el LED cambia de color, llueve en la
ventana, flota polvo en la luz.

## Cámara

- **Ninguna toma repetida**: sin `plano`, cada escena toma un ángulo que ese lugar no ha usado en todo el
  video (aunque vuelvas a él varias escenas después, con otra hora o sin la persona). Si se acaban los planos del
  lugar, sale uno nuevo derivado (más cerca, más alto o más bajo, de lado, con otro lente). Los cortes dentro de una
  escena también van a ángulos que no se han visto. Entre escenas la cámara corta en seco (sin viajar a través de los
  muebles). `npx morfeo revisar` avisa si escribiste el mismo `plano` del mismo lugar en dos escenas.
- **Escenas con capas al centro** (contador, checklist, tarjeta…) usan planos abiertos, sin una cara que tape la capa.
- **Cortes en la palabra clave**: si una escena dura más de 3,5 s, la cámara corta en seco a otro ángulo del mismo set
  en la primera de sus `claves` (en las de más de 7 s sin claves, a la mitad). `cortes: [2.1]` los fija y
  `cortes: false` los apaga. Cada corte suena con un whoosh suave.
- **La persona, a buen tamaño**: en la toma `general` que Morfeo elige solo, la cámara avanza hasta que la persona ocupe
  cerca del 40 % del alto. Si tú escribes `plano: 'general'`, se respeta la toma abierta.
- **Lente despejado**: si algo queda pegado a la cámara (una cabeza o un mueble), la cámara avanza hasta pasarlo.
- **Golpe de énfasis**: cuando cae un rótulo `sello` o `pixel`, todo el cuadro da un pequeño zoom con sacudida.
  `golpe: false` en la escena lo quita, y `golpe: true` lo pone en cualquier rótulo.

## Textos y capas encima

- Con ambiente, los **subtítulos van más abajo** (cerca de y 1380) y arriba hay una sombra para el rótulo. Pon `fecha`,
  `cintillo` y tarjetas en la parte de arriba o en medio (y 560–640): abajo se enciman con el subtítulo.
- El rótulo `pixel` usa una letra de videojuego que no trae flechas (↑ ↓ ← →): salen como rayas. Para flechas, usa
  `rotuloEstilo: 'pastilla'` o `'contorno'`.
- En una capa `modelo` (por ejemplo `{tipo: 'modelo', forma: 'alcancia'}`), el tamaño en pantalla es `ancho` (en px);
  `tamano` es la escala del objeto (1 = normal).

## Persona

Cada escena puede decir quién sale: `persona: true`, `persona: false` (el lugar vacío) o un nombre, `persona: 'ana'`.

Con `persona: true` aparece una persona en su lugar del set (sentada frente a la tele, en el sillón o parada en la
maquinita) y **reacciona a lo que se dice**: pensativa en las preguntas, sorprendida con cifras o exclamaciones y
feliz con "felicidades". `reaccionar: false` la deja quieta.

**Con nombre:** `persona: {personaje: 'gus', nombre: 'Satoru Iwata', sub: 'presidente de Nintendo'}` le pone una
etiqueta arriba de la cabeza con su nombre y cargo.

**No siempre es la misma persona.** Hay 10 personajes con distinta piel, peinado, ropa, lentes o barba, y cada video
toma uno según su título. Para elegirlo: `persona: 'ana'`. Para ajustarlo: `persona: {personaje: 'ana', ropa: '#30A46C'}`.

| Personaje | Cómo es |
|---|---|
| `beto` | Pelo corto, sudadera azul |
| `ana` | Pelo largo, playera roja |
| `caro` | Pelirroja de cola de caballo, con lentes |
| `dani` | Pelo chino, playera amarilla |
| `eli` | Rubia de chongo, playera morada |
| `fer` | Gorra roja y barba, sudadera negra |
| `gus` | Señor calvo con barba gris y lentes |
| `lu` | Pelo largo, piel morena, playera naranja |
| `memo` | Gorra azul, playera turquesa |
| `sofi` | Cola de caballo, playera rosa |

También se ajusta pieza por pieza: `peinado` (`corto`, `largo`, `cola`, `chongo`, `chino`, `calvo`, `gorra`), `lentes`,
`barba`, `bata` (en el laboratorio va puesta), `piel`, `pelo`, `ropa` y `pantalon`. En un componente propio,
`Persona3D` de `morfeo/kit` acepta lo mismo.

## Primera persona (POV)

Para que el espectador sea el protagonista, `pov` pone sus manos en cámara en todas las tomas:

```js
ambiente: {nombre: 'cuarto-gamer', pov: {sostiene: 'movil', manos: 'ambas'}}
```

`sostiene`: `'movil'`, `'control'` o `'nada'`; `manos`: `'derecha'` o `'ambas'`; `camina: true` las mece al paso.
Combínalo con `hora` (reloj con lugar) y `habla` para series narradas en segunda persona. En un mundo propio, el
componente `ManosPOV` de `morfeo/kit` hace lo mismo con tus `tomas`.

## Postproceso y sonido

- Los ambientes llevan el postproceso `'cine'`: el fondo se desenfoca y lo que mira la toma queda nítido, las pantallas
  y luces brillan, y hay viñeta. `ambiente: {nombre: 'sala', post: 'suave'}` lo cambia (`'miniatura'` = efecto
  maqueta, `false` = sin postproceso).
- Cada ambiente suena, muy bajito: lluvia y el juego de la tele en el cuarto, lluvia y murmullo en la sala, maquinitas en el arcade,
  herramientas en el taller, teclas con aire acondicionado en la oficina, murmullo y la tele de demostración en la
  tienda, lluvia, viento y algún coche lejano en la calle, extractor y burbujeo en el laboratorio, murmullo y pájaros en el
  salón, pájaros y la fuente en el parque, y pájaros con coches que pasan en el barrio.
  Va bajito y se aparta cuando habla la voz. `ambiente: {nombre: 'arcade', sonido: false}` lo apaga.

## En tu propio componente

```tsx
import {Ambiente} from 'morfeo/kit';

<Ambiente nombre="sala" t={t} escena={escena} tEscena={tEscena} inicios={inicios} persona
	etiquetas={[{ancla: 'gato', texto: 'MICHI', escena: 3, en: 0.5}]}>
	{/* lo tuyo, dentro del mismo set */}
</Ambiente>
```

Las etiquetas pueden apuntar a un objeto del set por nombre (`ancla: 'tele'`, `'consola'`, `'gato'`…).

### Piezas para tus mundos

`Tele3D` (tele encendida que alumbra), `Gato3D`, `Chip` (con `calor`), `Ventilador` (`tipo: 'pie' | 'pc'`),
`Escritorio`, `Puerta` (`abierta`), `Audifonos`, `Nube3D` (polvo o humo que se apaga solo al acabar su tramo) y
`tomaA(objetivo, {tipo: 'detalle' | 'media' | 'general', tam, desde})`, que calcula una toma donde el objeto cabe
completo en el cuadro vertical.

En `Lienzo3D`: `post` (postproceso), `despejado` (lente despejado) y `cuando` (para usar palabras en el `en` de las
etiquetas: la pastilla sale junto con el objeto que llega en esa palabra).

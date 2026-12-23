---
description: 'Morfeo for business, finance, vlogs, sports and biographies: the line style (white on black with pictograms and icons), soccer, basketball, volleyball, baseball and tennis venues, auditorium, theater, conference, meeting room, vlog studio, and life stories where the person grows up and changes clothes.'
---

# Business, sports and life stories

Morfeo also works for serious videos: explaining finance, telling a company's story, giving a talk or
narrating someone's life from childhood until they become famous.

<div class="galeria-docs">
<figure><img src="/img/serio-linea.jpg" alt="Line style" loading="lazy"><figcaption>The <code>linea</code> style</figcaption></figure>
<figure><img src="/img/serio-estadio.jpg" alt="Soccer stadium" loading="lazy"><figcaption><code>cancha-futbol</code></figcaption></figure>
<figure><img src="/img/serio-basquet.jpg" alt="Basketball court" loading="lazy"><figcaption><code>cancha-basquet</code></figcaption></figure>
<figure><img src="/img/serio-conferencia.jpg" alt="Conference" loading="lazy"><figcaption><code>conferencia</code></figcaption></figure>
<figure><img src="/img/serio-teatro.jpg" alt="Theater" loading="lazy"><figcaption><code>teatro</code></figcaption></figure>
<figure><img src="/img/serio-etapas.jpg" alt="Life story" loading="lazy"><figcaption><code>etapa</code>: the person grows up</figcaption></figure>
</div>

## Line style: white-on-black explainers {#estilo-linea-explicadores-en-blanco-sobre-negro}

`estilo: 'linea'` leaves the background black with a spotlight and uses three layers made for explaining ideas:

| Layer | What it is | Options |
|---|---|---|
| `pictograma` | A glowing white person standing in a ring of light with their name on a pill | `nombre`, `apagado` (gray, in the background), `pose: 'brazos' \| 'sentado'`, `foco: false` |
| `icono-linea` | An outline icon that draws itself | `icono`, `texto` (inside, like `$1,000` on a receipt), `destellos`, `apagado`, `grosor` |
| `leyenda` | Short text | `estilo: 'espaciado'` (spaced capitals), `'titulo'`, `'pildora'`, `'caja'` (a figure in a box) |

Icons: `tarjeta`, `alcancia`, `recibo`, `casa`, `edificio`, `moneda`, `billete`, `calendario`, `mesa`, `grafica`,
`baja`, `maletin`, `carrito`, `reloj`, `telefono`, `foco`, `corazon`, `escudo`, `llave`, `candado`, `check`, `cruz`,
`flecha`, `igual`, `diferente`, `mas`, `menos`, `globo`, `persona`, `grupo`, `mundo`, `diana`, `cohete`, `documento`,
`camion` and `fabrica`.

```js
export default {
	estilo: 'linea',
	title: 'La trampa de invitar',
	scenes: [
		{say: 'Ana y Luis ganan lo mismo.', capas: [
			{tipo: 'leyenda', texto: 'MISMO SUELDO', x: 540, y: 520},
			{tipo: 'pictograma', nombre: 'Ana', x: 340, y: 1000},
			{tipo: 'pictograma', nombre: 'Luis', x: 740, y: 1000, apagado: true, en: 0.4},
		]},
		{say: 'Pero cada viernes, Ana invita la cuenta.', capas: [
			{tipo: 'icono-linea', icono: 'mesa', x: 540, y: 820, tam: 320},
			{tipo: 'icono-linea', icono: 'recibo', texto: '$1,000', x: 540, y: 1220, destellos: true, en: 'cuenta'},
			{tipo: 'leyenda', texto: 'EL QUE INVITA', estilo: 'pildora', x: 540, y: 1460},
		]},
		{say: 'En un año son veinticuatro mil pesos.', capas: [
			{tipo: 'leyenda', texto: '$24,000', estilo: 'caja', x: 540, y: 1150, en: 'veinticuatro'},
		]},
	],
};
```

## Company styles {#estilos-de-empresa}

Besides `linea` there are three styles designed for business and explainers:

| Style | What it looks like |
|---|---|
| `corporativo` | Light dotted background, navy and electric blue, white cards with soft shadows, boxed subtitles |
| `pizarra` | A whiteboard with an aluminum frame and markers; dark ink (the `linea` layers are drawn as marker) |
| `datos` | A midnight-blue dashboard with a grid and aqua figures, for finance, technology and metrics |

And three layers that take on the color of any style:

```js
{tipo: 'grafica', forma: 'barras', titulo: 'Ventas', datos: [{etiqueta: 'T1', valor: 120}, {etiqueta: 'T2', valor: 340}], prefijo: '$', unidad: 'k', resaltar: 1}
{tipo: 'kpi', etiqueta: 'Ingreso mensual', valor: 1250000, prefijo: '$', cambio: 12.5, periodo: 'vs. mes pasado'}
{tipo: 'proceso', pasos: [{titulo: 'Idea', texto: 'Un problema real'}, 'Prototipo', 'Clientes', 'Escala']}
```

- `grafica`: `forma` is `barras`, `columnas` (horizontal), `linea`, `area` or `dona`; it grows on entry and abbreviates figures (1.3 M, 38 mil M).
- `kpi`: the figure counts up and `cambio` shows a green ▲ or a red ▼.
- `proceso`: numbered circles joined by a line that advances; each step enters in turn or on its word (`en`).

## New places {#lugares-nuevos}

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

## Life stories: the person grows up {#historias-de-vida-la-persona-crece}

With `etapa` on a scene, the person in the setting changes age or clothes from there on. They are still the same person,
with the same face. Together with `ambiente: 'auto'`, each stage happens in its own place.

```js
export default {
	estilo: 'documental',
	title: 'De la calle al estadio',
	ambiente: 'auto',
	scenes: [
		{say: 'De niño jugaba futbol descalzo en la calle de su barrio.', etapa: {edad: 'nino', atuendo: 'deportivo'}, rotulo: '1998'},
		{say: 'En la escuela le decían que eso no era un trabajo.', etapa: {edad: 'nino', atuendo: 'escolar'}},
		{say: 'A los quince metió su primer gol en un estadio.', etapa: {edad: 'joven', atuendo: 'futbolista', ropa: '#2F6FE0'}, rotulo: '2008'},
		{say: 'Ya de adulto jugó la final con el diez en la espalda.', etapa: {edad: 'adulto', atuendo: 'futbolista', ropa: '#E5484D'}},
		{say: 'Y hoy da conferencias para niños que sueñan lo mismo.', etapa: {edad: 'adulto', atuendo: 'traje'}},
	],
};
```

- **Ages:** `bebe`, `nino`, `joven`, `adulto`, `mayor`.
- **Clothes:** `atuendo` is `escolar`, `deportivo`, `futbolista`, `basquetbolista`, `beisbolista`, `sudadera`, `graduado`,
  `traje`, `doctor`, `chef`, `policia`, `bombero` and many more; `ropa` and `pantalon` change the colors.
- **In the hand:** `sostiene` (`balon-futbol`, `bate`, `raqueta`, `microfono`, `laptop`, `maletin`, `trofeo`…).
- **Short form:** `etapa: 'joven'` changes only the age.

## Uniforms and gear {#uniformes-y-equipo}

Each sport has its full uniform: numbered jersey, shorts, socks and shoes (with cleats in soccer and
baseball); the baseball player has a cap and glove. The trades have their details: the doctor's stethoscope, the pilot's cap and
stripes, the astronaut's helmet, the scientist's goggles, the programmer's headphones, the mechanic's belt.

```js
persona: {personaje: 'beto', atuendo: 'futbolista', ropa: '#E5484D', sostiene: 'balon-futbol'}
{tipo: 'caricatura', atuendo: 'doctor', sostiene: 'portapapeles'}   // in 2D too
```

See them all in the [Gallery](/en/guia/galeria#uniformes-y-equipo).

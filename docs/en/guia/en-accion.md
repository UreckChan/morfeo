---
description: 'Seeing what the voice says happen: live matches in any sport (12 venues, 60 plays and a TV scoreboard), workplaces with people working, streets from above, a 3D map with data, a building in cutaway and a TV show.'
---

# Seeing it happen

When the voice says “goal”, you have to see the goal. When it says “the chef prepares the food”, you have to see the chef
cooking. Morfeo does it on its own: it reads what each scene says and sets up the action so it lands right on that word.

## Live matches and sports plays {#partidos-en-vivo-y-jugadas-de-deporte}

<figure><img src="/img/v55-partidos.jpg" alt="Live matches in soccer, basketball, F1 and esports with a TV scoreboard" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Live matches with <code>partido</code>: continuous action, team uniforms, plays and a TV scoreboard in 12 sports venues</figcaption></figure>

With `partido` on the video you can narrate a full match or competition **in any sport**: Morfeo sets up the matching 3D venue, has both teams playing live in their uniforms, adds the TV broadcast scoreboard (`marcador-partido`) with a clock and animated callouts (`¡GOL!`, `¡TRIPLE! +3`, `¡CLUTCH!`, `¡NOCAUT! KO`…), and triggers each play on the voice's exact word.

```js
export default {
	estilo: 'deportivo',
	partido: {
		deporte: 'futbol',                    // futbol, basquet, voleibol, beisbol, tenis, boxeo, mma, nfl, f1, skate, esports, natacion… or any other
		torneo: 'FINAL DE COPA',
		local: {nombre: 'MEX', color: '#006847', color2: '#FFFFFF'},
		visita: {nombre: 'BRA', color: '#F5C518', color2: '#1D4ED8'},
		marcador: [1, 1],
		reloj: '88:40',
		periodo: '2T',
	},
	scenes: [
		{say: 'México recupera y sale al contragolpe.'},
		{say: 'Dispara desde afuera y es… ¡gol!', jugada: 'gol'},          // the ball goes in on "gol" and the score becomes 2-1
		{say: 'Ese gol definió el campeonato.', jugada: false},
	],
};
```

If you name a sport without its own venue (such as hockey, fencing or athletics), Morfeo automatically uses `estadio-arena` with your teams' uniforms and the universal plays (`duelo`, `victoria`).

| Venue | Sports | Plays (60 in total) |
|---|---|---|
| `cancha-futbol` | Soccer, futsal | `saque-futbol`, `pase-futbol`, `regate`, `contragolpe`, `tiro-libre`, `chilena`, `gol`, `penal`, `cabezazo`, `atajada` |
| `cancha-basquet` | Basketball, NBA | `salto-inicial`, `drible`, `pase-basquet`, `bandeja`, `bloqueo`, `robo`, `canasta`, `triple`, `clavada` |
| `cancha-voleibol` | Volleyball | `saque-voleibol`, `recepcion`, `colocacion`, `bloqueo-voleibol`, `remate` |
| `cancha-beisbol` | Baseball, softball | `pitcheo`, `hit`, `robo-base`, `atrapada`, `jonron`, `ponche` |
| `cancha-tenis` | Tennis, padel, badminton | `peloteo`, `volea`, `globo`, `ace` |
| `ring-box` | Boxing, MMA, UFC, wrestling | `golpe`, `uppercut`, `esquiva`, `nocaut` |
| `cancha-americano` | American football, NFL, rugby | `pase-americano`, `carrera-americano`, `tackle`, `touchdown`, `gol-de-campo` |
| `pista-carreras` | F1, NASCAR, MotoGP, karting | `largada`, `rebase`, `curva`, `pits`, `vuelta-rapida`, `victoria-carrera` |
| `skatepark` | Skateboarding, BMX, extreme sports, X Games | `ollie`, `kickflip`, `grind`, `aereo-skate` |
| `arena-esports` | LoL, Valorant, CS2, esports | `jugada-esports`, `clutch`, `victoria-esports` |
| `alberca-olimpica` | Swimming, diving | `salida-natacion`, `llegada-natacion` |
| `estadio-arena` | Any other sport | `duelo`, `victoria` |

The shooter wears the look of the setting's person (uniform, number, hair); that way each player appears with their national team.
Plays are data: in `morfeo.config.mjs` you can change a built-in one (using its name) or create your own. Each
one says where the shooter starts (`desde`, [x, z]), where they shoot (`tiro`), where the ball ends up (`destino`, [x, y, z]),
how high it flies (`altura`), the action (`patear`, `tirar`, `clavar`, `rematar`, `saque`, `batear`, `cabecear`), the
reaction (`red`, `aro`, `manos`), goalkeeper, teammates and the camera shot:

```js
jugadas: {
	globito: {cancha: 'cancha-futbol', desde: [3, -8], tiro: [1, -12], destino: [0.5, 2.2, -16.35], altura: 3,
		carrera: 1, accion: 'patear', reaccion: 'red', portero: {pos: [0, -14.5], lanza: 0.8}, celebra: 'gol',
		camara: {pos: [9, 4, -6], mirar: [0, 1.4, -13], fov: 40}},
},
```

### How a match is filmed (7.4) {#como-se-graba-un-partido}

In scenes without `jugada` the match goes on live and the camera follows whoever has the ball. Alternate the views so two scenes in a row don't look alike:

| `plano` | What you see |
|---|---|
| `partido` | Close to whoever has the play |
| `general` | The play with the stadium around it |
| `tribuna`, `duela`, `home`, `fondo`, `riel`… | Another close angle, depending on the place |

- Ask for the big moment with `jugada` (`{tipo: 'penal', en: 'penal', equipo: 'local'}`): it happens exactly when the voice says it, and the score goes up on its own.
- Don't add another scoreboard on top: `partido` already brings its own.
- Leave the stadium's light alone. Save `iluminacion` for a single moment.
- Take one or two scenes off the court (the living room with the TV, the locker room, the street). `npx morfeo revisar` warns you if any of this is missing.

## Workplaces {#lugares-de-trabajo}

For company or “how it works” videos: places with people **working**, each at their station and in a loop
(nobody just stands there). The verb in the voice sets the person doing it and takes the camera to that station.

| Setting | Who works there | Shots (stations) |
|---|---|---|
| `restaurante` | a chef chopping and stirring, a waiter going back and forth with a tray, a cashier, diners | `general`, `cocina`, `pase`, `mesas`, `caja` |
| `supermercado` | a cashier with a moving belt, someone restocking, a customer with a cart, someone sweeping | `general`, `pasillo`, `anaquel`, `caja` |
| `obra` | workers hammering and carrying, a spinning cement mixer, a rising wall | `general`, `muro`, `revolvedora`, `supervisor` |
| `hospital` | a doctor examining, a nurse at the computer, a monitor with a pulse | `general`, `cama`, `monitor`, `estacion` |
| `fabrica` | a belt with boxes, a robot arm, operators packing and inspecting | `general`, `banda`, `robot`, `bodega` |
| `barberia` | a barber cutting with scissors, a customer in the chair, mirrors | `general`, `silla`, `espejo` |
| `gimnasio` | people running on treadmills, weights, a trainer | `general`, `caminadoras`, `pesas` |

```js
{say: 'El chef prepara la comida.', ambiente: 'restaurante'}    // "prepara" → kitchen, and the kitchen shot
{say: 'Y en la caja te cobra.', ambiente: 'restaurante'}        // "cobra" → register
{say: 'La doctora revisa al paciente.', ambiente: 'auto'}       // with 'auto', the place comes from what is said
```

Verbs it understands (in Spanish): prepara, cocina, pica, revuelve, sirve, lleva, atiende, cobra, come, toma, escribe, programa,
construye, repara, revisa, opera, barre, limpia, empaca, envía, carga, enseña, explica, recorta, peina, entrena,
corre and levanta. Also by hand: `actividad: 'servir'` on the scene or on the person.

`opciones.trabajadores: false` leaves the place empty; `opciones.trabajadores: [{actividad: 'cobrar', pos: [x, 0, z], rot: 90}]`
places your own people. Custom activities go in the config (`actividades: {soldar: {accion: 'martillar', sostiene: 'martillo'}}`).

## Streets from above, map, cutaway and TV show {#calles-desde-arriba-mapa-corte-y-programa-de-tv}

| Setting | What it is | Options |
|---|---|---|
| `calles-cenital` | An intersection with traffic lights and a roundabout seen from above; cars go on their green | `ciclo` (seconds of the traffic light), `trafico` (`poco`, `mucho`) |
| `mapa3d` | A relief world map with columns that grow by value and arched routes; with `relieve: true` the whole country or state rises | `datos`, `rutas`, `resaltar`, `relieve`, `alto`, `altoRelieve`, `grosor`, `colorBajo`, `colorAlto` |
| `corte` | A building or underground city in cutaway: floors and basements that light up one by one | `pisos`, `sotanos`, `cuartos`, `tipos`, `gente` |
| `programa` | A TV show set: a giant screen with a chart, a curved desk and two hosts | `titulo`, `datos`, `acento`, `conductores` |

```js
{say: 'El país que más juega es…', ambiente: {nombre: 'mapa3d', opciones: {
	datos: [{lugar: 'mexico', valor: 61}, {lugar: 'brasil', valor: 48}, {lugar: 'japon', valor: 40}],
	rutas: [['mexico', 'japon']], resaltar: 'mexico'}}, plano: 'general'}
{say: 'Y por estados…', ambiente: {nombre: 'mapa3d', opciones: {datos: [{lugar: 'jalisco', valor: 30}, {lugar: 'cdmx', valor: 55}]}}, plano: 'mexico'}
{say: 'Bajamos piso por piso.', ambiente: {nombre: 'corte', opciones: {pisos: 4, sotanos: 18}}, plano: 'recorrido'}
```

The map understands countries, Mexico's 32 states and large cities (or `{lon, lat}`). It has shots by region:
`general`, `mexico`, `america`, `norteamerica`, `sudamerica`, `europa`, `asia`, `africa` and `oceania`.

With `relieve: true` each country or Mexican state with a value rises whole to its height (the outlines come from Natural
Earth, public domain):

```js
{say: 'Por estados, la capital gana por mucho.', ambiente: {nombre: 'mapa3d', opciones: {relieve: true,
	datos: [{lugar: 'cdmx', valor: 55}, {lugar: 'nuevo leon', valor: 41}, {lugar: 'jalisco', valor: 30}]}}, plano: 'mexico'}
```

## Inside a vehicle {#dentro-de-un-transporte}

| Setting | What it is | Shots | Options |
|---|---|---|---|
| `avion` | A cabin with 2+2 rows, windows with passing clouds, overhead bins and passengers | `general`, `pasillo`, `ventana`, `persona`, `frente` | `ocupado` (0–1), `noche`, `turbulencia`, `asiento`, `cielo` |
| `metro` | A subway car with benches, poles, standing people and the tunnel rushing past the windows | `general`, `bancas`, `ventana`, `persona`, `puerta` | `ocupado`, `velocidad`, `color`, `tunel` |
| `volante` | The driver's view: dashboard with a needle, steering wheel, road and the car ahead | `pov`, `volante`, `tablero`, `persona` | `velocidad`, `kmh`, `giro`, `noche`, `carro`, `colorDelante` |
| `carretera` | You drive at night with only your headlights: fog, moon, hills and a kilometer sign ([more](./primera-persona#la-carretera-de-noche)) | `pov`, `camino`, `atras`, `puerta`, `volante`, `persona` | `km`, `kmEscena`, `faros`, `cabina`, `velocidad`, `luzTecho`, `puertaEscena`, `puertaAbierta` |

With `ambiente: 'auto'` they appear on their own when the voice says «avión», «vuelo», «metro», «vagón», «manejando» or «carretera».
The person is seated (on the plane, in row 2; in the car, in the passenger seat) only if you ask for it:

```js
{say: 'Vas en el avión y todos duermen.', ambiente: 'avion', plano: 'general'}
{say: 'A tu lado nadie dice nada.', ambiente: {nombre: 'avion', persona: {expresion: 'serio'}}, plano: 'persona'}
{say: 'Vas manejando por la carretera.', ambiente: {nombre: 'volante', opciones: {kmh: 100}}, plano: 'pov'}
```

Each one has its background sound (engines, rails, tires).

## Game cover {#portada-del-juego}

```js
{say: 'Halo 2 salió a la medianoche.', juego: 'Halo 2'}
{say: 'Así empezó todo.', juego: {nombre: 'Halo 2', banda: 'XBOX', colorBanda: '#107C10', pie: true, y: 1000}}
{say: 'Y Pokémon Rojo…', juego: {nombre: 'Pokémon Rojo', buscar: 'Pokemon Red'}}
{say: '…', capas: [{tipo: 'portada', src: 'mi-portada.jpg', estilo: 'plana'}]}
```

- The cover is looked up automatically the first time and then saved. It enters when the voice says the game's name.
- `banda` puts a strip on top (the console), `pie: true` writes the title and year, `estilo: 'plana'` leaves it as a
  card instead of a box, `ancho` changes the size (520 by default).
- It comes from Wikipedia (no key). For high-resolution covers, put `TWITCH_CLIENT_ID` and `TWITCH_CLIENT_SECRET`
  in `.env` (free at dev.twitch.tv/console) and Morfeo takes them from IGDB.
- If it can't find it, the video comes out without it. Try the English name (`buscar`) or provide your image with `src`.
- Check on the sheet that it is the right one: when an article covers several versions, it brings the cover of one of them.
- Mobile games (`'Pokémon GO'`, `'Flappy Bird'`) have no box: they bring their logo or icon, and if it is horizontal
  it enters flat.
- Covers belong to their publishers. They are used to comment on the game, as video game channels do, but they
  are not free: Morfeo notes it in the credits.

## Movie or series poster {#poster-de-pelicula-o-serie}

```js
{say: 'Titanic ganó once premios Óscar.', pelicula: 'Titanic'}
{say: 'El viaje de Chihiro también ganó.', pelicula: {nombre: 'El viaje de Chihiro', pie: true, y: 1000}}
{say: 'Stranger Things se estrenó en 2016.', serie: 'Stranger Things'}
{say: '…', capas: [{tipo: 'portada', pelicula: 'Shrek', estilo: 'caja'}]}
```

- It works just like the game cover (same options), but the poster is flat by default.
- For a series it takes the poster of its first season (the series article only has the logo).
- You can write the name in Spanish: Morfeo looks it up on the Spanish Wikipedia and follows the link to the
  English version, which is where the poster is. If it can't find it, use `buscar` with the English title.
- It comes from Wikipedia (no key). For high-resolution posters, put `TMDB_API_KEY` in `.env` (free at
  themoviedb.org) and Morfeo takes them from TMDB.
- Posters belong to their distributors: they are used to comment on the movie or series, and Morfeo notes it in the credits.

## Wheel and court diagram {#ruleta-y-diagrama-de-cancha}

```js
{say: 'Gira la ruleta y a ver qué te toca.', capas: [{tipo: 'ruleta', opciones: ['Viaje', 'Nada', '$500', 'Auto'], gana: 3, en: 'gira'}]}
{say: 'De todos sus tiros, estos entraron.', capas: [{tipo: 'cancha2d', deporte: 'basquet', zona: 'triple',
	tiros: [{x: 0.1, y: 0.1}, {x: 0.5, y: 0.6}, {x: 0.2, y: 0.5, entra: false}]}]}
```

- `ruleta`: `opciones` (text or `{texto, color}`), `gana` (slice number, from 0), `vueltas`, `duracion`, `tam`.
  It ticks while it spins and makes a sound when it stops.
- `cancha2d`: `deporte` (`basquet` or `futbol`), `tiros` with `x`/`y` from 0 to 1 (`y` = 0 is the basket or goal) and
  `entra`, `zona` (`triple`, `pintura`, `media`; in soccer `area`, `chica`), `cada` (seconds between shots) and
  `cuenta: false` to remove the 5/7.
- For needles, speedometers and pressure gauges there is already the [`medidor`](./capas) layer.

## Mobile game challenges {#retos-de-juego-de-celular}

<figure><img src="/img/estilo-juego.jpg" alt="Find the Q challenge, count the stars challenge, diagram mode and stats card" loading="lazy"><figcaption>The <code>juego</code> style: “find” challenge, “count” challenge, <code>esquema</code> mode and a stats card with a scoreboard</figcaption></figure>

For videos the viewer plays with the video paused (like the “only 3% can find it” ones). They look best with
`estilo: 'juego'` and the `rondas` formula, but they work in any style:

```js
{say: 'Ronda uno. Pausa el video y busca la Q. Tres, dos, uno. Aquí estaba.', capas: [
	{tipo: 'ronda', numero: 1, texto: 'CALENTANDO', en: 0, dura: 1.2},
	{tipo: 'reto', modo: 'encuentra', base: 'O', distinto: 'Q', en: 1.2, tiempo: 4, revelar: 'Aquí'},
]}
{say: '¿Cuántas estrellas hay? Son once.', capas: [{tipo: 'reto', modo: 'cuenta', figura: 'estrella', total: 11, revelar: 'once'}]}
{say: 'Vamos tú contra mí.', capas: [{tipo: 'versus', unidad: 'pts', en: 'contra', cambios: [{en: 'mí', rival: 1}]}]}
{say: 'Este es tu perfil.', capas: [{tipo: 'stats', titulo: 'TU PERFIL', stats: [{nombre: 'Reflejos', valor: 82}, {nombre: 'Vista', valor: 91}]}]}
```

- `reto`: a board with the instruction (“ENCUENTRA LA Q”, “¿CUÁNTOS HAY?”), “PAUSA EL VIDEO” and a clock that counts
  `tiempo` seconds with a tick on each one. On `revelar` (a word or seconds) it marks the answer and plays the “correct” sound.
  - `modo: 'encuentra'`: a grid of `base` with one hidden `distinto` (`columnas`, `filas`, `lugar`; use
    letters or numbers, such as O/Q or 6/9).
  - `modo: 'cuenta'`: `total` figures (`figura`: `circulo`, `cuadro`, `triangulo` or `estrella`) that are numbered on
    the reveal.
  - `pide` changes the instruction and `textoRevelar` the answer's sign.
- `ronda`: a full-screen bumper with sun rays, “RONDA” and the bouncing number (`texto`, `dura`,
  `color`, `color2`).
- `versus`: the YOU against RIVAL scoreboard. `tu` and `rival` take `{nombre, valor, color}`; `cambios` adds points on its
  word; `unidad`; `menosGana: true` for times (the lowest wins).
- `stats`: the card with bars that fill up (`titulo`, `stats: [{nombre, valor, color}]`, `max`, which is 100 if
  you don't set it).

## New pieces {#piezas-nuevas}

- `pila_dinero`: a coin that doubles until it becomes towers of cash, with falling bills (`ritmo`, `max`).
- `mano`: an open hand; with `rayos: true` the skin turns transparent and the bones glow; `cerrar: 'bucle'`
  opens and closes it; `resaltar` (a finger, 0 to 4, or `'muneca'`).

```js
{say: 'Si ahorras un peso que se duplica cada día…', ambiente: 'estudio', objeto: 'pila_dinero'}
{say: 'Así se ven los huesos de tu mano.', ambiente: 'estudio', objeto: {forma: 'mano', opciones: {rayos: true}}}
```

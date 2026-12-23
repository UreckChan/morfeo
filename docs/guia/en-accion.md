---
description: 'Que se vea pasar lo que dice la voz: partidos en vivo en cualquier deporte (12 escenarios, 60 jugadas y marcador TV), lugares de trabajo con gente trabajando, calles desde arriba, mapa 3D con datos, edificio en corte y programa de TV.'
---

# Que se vea pasar

Cuando la voz dice "gol", se tiene que ver el gol. Cuando dice "el chef prepara la comida", se tiene que ver al chef
cocinando. Morfeo lo pone solo: lee lo que dice cada escena y arma la acción para que caiga justo en esa palabra.

## Partidos en vivo y jugadas de deporte

<figure><img src="/img/v55-partidos.jpg" alt="Partidos en vivo en fútbol, básquet, F1 y esports con marcador TV" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Partidos en vivo con <code>partido</code>: acción continua, uniformes por equipo, jugadas y marcador TV en 12 escenarios deportivos</figcaption></figure>

Con `partido` en el video puedes narrar un partido o competencia completa **en cualquier deporte**: Morfeo monta el escenario 3D correspondiente, pone a ambos equipos jugando en vivo con sus uniformes, añade el marcador de transmisión TV (`marcador-partido`) con reloj y avisos animados (`¡GOL!`, `¡TRIPLE! +3`, `¡CLUTCH!`, `¡NOCAUT! KO`…), y dispara cada jugada en la palabra exacta de la voz.

```js
export default {
	estilo: 'deportivo',
	partido: {
		deporte: 'futbol',                    // futbol, basquet, voleibol, beisbol, tenis, boxeo, mma, nfl, f1, skate, esports, natacion… o cualquier otro
		torneo: 'FINAL DE COPA',
		local: {nombre: 'MEX', color: '#006847', color2: '#FFFFFF'},
		visita: {nombre: 'BRA', color: '#F5C518', color2: '#1D4ED8'},
		marcador: [1, 1],
		reloj: '88:40',
		periodo: '2T',
	},
	scenes: [
		{say: 'México recupera y sale al contragolpe.'},
		{say: 'Dispara desde afuera y es… ¡gol!', jugada: 'gol'},          // el balón entra en "gol" y el marcador sube a 2-1
		{say: 'Ese gol definió el campeonato.', jugada: false},
	],
};
```

Si nombras un deporte que no tiene cancha exclusiva (como hockey, esgrima o atletismo), Morfeo usa automáticamente `estadio-arena` con los uniformes de tus equipos y las jugadas universales (`duelo`, `victoria`).

| Escenario | Deportes | Jugadas (60 en total) |
|---|---|---|
| `cancha-futbol` | Fútbol, futsal | `saque-futbol`, `pase-futbol`, `regate`, `contragolpe`, `tiro-libre`, `chilena`, `gol`, `penal`, `cabezazo`, `atajada` |
| `cancha-basquet` | Básquetbol, NBA | `salto-inicial`, `drible`, `pase-basquet`, `bandeja`, `bloqueo`, `robo`, `canasta`, `triple`, `clavada` |
| `cancha-voleibol` | Voleibol | `saque-voleibol`, `recepcion`, `colocacion`, `bloqueo-voleibol`, `remate` |
| `cancha-beisbol` | Béisbol, sóftbol | `pitcheo`, `hit`, `robo-base`, `atrapada`, `jonron`, `ponche` |
| `cancha-tenis` | Tenis, pádel, bádminton | `peloteo`, `volea`, `globo`, `ace` |
| `ring-box` | Boxeo, MMA, UFC, lucha | `golpe`, `uppercut`, `esquiva`, `nocaut` |
| `cancha-americano` | Fútbol americano, NFL, rugby | `pase-americano`, `carrera-americano`, `tackle`, `touchdown`, `gol-de-campo` |
| `pista-carreras` | F1, NASCAR, MotoGP, karting | `largada`, `rebase`, `curva`, `pits`, `vuelta-rapida`, `victoria-carrera` |
| `skatepark` | Skate, BMX, extremos, X Games | `ollie`, `kickflip`, `grind`, `aereo-skate` |
| `arena-esports` | LoL, Valorant, CS2, esports | `jugada-esports`, `clutch`, `victoria-esports` |
| `alberca-olimpica` | Natación, clavados | `salida-natacion`, `llegada-natacion` |
| `estadio-arena` | Cualquier otro deporte | `duelo`, `victoria` |

Quien tira lleva el look de la persona del ambiente (uniforme, número, pelo); así cada jugadora sale con su selección.
Las jugadas son datos: en `morfeo.config.mjs` puedes cambiar una de fábrica (con su nombre) o crear la tuya. Cada
una dice de dónde sale quien tira (`desde`, [x, z]), dónde tira (`tiro`), a dónde llega el balón (`destino`, [x, y, z]),
qué tan alto vuela (`altura`), la acción (`patear`, `tirar`, `clavar`, `rematar`, `saque`, `batear`, `cabecear`), la
reacción (`red`, `aro`, `manos`), portero, compañeros y la toma de cámara:

```js
jugadas: {
	globito: {cancha: 'cancha-futbol', desde: [3, -8], tiro: [1, -12], destino: [0.5, 2.2, -16.35], altura: 3,
		carrera: 1, accion: 'patear', reaccion: 'red', portero: {pos: [0, -14.5], lanza: 0.8}, celebra: 'gol',
		camara: {pos: [9, 4, -6], mirar: [0, 1.4, -13], fov: 40}},
},
```

### Cómo se graba un partido (7.4) {#como-se-graba-un-partido}

En las escenas sin `jugada` el partido sigue en vivo y la cámara persigue a quien lleva la bola. Alterna las vistas para que dos escenas seguidas no se parezcan:

| `plano` | Qué se ve |
|---|---|
| `partido` | Cerca de quien trae la jugada |
| `general` | La jugada con el estadio alrededor |
| `tribuna`, `duela`, `home`, `fondo`, `riel`… | Otro ángulo cercano, según el lugar |

- Pide el momento fuerte con `jugada` (`{tipo: 'penal', en: 'penal', equipo: 'local'}`): se ve justo cuando lo dice la voz y el marcador sube solo.
- No pongas otro marcador encima: `partido` ya trae el suyo, arriba.
- Deja la luz del estadio. `iluminacion` se guarda para un solo momento.
- Saca una o dos escenas de la cancha (la sala con la tele, el vestidor, la calle). `npx morfeo revisar` avisa si falta algo de esto.

## Lugares de trabajo

Para videos de empresa o de "cómo funciona": lugares con la gente **trabajando**, cada quien en su puesto y en bucle
(nadie se queda parado). El verbo de la voz pone a la persona a hacerlo y lleva la cámara a ese puesto.

| Ambiente | Quién trabaja | Planos (estaciones) |
|---|---|---|
| `restaurante` | chef que pica y revuelve, mesero que va y viene con la charola, cajero, comensales | `general`, `cocina`, `pase`, `mesas`, `caja` |
| `supermercado` | cajera con banda que avanza, quien repone, cliente con carrito, quien barre | `general`, `pasillo`, `anaquel`, `caja` |
| `obra` | obreros que martillan y cargan, revolvedora que gira, muro que sube | `general`, `muro`, `revolvedora`, `supervisor` |
| `hospital` | doctora que revisa, enfermera en la computadora, monitor con pulso | `general`, `cama`, `monitor`, `estacion` |
| `fabrica` | banda con cajas, brazo robot, operarios que empacan y revisan | `general`, `banda`, `robot`, `bodega` |
| `barberia` | barbero que corta con tijeras, cliente en el sillón, espejos | `general`, `silla`, `espejo` |
| `gimnasio` | gente corriendo en caminadoras, pesas, entrenador | `general`, `caminadoras`, `pesas` |

```js
{say: 'El chef prepara la comida.', ambiente: 'restaurante'}    // "prepara" → cocina, y la toma de la cocina
{say: 'Y en la caja te cobra.', ambiente: 'restaurante'}        // "cobra" → caja
{say: 'La doctora revisa al paciente.', ambiente: 'auto'}       // con 'auto', el lugar sale de lo que se dice
```

Verbos que entiende: prepara, cocina, pica, revuelve, sirve, lleva, atiende, cobra, come, toma, escribe, programa,
construye, repara, revisa, opera, barre, limpia, empaca, envía, carga, enseña, explica, recorta, peina, entrena,
corre y levanta. También a mano: `actividad: 'servir'` en la escena o en la persona.

`opciones.trabajadores: false` deja el lugar vacío; `opciones.trabajadores: [{actividad: 'cobrar', pos: [x, 0, z], rot: 90}]`
pone a tu gente. Actividades propias en el config (`actividades: {soldar: {accion: 'martillar', sostiene: 'martillo'}}`).

## Calles desde arriba, mapa, corte y programa de TV

| Ambiente | Qué es | Opciones |
|---|---|---|
| `calles-cenital` | Cruce con semáforos y glorieta vistos desde arriba; los coches pasan con su verde | `ciclo` (segundos del semáforo), `trafico` (`poco`, `mucho`) |
| `mapa3d` | Mapa del mundo en relieve con columnas que crecen por dato y rutas en arco; con `relieve: true` sube el país o estado entero | `datos`, `rutas`, `resaltar`, `relieve`, `alto`, `altoRelieve`, `grosor`, `colorBajo`, `colorAlto` |
| `corte` | Edificio o ciudad subterránea en corte: pisos y sótanos que se prenden uno por uno | `pisos`, `sotanos`, `cuartos`, `tipos`, `gente` |
| `programa` | Set de programa de TV: pantalla gigante con gráfica, mesa curva y dos conductores | `titulo`, `datos`, `acento`, `conductores` |

```js
{say: 'El país que más juega es…', ambiente: {nombre: 'mapa3d', opciones: {
	datos: [{lugar: 'mexico', valor: 61}, {lugar: 'brasil', valor: 48}, {lugar: 'japon', valor: 40}],
	rutas: [['mexico', 'japon']], resaltar: 'mexico'}}, plano: 'general'}
{say: 'Y por estados…', ambiente: {nombre: 'mapa3d', opciones: {datos: [{lugar: 'jalisco', valor: 30}, {lugar: 'cdmx', valor: 55}]}}, plano: 'mexico'}
{say: 'Bajamos piso por piso.', ambiente: {nombre: 'corte', opciones: {pisos: 4, sotanos: 18}}, plano: 'recorrido'}
```

El mapa entiende países, los 32 estados de México y ciudades grandes (o `{lon, lat}`). Tiene planos por región:
`general`, `mexico`, `america`, `norteamerica`, `sudamerica`, `europa`, `asia`, `africa` y `oceania`.

Con `relieve: true` cada país o estado de México con dato sube entero a su altura (los contornos son de Natural
Earth, dominio público):

```js
{say: 'Por estados, la capital gana por mucho.', ambiente: {nombre: 'mapa3d', opciones: {relieve: true,
	datos: [{lugar: 'cdmx', valor: 55}, {lugar: 'nuevo leon', valor: 41}, {lugar: 'jalisco', valor: 30}]}}, plano: 'mexico'}
```

## Dentro de un transporte

| Ambiente | Qué es | Planos | Opciones |
|---|---|---|---|
| `avion` | Cabina con filas 2+2, ventanillas con nubes que pasan, compartimentos y pasajeros | `general`, `pasillo`, `ventana`, `persona`, `frente` | `ocupado` (0–1), `noche`, `turbulencia`, `asiento`, `cielo` |
| `metro` | Vagón con bancas, tubos, gente parada y el túnel que corre por las ventanas | `general`, `bancas`, `ventana`, `persona`, `puerta` | `ocupado`, `velocidad`, `color`, `tunel` |
| `volante` | Vista del conductor: tablero con aguja, volante, carretera y el coche de enfrente | `pov`, `volante`, `tablero`, `persona` | `velocidad`, `kmh`, `giro`, `noche`, `carro`, `colorDelante` |
| `carretera` | Manejas de noche solo con tus faros: niebla, luna, cerros y un letrero de kilómetro ([más](./primera-persona#la-carretera-de-noche)) | `pov`, `camino`, `atras`, `puerta`, `volante`, `persona` | `km`, `kmEscena`, `faros`, `cabina`, `velocidad`, `luzTecho`, `puertaEscena`, `puertaAbierta` |

Con `ambiente: 'auto'` salen solos cuando la voz dice «avión», «vuelo», «metro», «vagón», «manejando» o «carretera».
La persona va sentada (en el avión, en la fila 2; en el coche, de copiloto) solo si la pides:

```js
{say: 'Vas en el avión y todos duermen.', ambiente: 'avion', plano: 'general'}
{say: 'A tu lado nadie dice nada.', ambiente: {nombre: 'avion', persona: {expresion: 'serio'}}, plano: 'persona'}
{say: 'Vas manejando por la carretera.', ambiente: {nombre: 'volante', opciones: {kmh: 100}}, plano: 'pov'}
```

Cada uno trae su sonido de fondo (turbinas, rieles, llantas).

## Portada del juego

```js
{say: 'Halo 2 salió a la medianoche.', juego: 'Halo 2'}
{say: 'Así empezó todo.', juego: {nombre: 'Halo 2', banda: 'XBOX', colorBanda: '#107C10', pie: true, y: 1000}}
{say: 'Y Pokémon Rojo…', juego: {nombre: 'Pokémon Rojo', buscar: 'Pokemon Red'}}
{say: '…', capas: [{tipo: 'portada', src: 'mi-portada.jpg', estilo: 'plana'}]}
```

- La portada se busca sola la primera vez y queda guardada. Entra cuando la voz dice el nombre del juego.
- `banda` pone una franja arriba (la consola), `pie: true` escribe el título y el año, `estilo: 'plana'` la deja como
  tarjeta en vez de caja, `ancho` cambia el tamaño (520 por defecto).
- Viene de Wikipedia (sin clave). Para portadas en alta resolución, pon `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`
  en `.env` (gratis en dev.twitch.tv/console) y Morfeo las toma de IGDB.
- Si no la encuentra, el video sale igual sin ella. Prueba con el nombre en inglés (`buscar`) o pon tu imagen con `src`.
- Revisa en la hoja que sea la correcta: cuando un artículo junta varias versiones, trae la portada de una de ellas.
- Los juegos de celular (`'Pokémon GO'`, `'Flappy Bird'`) no tienen caja: traen su logo o su ícono, y si es horizontal
  entra plano.
- Las portadas son de sus editoras. Se usan para comentar el juego, como hacen los canales de videojuegos, pero no
  son libres: Morfeo lo anota en los créditos.

## Póster de película o serie

```js
{say: 'Titanic ganó once premios Óscar.', pelicula: 'Titanic'}
{say: 'El viaje de Chihiro también ganó.', pelicula: {nombre: 'El viaje de Chihiro', pie: true, y: 1000}}
{say: 'Stranger Things se estrenó en 2016.', serie: 'Stranger Things'}
{say: '…', capas: [{tipo: 'portada', pelicula: 'Shrek', estilo: 'caja'}]}
```

- Funciona igual que la portada del juego (mismas opciones), pero el póster va plano por defecto.
- De una serie se toma el póster de su primera temporada (el artículo de la serie solo trae el logo).
- Puedes escribir el nombre en español: Morfeo lo busca en la Wikipedia en español y sigue el enlace a la versión en
  inglés, que es donde está el póster. Si no lo halla, usa `buscar` con el título en inglés.
- Viene de Wikipedia (sin clave). Para pósters en alta resolución, pon `TMDB_API_KEY` en `.env` (gratis en
  themoviedb.org) y Morfeo los toma de TMDB.
- Los pósters son de sus distribuidoras: se usan para comentar la película o la serie, y Morfeo lo anota en los créditos.

## Ruleta y diagrama de cancha

```js
{say: 'Gira la ruleta y a ver qué te toca.', capas: [{tipo: 'ruleta', opciones: ['Viaje', 'Nada', '$500', 'Auto'], gana: 3, en: 'gira'}]}
{say: 'De todos sus tiros, estos entraron.', capas: [{tipo: 'cancha2d', deporte: 'basquet', zona: 'triple',
	tiros: [{x: 0.1, y: 0.1}, {x: 0.5, y: 0.6}, {x: 0.2, y: 0.5, entra: false}]}]}
```

- `ruleta`: `opciones` (texto o `{texto, color}`), `gana` (número de rebanada, desde 0), `vueltas`, `duracion`, `tam`.
  Hace tic-tic mientras gira y suena al parar.
- `cancha2d`: `deporte` (`basquet` o `futbol`), `tiros` con `x`/`y` de 0 a 1 (`y` = 0 es la canasta o portería) y
  `entra`, `zona` (`triple`, `pintura`, `media`; en futbol `area`, `chica`), `cada` (segundos entre tiros) y
  `cuenta: false` para quitar el 5/7.
- Para agujas, velocímetros y manómetros ya está la capa [`medidor`](./capas).

## Retos de juego de celular

<figure><img src="/img/estilo-juego.jpg" alt="Reto de encontrar la Q, reto de contar estrellas, modo esquema y tarjeta de stats" loading="lazy"><figcaption>Estilo <code>juego</code>: reto «encuentra», reto «cuenta», modo <code>esquema</code> y tarjeta de stats con marcador</figcaption></figure>

Para videos que el espectador juega con el video en pausa (como los de "solo el 3 % lo encuentra"). Se ven mejor con
`estilo: 'juego'` y la fórmula `rondas`, pero sirven en cualquier estilo:

```js
{say: 'Ronda uno. Pausa el video y busca la Q. Tres, dos, uno. Aquí estaba.', capas: [
	{tipo: 'ronda', numero: 1, texto: 'CALENTANDO', en: 0, dura: 1.2},
	{tipo: 'reto', modo: 'encuentra', base: 'O', distinto: 'Q', en: 1.2, tiempo: 4, revelar: 'Aquí'},
]}
{say: '¿Cuántas estrellas hay? Son once.', capas: [{tipo: 'reto', modo: 'cuenta', figura: 'estrella', total: 11, revelar: 'once'}]}
{say: 'Vamos tú contra mí.', capas: [{tipo: 'versus', unidad: 'pts', en: 'contra', cambios: [{en: 'mí', rival: 1}]}]}
{say: 'Este es tu perfil.', capas: [{tipo: 'stats', titulo: 'TU PERFIL', stats: [{nombre: 'Reflejos', valor: 82}, {nombre: 'Vista', valor: 91}]}]}
```

- `reto`: un tablero con la instrucción ("ENCUENTRA LA Q", "¿CUÁNTOS HAY?"), "PAUSA EL VIDEO" y un reloj que cuenta
  `tiempo` segundos con un tic en cada uno. En `revelar` (palabra o segundos) marca la respuesta y suena "correcto".
  - `modo: 'encuentra'`: una cuadrícula de `base` con un `distinto` escondido (`columnas`, `filas`, `lugar`; usa
    letras o números, como O/Q o 6/9).
  - `modo: 'cuenta'`: `total` figuras (`figura`: `circulo`, `cuadro`, `triangulo` o `estrella`) que se numeran al
    revelar.
  - `pide` cambia la instrucción y `textoRevelar` el letrero de la respuesta.
- `ronda`: una cortinilla a pantalla completa con rayos de sol, "RONDA" y el número que rebota (`texto`, `dura`,
  `color`, `color2`).
- `versus`: el marcador TÚ contra RIVAL. `tu` y `rival` llevan `{nombre, valor, color}`; `cambios` suma puntos en su
  palabra; `unidad`; `menosGana: true` para tiempos (gana el menor).
- `stats`: la tarjeta con barras que se llenan (`titulo`, `stats: [{nombre, valor, color}]`, `max`, que vale 100 si
  no lo pones).

## Piezas nuevas

- `pila_dinero`: una moneda que se duplica hasta torres de fajos, con billetes cayendo (`ritmo`, `max`).
- `mano`: mano abierta; con `rayos: true` la piel se vuelve transparente y los huesos brillan; `cerrar: 'bucle'` la
  abre y la cierra; `resaltar` (un dedo, 0 a 4, o `'muneca'`).

```js
{say: 'Si ahorras un peso que se duplica cada día…', ambiente: 'estudio', objeto: 'pila_dinero'}
{say: 'Así se ven los huesos de tu mano.', ambiente: 'estudio', objeto: {forma: 'mano', opciones: {rayos: true}}}
```

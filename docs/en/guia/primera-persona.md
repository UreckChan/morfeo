---
description: 'First-person stories with Morfeo: a cast with one voice per character, people sitting in the minibus, the living room or by the campfire, your phone with chats, calls, photos and cameras, suspense lighting and music, monsters, and series the audience votes on.'
---

# First-person stories

“You decide” stories are told through the eyes of whoever lives them: you're on the last minibus of the night,
alone in your bed, or at the campfire with your friends. You see the people talking, you hold your phone, and the audience votes on what
you do next.

<div class="galeria-docs">
<figure><img src="/img/pov-chat.jpg" alt="The chat on your phone" loading="lazy"><figcaption>The chat on your phone</figcaption></figure>
<figure><img src="/img/pov-quien.jpg" alt="<code>plano: 'quien'</code> and glowing eyes" loading="lazy"><figcaption><code>plano: 'quien'</code> and glowing eyes</figcaption></figure>
<figure><img src="/img/pov-fogata.jpg" alt="<code>campamento</code> with friends" loading="lazy"><figcaption><code>campamento</code> with friends</figcaption></figure>
<figure><img src="/img/pov-monstruo.jpg" alt="<code>figuras</code>: a monster in the forest" loading="lazy"><figcaption><code>figuras</code>: a monster in the forest</figcaption></figure>
<figure><img src="/img/pov-camara.jpg" alt="<code>pantalla</code>: security camera" loading="lazy"><figcaption><code>pantalla</code>: security camera</figcaption></figure>
<figure><img src="/img/pov-lluvia.jpg" alt="The neighborhood on a rainy night" loading="lazy"><figcaption>The neighborhood on a rainy night</figcaption></figure>
</div>

```js
export default {
	estilo: 'historia',
	music: 'suspenso',
	reparto: {
		yo:    {voz: 'em_alex',  nombre: 'Tú',        color: '#7FE7FF'},
		chema: {voz: 'em_santa', nombre: 'Don Chema', color: '#FFD23F', nota: 'sin voltear'},
		lupe:  {voz: 'ef_dora',  nombre: 'Doña Lupe', color: '#FF8FB1'},
	},
	ambiente: {
		nombre: 'combi',
		pov: {sostiene: 'movil', manos: 'ambas'},
		gente: [
			{asiento: 'chofer', quien: 'chema', personaje: 'chema'},
			{asiento: 'f1-ventana', quien: 'lupe', personaje: 'lupe', estados: [{escena: 6, ojos: '#FF2A2A', gira: 'tu'}]},
		],
	},
	scenes: [
		{say: 'Son las tres y siete. Me subí a la última combi.', quien: 'yo', pantalla: {tipo: 'bloqueo', hora: '3:07'}},
		{say: '¿Hasta dónde va, joven?', quien: 'chema', plano: 'quien'},
		{say: 'No la mires, mijo.', quien: 'lupe', nota: 'susurrando', plano: 'quien', luz: 'parpadeo'},
		// …
		{type: 'eleccion', pregunta: '¿Qué hago?', opciones: [{texto: 'Me bajo'}, {texto: 'Me quedo'}], say: 'Tú decides.', quien: 'yo'},
	],
};
```

### Over the shoulder (4.8) {#sobre-el-hombro-4-8}

In places without first person (`cocina-rancho`, for example), `plano: 'quien'` puts the camera behind the shoulder of
the listener and frames the speaker's face. When the speaker changes, the side changes: shot and reverse shot, as
in a film conversation.

## Cast: one voice per character {#reparto-una-voz-por-personaje}

`reparto` (on the video, or in `morfeo.config.mjs` for the whole series) gives each character their voice, their name above the
subtitle, their color and a note on how they speak. Each scene says `quien` (who) is speaking.

| Field | What for |
|---|---|
| `voz` | The final voice: Kokoro (`'em_alex'`), ElevenLabs, OpenAI or a `voces` alias |
| `borrador` | Their free voice for the preview and the animatic (different per character, so they can be told apart) |
| `nombre`, `color` | What appears above the subtitle; `nombre: false` removes it |
| `nota` | How they say it by default ('susurrando', whispering); a scene can change it with its own `nota` |
| `velocidad` | Speed of their Kokoro voice |

With **ElevenLabs v3** (`modelo: 'eleven_v3'`), the `nota` becomes emotion in the voice: «susurrando» (whispering), «temblando» (trembling),
«asustado» (scared), «llorando» (crying) and «gritando» (shouting) are acted, not read. `etiquetas: '[scared] [whispers]'` on the scene sets them by hand.

If a scene has no `quien` and the video has no `voice`, Morfeo tells you which scene is missing it.

## Places for stories {#lugares-para-historias}

| Place | What it looks like | Seats for `gente` |
|---|---|---|
| `combi` | Inside a minibus at night: street going by, headlights, a failing tube light, rosary, rearview mirror | `chofer`, `copiloto`, `f1-ventana`, `f1-pasillo`, `f2-ventana`, `f2-pasillo` (your seat), `atras-izq`, `atras-centro`, `atras-der` |
| `carretera` | You drive at night: your headlights, fog, moon, hills, pines and the back seat ([below](#la-carretera-de-noche)) | `copiloto`, `atras-izq`, `atras-centro`, `atras-der` |
| `campamento` | A campfire with logs, tents, dark forest, stars and moon | `tu`, `der`, `der-lejos`, `frente`, `izq-lejos`, `izq` (all facing the fire) |
| `sala` | The house with friends: couch, TV and the front door with light from the hallway | `sillon-izq`, `sillon-centro`, `sillon-der` |
| `recamara` | Alone in your bed: a door with light underneath, a half-open closet, a window with the moon, the phone on the nightstand | (no seats) |
| `calle`, `barrio` | For running away: the `correr` shot (the camera moves forward and bounces with each step) | |
| `montana`, `bosque`, `nevado`… | All the [landscapes](./ambientes) | |

Useful shots: `pov` (through your eyes), `quien` (you turn to look at the speaker), `puerta` (living room), `cama`, `closet`,
`ventana`, `techo` (bedroom), `bosque`, `fogata`, `amigos` (campsite), `correr` (street and neighborhood).

Every place works **by day or night** (`hora: 'mañana'`, `'dia'`, `'atardecer'`, `'noche'`) and with
**rain, snow or storm** (`clima`). Rain doesn't fall indoors, but lightning lights up the room.

## The people {#la-gente}

`gente: [{asiento, quien, personaje, …}]` seats the people. When their `quien` speaks, they move their mouth.

- **22 characters:** `beto`, `ana`, `caro`, `dani`, `eli`, `fer`, `gus`, `lu`, `memo`, `sofi`, and for stories
  `chema` (driver with a cap and mustache), `lupe` (lady with a gray bun), `nico` (curly-haired boy), `vale` (girl with
  braids), `tavo` (young man in a hood), `rosa` (mom), `beto2` (man with a hat), `nayra` (cashier), `mateo` (stocky
  with a beard), `xime` (curls and glasses), `ruth` (braids) and `don` (bald grandfather).
- **What they're like:** `edad` (`nino`, `adulto`, `mayor`), `cuerpo` (`normal`, `robusto`, `delgado`), `peinado` (also
  `rizado`, `trenzas`, `capucha`, `sombrero`, `flequillo`), `bigote`, `barba`, `lentes`, `cubrebocas`, `ojosHuecos`.
- **Outfit:** `policia`, `enfermera`, `obrero`, `escolar`, `payaso`, `monja`, `chef`, `pijama`, `abrigo`, `vestido`,
  `militar`, `traje`, `deportivo`, `vaquero`, `bombero`, `doctor`, `sacerdote`, `repartidor` or `charro`.
- **Face and gestures:** `expresion` (also `sospecha` and `terror`) and `gesto` (`shh`, `saludar`, `señalar`, `cubrirse`).
- **Changes per scene:** `estados: [{escena: 4, expresion: 'terror', gesto: 'cubrirse'}, {escena: 6, ojos: '#FF2A2A', gira: 'tu'}]`.
  `gira: 'tu'` makes them turn slowly toward you; `ojos` makes their eyes glow.
- **Someone who gets on halfway through:** `desde: 6` (appears in that scene), `hasta: 12` (disappears afterward) or
  `escenas: [4, 5]`.

## The road at night {#la-carretera-de-noche}

```js
ambiente: {nombre: 'carretera', pov: {sostiene: 'movil', manos: 'ambas'}, opciones: {km: 'KM 33', kmEscena: 9, puertaEscena: 11}}
```

You're driving at night, with only your headlights, through fog, hills and pines. The `km` sign goes by once, in
scene `kmEscena`. With `puertaEscena`, the back door opens at the start of that scene and closes after
`puertaAbierta` seconds. Other options: `faros` (strength), `cabina` (interior light), `velocidad`, `luzTecho`.

Shots: `pov` (with the wheel below), `camino` (what the headlights light up; add `manos: false`), `atras` (you look back at the
back seat; `manos: false`), `puerta` (who is outside), `volante` and `persona` (the passenger).

## Figures on the set {#figuras-en-el-set}

`figuras` places standing, in the scenes you say, whatever isn't seated:

```js
ambiente: {nombre: 'campamento', figuras: [{monstruo: 'flaco', ancla: 'bosque'}, {animal: 'cuervo', ancla: 'tienda'}]}
```

- Monsters: `flaco`, `sinCara`, `sombra`, `cabezaAnimal`, `chupacabras`, `hombreLobo`, `nahual`, `gateando`
  (`chupacabrasCuatro` is the earlier four-legged one).
- Standing creatures (4.9): `{erguido: 'cabra'}` puts the head and fur of any species on a two-legged,
  hunched body with muscles, claws and animal legs (it isn't the animal recolored). `color` and `ojos` change it.
- Animals: `perro`, `cuervo`, `venado`, `rata`, `buho`, `cabra`.
- People: `{persona: {personaje: 'mateo', atuendo: 'policia'}, ancla: 'coche'}`.
- Where: an `ancla` of the set (plus `desplazar`) or `pos`. `mira: 'tu'` looks at you.
- **Nothing goes through anything** (4.9): if a figure lands inside a table, the person or someone seated, it moves aside
  on the floor just enough. What you place on top of something (a goat at the window) doesn't collide with it. `choca: false` leaves it
  where you put it.
- **What the voice says happens** (4.9): if the narration says the creature moved, threw or broke something, you see it on that
  word, with the impact and whatever falls:

  | The voice says | What you see |
  |---|---|
  | "movió / empujó / arrastró la mesa" (moved, pushed, dragged the table) | the furniture slides away from it without running into anyone |
  | "aventó / tiró / rompió la mesa" (threw, knocked over, broke the table) | the table flies off, splits into boards and falls with everything on it |
  | "atravesó / rompió la pared" (went through, broke the wall) | the creature goes to the wall, punches through and leaves a hole its own size |
  | "una mano atravesó la pared" (a hand came through the wall), "desde afuera" (from outside) | the creature is on the other side: only its arm and the debris come in |

  The scene uses a wide shot of the creature (unless you ask for another). `golpe: false` on the scene turns it off;
  `golpe: {tipo: 'avienta', en: 'manotazo'}` asks for it without the voice saying so.

<figure><img src="/img/criaturas-luces.jpg" alt="Backlit werewolf, in the kitchen with horror lighting, chupacabras and nahual with lightning, standing goat with flashlight" loading="lazy"><figcaption>4.9: standing creatures and real lights per scene</figcaption></figure>

## Your phone {#tu-telefono}

With `ambiente.pov: {sostiene: 'movil'}` you carry it in your hand in every scene. `pantalla` on the scene says what it
shows:

| `tipo` | What it shows |
|---|---|
| `bloqueo` | The time and a notification |
| `alerta` | An alert with a title, text and button |
| `chat` | A group chat with messages (`tu: true` for yours) |
| `llamada` | An incoming call with a name |
| `galeria` | Night photos (`dormido`, `alguien`, `espalda`, `vacio`); `nuevas` marks the recent ones |
| `foto` | A single photo |
| `ubicacion` | A map with pins (`tu: true` is your blue dot) |
| `camara` | Security camera: `pasillo`, `escalera`, `estacionamiento` or `caseta`, with a `figura` far, medium or near |
| `navegacion` | GPS or ride app: `instruccion` with `flecha` (`derecha`, `izquierda`, `recto`, `vuelta`, `detente`), `distancia`, `llegada`, `destino`, `ruta` (`normal`, `fuera`, `recalculando`), `pasajero`, `solicitud` and `aviso` |

- `acercar: true` raises the phone to your face so it can be read.
- Every screen accepts `bateria: 8`: at 10% or less it turns red.

```js
{say: 'El GPS me sacó del camino.', pantalla: {tipo: 'navegacion', instruccion: 'Gire a la derecha', distancia: '300 m', flecha: 'derecha', ruta: 'fuera', bateria: 6}}
```
- `manos: false` lowers it. It lowers itself on the choice card.

## Suspense {#suspenso}

- **Light** per scene: `luz: 'apagon'`, `'parpadeo'`, `'emergencia'` (pulsing red), `'linterna'` (just a circle of
  light) or `'relampago'`. Each one has a sound. In a 3D place (4.9) they are real lights: they dim the set's lights or make them fail, the
  flashlight comes from your hand and casts shadows, lightning strikes from the side every few seconds, and the emergency light spins red.
- **Lighting** (4.9), on the setting or per scene: `iluminacion: 'terror'` (light from below and a cold moonlit rim),
  `'dramatica'` (hard light from one side), `'contraluz'` (a rim-lit silhouette), `'noir'` (a single hard spotlight), `'calida'` or
  `'suave'`. It is arranged relative to what the camera is looking at, so every shot is well lit.
- **Through the window** (4.9.2): the city you see is different in every video (skyscrapers, downtown, neighborhood, harbor or
  hills, with windows lighting up, clouds and planes) and shows what the voice says from the word that names it:
  “un incendio” (a fire), “se fue la luz” (the power went out), “fuegos artificiales” (fireworks), “tormenta” (storm), “nieve” (snow), “un ovni” (a UFO), “una explosión” (an explosion),
  “helicóptero” (helicopter), “inundación” (flood), “un monstruo gigante” (a giant monster). Disasters (fire, explosion, helicopter, flood)
  only appear if the sentence says where they happen (“un incendio **en el edificio**”, in the building; “una explosión **en la ciudad**”, in the city): “el
  juego explotó en ventas” (the game's sales exploded) doesn't set anything on fire (5.1). Whatever the voice brings lasts for that scene and calms down in the
  next, unless that one names it too. Keep it for several scenes with `ventana: 'apagon'` (or `false`).
- **On the screens** (4.9.2): TVs, monitors, laptops and arcade machines each show their own program (games, a match,
  news, code, a spreadsheet, a video call…). If the voice talks about a game (“jugaba Tetris”, “el partido”,
  “Call of Duty”, “Mario Kart”), that type of game is shown. Set it with `programa: 'futbol'` (or `false`).
- **Music:** `music: 'suspenso'` or `'terror'` (a low hum, a quickening heartbeat, strings at the end).
- **Sounds without a layer:** `sonidos: [{efecto: 'toc', en: 'puerta', veces: 3, cada: 0.35}]` (knocks, heartbeats,
  notifications, alarm…).
- The [review](./estudio) doesn't flag intentionally dark scenes (flashlight, blackout) or lightning as errors.

## Series the audience votes on {#series-en-las-que-el-publico-vota}

```bash
npx morfeo serie iniciar "La combi de las 3 AM"
npx morfeo serie estado
npx morfeo serie voto 2 --nota "61% en comentarios"
npx morfeo serie terminar
```

1. Each part ends in a choice.
2. When you render the final video, the series is left **waiting for a vote**: Morfeo won't render the next part until you
   note what won.
3. `serie terminar` archives the story in `series/` so you can start another on the same account.

Your AI has a guide for writing them: `node_modules/morfeo/skills/morfeo-guion/referencias/serie-interactiva.md`.

## Spending less on voices {#gastar-menos-en-voces}

- `npx morfeo costo` says how many paid voice characters the render would use. What is already cached doesn't count.
- The render warns you before spending. `--tope 2000` (or `MORFEO_TOPE_VOZ` in `.env`) stops it if it goes over.
- `previa`, `animatica` and `--borrador` use each character's free voice.
- `MORFEO_MODELO_GUION` in `.env` changes the Claude model for AI scripts.

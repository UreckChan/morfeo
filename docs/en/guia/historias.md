---
description: 'Story formulas for viral videos (interactive series, biography, "you built", myth…) with ready-made bases in Morfeo.'
---

# Story formulas

<Pide guia="historias" />

Morfeo ships with **story formulas** measured from reference videos, the **pieces** each one needs
(phone, call, vote, globe, tickers, crowds, objects that assemble) and a **ready-made base** to start
each one without writing from scratch.

## Formulas {#formulas}

```bash
npx morfeo formulas                                  # the list with a sample hook for each
npx morfeo guion "cómo funciona un elevador" --formula construiste
npx morfeo nuevo-video mi-serie --look serie         # a base that already renders
```

| `formula` | For | Base (`--look`) | Length |
|---|---|---|---|
| `construiste` | how a building or machine works: “If you do X… but… so…” → “Congratulations, you built X!” | `construiste` | 90–120 s |
| `recomendable` | “X is the recommended choice, not [something absurd with a figure]”, three rounds | — | 45–60 s |
| `escalada` | an object that keeps gaining pieces because every fix brings another problem | `escalada` | 40–55 s |
| `supervivencia` | “do A with one and never with the other”, how to tell them apart | — | 45–60 s |
| `experimento` | dilemmas and “what happens if…?” resolved by counting days or years | — | 45–60 s |
| `misterio` | a strange event that escalates by the day and a final twist | — | 50–65 s |
| `demuestralo` | something viewers test with their own body, explained in X-ray | — | 30–45 s |
| `mito` | a tricky belief, a test and a side-by-side comparison | `mito` | 50–65 s |
| `roast` | a behavior explained with an animal (“your friend the rat and the peacock”) | — | 45–60 s |
| `serie` | chapters where the audience votes A or B | `serie` | 70–115 s |
| `biografia` | a life year by year with a secret as the hook | `biografia` | 90–180 s |
| `dia` | “A day in the life of…” in second person, with a `marcador` for the running joke | — | 60–110 s |
| `reto` | a huge collective goal that advances with every follower (“everyone who follows us joins the line”) | — | 30–50 s |
| `elige` | a test with a situation and A/B/C options on screen: “which one do you choose?”, then the right one is revealed | — | 35–60 s |
| `despiertas` | “You wake up in…”: a place with strange rules, a number of your own and a countdown | — | 45–75 s |
| `pausa` | the story freezes (“Pause. Let me explain”) to give the real fact and then goes on | — | 45–80 s |
| `imagina` | “Can you imagine if…?”: absurdity that escalates with impeccable logic | — | 30–50 s |
| `ranking` | a list or series with an on-screen counter (“Day 22 of 32”, “#3”) | — | 30–60 s |
| `balanza` | comparing two things by adding weights category by category | — | 35–60 s |
| `rant` | the narrator complains with humor and proves it with a diagram seen from above | — | 30–60 s |
| `rondas` | a challenge played with the video paused (find the letter, count the shapes), rounds that get harder and a score against a rival. See [challenges](/en/guia/en-accion#retos-de-juego-de-celular) | — | 30–55 s |
| `tipo` | “What type of gamer are you?”: each type with its stats card; asks people to comment which one they are | — | 30–50 s |

Put `formula: 'serie'` in the script and `npx morfeo revisar` gives you advice specific to that formula (for example, that
the series should end with an A/B decision, or that “construiste” should have enough “but”s).

## Interactive series {#series-interactivas}

```js
{say: 'La mayoría de ustedes votó que no tomaras el metro.', capas: [
	{tipo: 'recuento', cabecera: 'VOTACIÓN · CAPÍTULO 1', opciones: [{texto: 'NO LO TOMAS', valor: 90}, {texto: 'LO TOMAS', valor: 10}]}]},
{say: 'El teléfono dice que pasaron cinco años.', capas: [{tipo: 'bloqueo', hora: '08:14', anio: [2026, 2031], anioEn: 'cinco'}]},
{say: 'A medianoche, el teléfono suena.', capas: [{tipo: 'llamada', estado: 'entrante', nombre: 'Yo'}]},
{say: '¿Le abres a Darío?', capas: [{tipo: 'capitulo', serie: 'LLAMADA PERDIDA', capitulo: 'Capítulo 2', pregunta: '¿LE ABRES A DARÍO?',
	opciones: [{texto: 'ABRIR'}, {texto: 'NO ABRIR'}], siguiente: 'capítulo 3', horario: 'Mañana · 15:30'}]},
```

| Layer | What it is |
|---|---|
| `bloqueo` | Lock screen: date, giant clock, year (with `anio: [2026, 2031]` it jumps on `anioEn`) and `notificaciones` that arrive on their word |
| `llamada` | `estado: 'entrante'` (pulsing buttons), `'curso'` (timer and voice wave) or `'terminada'` (fixed duration) |
| `recuento` | What people voted in the previous chapter, with the winner highlighted |
| `capitulo` | End of chapter: the question, A/B options, “comment your option” and when the next one comes out |
| `vigilancia` | A camera view over everything: REC, running clock, corners and crosshair |

## Documentaries and biographies {#documental-y-biografias}

| Layer | What it is |
|---|---|
| `tierra` | A globe that spins to `lat`/`lon` and drops a pin with its `etiqueta` (“TAIWÁN · 1963”) |
| `cintillo` | A person's name and role, at the bottom left |
| `fecha` | A year card that counts from `de` to `anio`, with a `pie` (“SE CASARON”). With `estilo: 'placa'`, a golden documentary plaque: `texto: '13 DE AGOSTO / DE 1971'` |
| `calendario` | A page that flips from `de` to `a` with its `titulo` (“MESES”, “AÑOS”) |
| `dividida` | Split screen A \| B (or top/bottom with `vertical`): each half with its `etiqueta` and its `capas` |

### Several places in one video {#varios-lugares-en-un-video}

A biography or a story that changes location doesn't fit in a single world. Define `lugares` and choose one per scene:

```js
lugares: {
	ciudad: [{tipo: 'componente', nombre: 'MiMundo', props: {set: 'ciudad'}}],
	casa: [{tipo: 'componente', nombre: 'MiMundo', props: {set: 'casa'}}],
},
scenes: [
	{say: '…', lugar: 'ciudad'},
	{say: '…'},                                  // still in the city
	{say: '…', lugar: 'casa', transicion: 'barrido'},
],
```

Each place has its own camera (`toma`); when the place changes it cuts, or uses the scene's `transicion`.

## Objects that assemble (3D kit) {#objetos-que-se-arman-kit-3d}

For “construiste” and “escalada”, the pieces arrive on their word:

```tsx
import {Aparece, Asiento, Lienzo3D, Mano3D, Motor, Multitud3D, Rueda} from 'morfeo/kit';

<Aparece t={t} en={cuando('ruedas')} desde="arriba">          {/* falls and bounces; also 'crece', 'izq', 'der', 'abajo' */}
	<Rueda pos={[-0.5, 0.25, 0]} />
</Aparece>
<Multitud3D t={t} n={600} ancho={18} fondo={12} destacar={[0, 13]} brinca />
<Mano3D t={t} pos={[0.35, 0.85, 2.6]} sostiene="control" aprieta={cuando('aprietas')} />
```

`Multitud3D` draws thousands of figures as a single piece (at no extra cost) and brings them in row by row; `Mano3D` is the first-person
hand that holds a controller or a phone and presses on its word.

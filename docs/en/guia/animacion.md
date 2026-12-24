---
description: 'Animation and camera in Morfeo: entrances, exits, curves, word-driven movement and transitions between scenes.'
---

# Animation and camera

<Pide guia="animacion" />

This page lists what exists. When to use each thing (timing, curves, staggering, camera rhythm) is covered in the
[`morfeo-animacion`](./skills) skill, which your AI reads on its own.

## When each layer appears {#cuando-aparece-cada-capa}

`en` and `hasta` accept:

- **seconds** from the start of the scene: `en: 1.5`;
- **a word** the voice says: `en: 'orcas'` (it also finds “orca”); the layer appears right when it is said;
- `'voz'` (when speech starts) or `'fin'` (when it ends);
- an offset: `en: 'orcas+0.3'`, `hasta: 'fin-0.5'`.

```js
{tipo: 'chip', texto: '×5', en: 'orca', hasta: 'fin', salida: 'escala'}
```

::: tip
With Whisper installed, words land exactly. Without Whisper, they are spread within each sentence, which is usually enough.
:::

## Entrance and exit {#entrada-y-salida}

`entrada`: `escala` (default), `rebote`, `aparecer`, `subir`, `caer`, `girar`, `deslizar-izq`, `deslizar-der`,
`deslizar-arriba`, `deslizar-abajo` or `ninguna`. `duracionEntrada` changes its length (0.5 s by default).

`salida` (when `hasta` arrives): `aparecer` (fades out), `escala`, `rebote` (grows a little and leaves), `caer`,
`subir`, `bajar`, `deslizar-izq`, `deslizar-der`, `deslizar-arriba`, `deslizar-abajo`, `girar`, `enfocar` (goes out
of focus) or `ninguna`. It accelerates out, the opposite of the entrance; `duracionSalida` (0.35 s by default) and
`curvaSalida` (`'acelera'`, `'seca'` or `'suave'`) adjust it.

### Staggering {#escalonado}

With `escalonar` on the scene, layers that enter together (same `en`) do so one after another, in order:

```js
{say: 'Tres consolas que nadie compró.', escalonar: 0.1, capas: [
  {tipo: 'recurso', buscar: 'consola', x: 270, en: 'consolas'},
  {tipo: 'recurso', buscar: 'consola', x: 540, en: 'consolas'},
  {tipo: 'recurso', buscar: 'consola', x: 810, en: 'consolas'},
]}
```

`true` uses 0.08 s. The total never exceeds 0.5 s: with many layers the step shortens itself. For the whole video, put it
in the style: `movimiento: {escalonar: 0.08}`.

## Movement {#movimiento}

| Field | Example | What it does |
|---|---|---|
| `mover` | `{a: [700, 900], en: 'luego', duracion: 1.2}` | Goes to another position. `curva`: `'suave'`, `'lineal'`, `'resorte'` or `'seca'` |
| `escalar` | `{a: 1.5, en: 'crece'}` | Changes size (with the same curves) |
| `anticipar` | `true` or `0.25` | Before `mover` or `escalar`, winds up in the opposite direction |
| `enfasis` | `{en: 'roto', tipo: 'sacudir'}` | A single accent: `'pop'`, `'sacudir'`, `'saltar'` or `'girar'`; `fuerza`, `duracion`; several as a list |
| `girar` | `30` | Degrees per second |
| `rotar` | `-6` | Fixed tilt |
| `flotar` | `true` or `20` | Gently goes up and down |
| `latir` | `true` | Beats like a heart |
| `opacidad`, `desenfoque` | `0.6`, `4` | — |
| `z` | `10` | Which layer goes on top |

## Changes over time {#cambios-en-el-tiempo}

Any layer can change its data during the video. It is ideal for the [HUD](./series#hud). Numbers animate
from the previous value:

```js
{tipo: 'barra', titulo: 'Probabilidad', valor: 0, cambios: [{en: {escena: 3}, valor: 15}, {en: 'perfecto', valor: 90}]}
```

## Sound effects {#efectos-de-sonido}

`sonido` on a layer plays when it enters: `pop`, `whoosh`, `tick`, `glitch` or `ding`. A whoosh plays between scenes,
unless the scene has `transicion: 'corte'`.

## Camera {#camara}

Per scene:

```js
{say: 'Y entonces, la policía encontró la verdad.', camara: {zoom: [1, 1.25], x: [0, 80], temblor: {fuerza: 14}}, capas: [/* ... */]}
```

| Field | What for |
|---|---|
| `zoom` | A fixed number or `[start, end]` across the scene |
| `x`, `y` | Pan in pixels, fixed or `[start, end]` |
| `origen` | `[x, y]`: the point it zooms toward, relative to the center |
| `en`, `duracion` | When the movement starts and how long it lasts |
| `temblor` | `{fuerza, duracion}`: a shake at the start |

The background moves at half speed, which adds depth.

## Transitions {#transiciones}

`transicion` per scene, or the style's own: `corte`, `fundido`, `deslizar`, `zoom`, `barrido`, `empuje`, `mascara` or `destello`.

### Curve and finish {#transiciones-y-acabado}

In the theme: `movimiento: {curva: 'resorte' | 'seca' | 'suave'}` and `post: {tinte, luz, desenfoqueBordes}` for a cinematic finish.

---
description: 'Series, HUD and characters in Morfeo: persistent counters, characters with poses, and chapters.'
---

# Series in episodes

<Pide guia="series" />

Everything you need for series with a character and chapters (“Day 30”, “what does Neto do? Comment!”) and for interactive
stories. It looks best with the `serie` style, but works in any of them.

![Serie](/img/serie.jpg){width=260}

## HUD {#hud}

These are fixed layers on top of the whole video: the day, a progress bar, the time on the phone. They are defined on the video,
not on a scene, and are updated with `cambios`:

```js
export default {
	estilo: 'serie',
	hud: [
		{tipo: 'texto', texto: '📅 DÍA 30', fuente: 'texto', tam: 34, color: '#141414', fondo: '#fff', relleno: '8px 18px', radio: 12, x: 150, y: 200, entrada: 'ninguna'},
		{tipo: 'barra', titulo: 'Probabilidad con Ari', valor: 0, ancho: 560, x: 700, y: 205, entrada: 'ninguna',
			cambios: [{en: {escena: 3}, valor: 15}]},
	],
	scenes: [/* ... */],
};
```

`cambios[].en` accepts `{escena: n}` (when scene n starts, counting from 1), a word, or seconds of the video.
The HUD hides itself in the closing scene.

## Characters {#personajes}

A channel character with its poses. In `morfeo.config.mjs`:

```js
personajes: {
	neto: {
		poses: {
			normal: './personajes/neto.png',
			feliz: './personajes/neto-feliz.png',
			triste: './personajes/neto-triste.png',
		},
	},
},
```

In a scene, the character changes pose on the word you choose and moves while talking:

```js
{say: 'Neto está enamorado desde la primaria.', capas: [
	{tipo: 'personaje', nombre: 'neto', pose: 'normal', poses: [{en: 'enamorado', pose: 'feliz'}], hablar: true, ancho: 520, x: 540, y: 1420},
]}
```

### Poses with AI {#poses-con-ia}

With a reference image, the AI generates any pose written as text from that image. That way it is always
the same character (needs `OPENAI_API_KEY`):

```js
neto: {
	referencia: './personajes/neto.png',
	poses: {
		normal: './personajes/neto.png',
		enamorado: 'con ojos de corazón, sonriendo',
		gym: 'levantando una pesa, sudando',
	},
},
```

Each pose is generated only once and then saved.

## VS cards and “comment!” {#cartas-vs-y-¡comenta}

The [`eleccion`](./escenas#eleccion) scene ends the chapter with two options for the audience to vote on in the
comments. With `formato: 'botones'` it becomes “ABRIR / NO ABRIR” (open / don't open).

## Layers for stories {#capas-para-historias}

- `chat`: live stream comments that keep appearing.
- `estado`: phone status bar with day, time, battery and missed calls.
- `noticia`: newscast title with a ticker.
- `votacion`: results from the previous chapter (“72% voted for…”).
- `telefono` with `onda`: a call in progress.
- `seguir`: a follow card that presses itself.

See all their fields in [Layers](./capas#interfaz).

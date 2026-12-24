---
description: 'Your first vertical video with Morfeo: write the scenes, render, and get the MP4 with voice, music and subtitles.'
---

# Your first video in code

<Pide guia="primer-video" />

A video is a list of **scenes**. Each scene says something (`say`) and illustrates it on screen.

```js
// guiones/cafe.mjs
export default {
	title: 'El café se descubrió por unas cabras ☕',
	estilo: 'documental',
	voice: 'em_alex',
	music: 'lofi',
	scenes: [
		{say: '¿Sabías que el café se descubrió gracias a unas cabras?', capas: [
			{tipo: 'emoji', texto: '🐐', tam: 420, entrada: 'rebote', flotar: true},
		]},
		{type: 'dato', say: 'Pasó hace más de mil años, en Etiopía.', show: 'Pasó hace más de 1.000 años, en Etiopía.',
			valor: 1000, prefijo: '+', sufijo: ' años'},
		{type: 'cta'},
	],
};
```

```bash
npx morfeo render cafe
```

## What the voice says and what people read {#lo-que-dice-la-voz-y-lo-que-se-lee}

- **`say`**: what the voice says. Write numbers **in words** (“mil novecientos ochenta”) so they are read correctly.
- **`show`**: the subtitle, if it should be different. For example, with digits: “1980”.
- If you change the text, the voice is regenerated automatically. If not, it is reused and only the image is redone.

## The ending {#el-cierre}

`{type: 'cta'}` is the final scene with your avatar, your name, the follow button and your social networks. If you don't give it a `say`,
it says your brand's `cta`. It is configured in `morfeo.config.mjs`:

```js
marca: {
	nombre: 'Mi Canal',
	logo: './logo.png',        // square; without a logo the initial is used
	redes: 'YT @micanal · TikTok @micanal',
	cta: 'Sígueme para más datos curiosos.',
},
```

## Where videos go {#donde-van-los-videos}

- In `videos.mjs`, all together: `export default {cafe: {...}, otro: {...}}`.
- In `guiones/`, one file per video: `guiones/cafe.mjs` or `guiones/cafe.json`. The file name is the id.

`npx morfeo lista` shows them all and which ones are already done. `npx morfeo render` generates only the missing ones.
`npx morfeo render cafe` generates that one, and `--todos` regenerates them all.

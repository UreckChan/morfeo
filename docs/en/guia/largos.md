---
description: 'Long and horizontal videos with Morfeo: 1920×1080, chapters with their own card, 11 formulas, resuming an interrupted render, 2K and 4K resolution, and vertical shorts taken from the same video without paying for the voice again.'
---

# Long and horizontal videos, and their shorts

If you say nothing, Morfeo makes **short vertical** videos. Since 7.0 it also makes horizontal ones several minutes long, with all
the styles, places, characters and layers.

```js
export default {
	title: 'Cómo funciona una consola',
	formato: 'horizontal',
	scenes: [{say: '¿Qué pasa cuando aprietas el botón?', ambiente: 'sala'}],
};
```

| | Vertical | Horizontal |
|---|---|---|
| Size | 1080×1920 | 1920×1080 |
| Frames per second | 60 | 30 |
| How to ask for it | nothing: it is the default | `formato: 'horizontal'` |

In both you can change the frame rate with `fps: 30` or `fps: 60` on the video, or for the whole project in
[`render.fps`](/en/referencia/config).

<figure><img src="/img/v7-horizontal.jpg" alt="Stills of horizontal videos in several styles" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The same styles, composed for a wide frame</figcaption></figure>

## Full HD, 2K and 4K {#full-hd-2k-y-4k}

Everything comes out in Full HD. If you need more, ask for it per video or when rendering. The script is written the same way: no measurement changes.

```js
resolucion: '4k'   // '1080p' (normal), '2k' or '4k'
```

```bash
npx morfeo render mi-video --2k
npx morfeo render mi-video --4k
```

| | Vertical | Horizontal |
|---|---|---|
| `1080p` | 1080×1920 | 1920×1080 |
| `2k` | 1440×2560 | 2560×1440 |
| `4k` | 2160×3840 | 3840×2160 |

4K takes longer and weighs more. Approve the shots first with `npx morfeo animatica <id>`.

## Chapters {#capitulos}

A video several minutes long is written in chapters. Each one shows its card on entry, a pause at the end and its timestamp
in the description.

```js
export default {
	title: 'La consola que casi quiebra a su empresa',
	formato: 'horizontal',
	formula: 'documental',
	fuentes: ['https://…'],
	capitulos: [
		{titulo: 'La promesa', scenes: [{say: '…'}, {say: '…'}]},
		{titulo: 'El error', musica: 'suspenso', scenes: [{say: '…'}]},
		{titulo: 'Lo que quedó', scenes: [{say: '…'}, {type: 'cta'}]},
	],
};
```

So you don't start from a blank page there are 11 long formulas (documentary, story in acts, extended top list, mystery case, biography,
how it works, what happens when…):

```bash
npx morfeo formulas
npx morfeo nuevo-video mi-video --formato horizontal --formula como-funciona
```

`barraCapitulos: true` adds a progress bar at the top.

## Placing things across the width {#colocar-cosas-a-lo-ancho}

Use named zones. They work in both formats:

```js
capas: [{tipo: 'contador', a: 1500, zona: 'derecha'}]
```

In your components, use `W`, `H` and `segun(vertical, horizontal)` from `morfeo/kit` instead of writing 1080 or 1920.

## Rendering a long video {#renderizar-un-largo}

Before starting, Morfeo tells you how long it will take, how much it will weigh and how many paid voice characters it would use.

```bash
npx morfeo animatica mi-video              # everything small and with a free voice
npx morfeo render mi-video --capitulo 2    # only that chapter
npx morfeo render mi-video                 # complete
npx morfeo render mi-video --continuar     # if it was interrupted, carries on where it left off
```

Changing one chapter's voice doesn't redo the others. In `salida/` you get the `.mp4`, the thumbnail, the description with chapters (and
suggested ad breaks from 8 minutes on) and the subtitles in `.srt` and `.vtt`.

## Shorts from the same video {#shorts-del-mismo-video}

```bash
npx morfeo shorts mi-video --proponer   # sections that make sense on their own
npx morfeo shorts mi-video              # makes the ones listed in the script
```

```js
shorts: [
	{escenas: [12, 18], titulo: 'Por qué se apaga sola', gancho: '¿Tu compu se apaga sola? Mira esto.'},
	{capitulo: 3},
],
```

They come out vertical at 60 frames with the **same voice**: if you use a paid voice, only the hook and the ending cost anything. If something doesn't fit
in vertical, change it only there with `vertical: {capas: […]}` on the scene. In [Morfeo Studio](/en/guia/editor), Shift + click on two
scenes marks a short.

## The other way round: several shorts into a long video {#al-reves-varios-shorts-en-un-largo}

```bash
npx morfeo unir short-a short-b short-c --nombre recopilacion
```

It builds a horizontal script with one chapter per short. Add an opening and linking lines.

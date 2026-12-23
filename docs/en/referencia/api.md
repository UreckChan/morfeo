---
description: 'Use Morfeo from code: prepare, render and review videos from Node.js.'
---

# Using it from code

Everything the command line does can also be used from Node.js:

```js
import {render, guionConIA, guardarVideo, lista} from 'morfeo';

// a new video written by Claude, then off to render
const {id, video} = await guionConIA({tema: 'el origen del café', estilo: 'documental'});
guardarVideo('./guiones', id, video);

const hechos = await render({ids: [id], alProgreso: (id, p) => console.log(id, Math.round(p * 100) + '%')});
console.log(hechos); // [{id, mp4, jpg, segundos}]
```

| Function | What it does |
|---|---|
| `render({proyecto, ids, todos, log, alProgreso})` | Generates videos. Returns `[{id, mp4, jpg, segundos}]` |
| `preparar({proyecto, ids})` | Voice, music and timing only (no video) |
| `studio({proyecto, id, puerto, abrir})` | Opens the [studio](../guia/editor). Returns `{url, cerrar}` |
| `lista({proyecto})` | `[{id, titulo, hecho}]` |
| `instalar({si, whisper})` / `doctor()` | Set up or check the computer |
| `guionConIA({tema \| texto, estilo, imagenes, duracion, idioma, tono, voz})` | A video written by Claude |
| `guionSinIA(texto, {estilo})` | One scene per sentence |
| `guardarVideo(carpeta, id, video)` | Saves `<id>.json` without overwriting another |
| `defineConfig`, `defineVideo`, `defineVideos` | Autocomplete in your files |

Morfeo ships with TypeScript types, so your editor autocompletes styles, scenes, layers and options in `.mjs` files too.

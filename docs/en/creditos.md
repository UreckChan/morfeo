---
description: 'Morfeo credits: who makes it, the free software and resources it uses (with their licenses), and how to support the project.'
---

# Credits

Morfeo is **free**. It is made by [Uriel Gómez (Ureck)](https://github.com/UreckChan) and runs on donations:
if it helps you, [buy a coffee](https://buymeacoffee.com/ureck) so it can keep improving.

In your terminal, `npx morfeo creditos` shows this same list.

## Engine {#motor}

| Piece | What for | License |
|---|---|---|
| [Chrome for Testing](https://developer.chrome.com/blog/chrome-for-testing) (Chromium) | the browser that draws every frame | BSD |
| [esbuild](https://esbuild.github.io) | bundles the animation | MIT |
| [FFmpeg](https://ffmpeg.org) (via imageio-ffmpeg) | encodes the video and reads clips | LGPL/GPL; imageio-ffmpeg: BSD |
| [three.js](https://threejs.org) | 3D in the browser | MIT |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | three.js with React | MIT |
| [postprocessing](https://github.com/pmndrs/postprocessing) | image effects (focus, bloom, vignette) | Zlib |
| [React](https://react.dev) | interface | MIT |

## Voice and subtitles {#voz-y-subtitulos}

| Piece | What for | License |
|---|---|---|
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | free voices on your computer | Apache 2.0 |
| [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | runs Kokoro | MIT |
| [whisper.cpp](https://github.com/ggerganov/whisper.cpp) | timing of each word | MIT |

## Models, sounds, maps and typefaces {#modelos-sonidos-mapas-y-letras}

| Source | What | License |
|---|---|---|
| [Kenney](https://kenney.nl) | 3D models, icons and sound effects | CC0 |
| [Quaternius](https://quaternius.com) | 3D models | CC0 |
| [KayKit (Kay Lousberg)](https://kaylousberg.com) | 3D models | CC0 |
| [Poly Haven](https://polyhaven.com) | models and textures | CC0 |
| [Poly Pizza](https://poly.pizza) | 3D models (optional) | each model's own |
| [Iconify](https://iconify.design) | icons | each collection's own |
| [Natural Earth](https://www.naturalearthdata.com) | world outlines | public domain |
| [Google Fonts](https://fonts.google.com) | Montserrat, Anton, JetBrains Mono, Silkscreen and those downloaded on demand | OFL / Apache 2.0 |

The credits for the models each video uses are saved in `salida/creditos.md` and in the text for the post.
See also the [Morfeo license](/en/licencia).

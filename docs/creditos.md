---
description: 'Créditos de Morfeo: quién lo hace, el software y los recursos libres que usa (con su licencia), y cómo apoyar el proyecto.'
---

# Créditos

Morfeo es **gratis**. Lo hace [Uriel Gómez (Ureck)](https://github.com/UreckChan) y se sostiene con donaciones:
si te sirve, [invítale un café](https://buymeacoffee.com/ureck) para que siga mejorando.

En tu terminal, `npx morfeo creditos` muestra esta misma lista.

## Motor

| Pieza | Para qué | Licencia |
|---|---|---|
| [Chrome for Testing](https://developer.chrome.com/blog/chrome-for-testing) (Chromium) | navegador que dibuja cada cuadro | BSD |
| [esbuild](https://esbuild.github.io) | empaqueta la animación | MIT |
| [FFmpeg](https://ffmpeg.org) (vía imageio-ffmpeg) | codifica el video y lee clips | LGPL/GPL; imageio-ffmpeg: BSD |
| [three.js](https://threejs.org) | 3D en el navegador | MIT |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | three.js con React | MIT |
| [postprocessing](https://github.com/pmndrs/postprocessing) | efectos de imagen (foco, brillo, viñeta) | Zlib |
| [React](https://react.dev) | interfaz | MIT |

## Voz y subtítulos

| Pieza | Para qué | Licencia |
|---|---|---|
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | voces gratis en tu computadora | Apache 2.0 |
| [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) | correr Kokoro | MIT |
| [whisper.cpp](https://github.com/ggerganov/whisper.cpp) | tiempos de cada palabra | MIT |

## Modelos, sonidos, mapas y letras

| Fuente | Qué | Licencia |
|---|---|---|
| [Kenney](https://kenney.nl) | modelos 3D, íconos y efectos de sonido | CC0 |
| [Quaternius](https://quaternius.com) | modelos 3D | CC0 |
| [KayKit (Kay Lousberg)](https://kaylousberg.com) | modelos 3D | CC0 |
| [Poly Haven](https://polyhaven.com) | modelos y texturas | CC0 |
| [Poly Pizza](https://poly.pizza) | modelos 3D (opcional) | la de cada modelo |
| [Iconify](https://iconify.design) | íconos | la de cada colección |
| [Natural Earth](https://www.naturalearthdata.com) | contornos del mundo | dominio público |
| [Google Fonts](https://fonts.google.com) | Montserrat, Anton, JetBrains Mono, Silkscreen y las que bajan bajo demanda | OFL / Apache 2.0 |

Los créditos de los modelos que usa cada video quedan en `salida/creditos.md` y en el texto para publicar.
Ver también la [licencia de Morfeo](/licencia).

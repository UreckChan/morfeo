---
description: 'Instala Morfeo y crea tu primer proyecto de videos verticales animados: Node, Python, voces gratis y render en tu computadora.'
---

# Instalación con comandos

<Pide guia="empezar" />

Necesitas **Node.js 22 o más nuevo** ([nodejs.org](https://nodejs.org), versión LTS). Python también, pero el instalador
te ayuda a conseguirlo.

## 1. Crea tu proyecto

```bash
npx morfeo nuevo mi-canal
cd mi-canal
npm install
```

El proyecto trae videos de ejemplo (clásico, explicativo, 2D y 3D), tu configuración, un componente propio de
muestra, las instrucciones para tu IA (`AGENTS.md` y `CLAUDE.md`) y sus [skills](./skills) de guion, animación y 3D.

::: tip Con Claude Code o Codex
Abre la carpeta con tu IA y escribe **«Configúrame»**: instala lo que falte y te abre la página de tu estilo. Después,
**«Hazme un video sobre…»**. Ver [Del tema al reel terminado](./estudio).
:::

## 2. Prepara tu computadora (una sola vez)

```bash
npx morfeo instalar
```

Deja todo en `~/.morfeo` y lo comparten todos tus proyectos. También prueba tu tarjeta gráfica (Metal en Mac,
D3D11, Vulkan u OpenGL en Windows, Vulkan u OpenGL en Linux) y se queda con la más rápida que dibuje bien (el dibujo
por software no cuenta como tarjeta); si ninguna funciona, dibuja con el procesador, más lento pero sin problema. `npx morfeo doctor` muestra cuál usa.

| Paso | Tamaño | Qué hace |
|---|---|---|
| Python 3.10–3.13 | — | Lo busca; si falta, ofrece instalarlo (Homebrew en Mac, winget en Windows) |
| Entorno de voces | ~230 MB | Crea un entorno aislado con Kokoro, numpy, scipy y ffmpeg |
| Voces Kokoro | ~340 MB | Más de 50 voces en varios idiomas |
| Navegador de render | ~100 MB | Chrome Headless oficial en versión fija, una sola copia para todos tus proyectos |
| Whisper (opcional) | ~470 MB | Subtítulos sincronizados palabra por palabra. Se compila: en Mac pide `xcode-select --install` y `cmake` (te ofrece instalarlo con Homebrew) |

Opciones: `--si` responde que sí a todo; `--whisper` o `--sin-whisper` deciden Whisper sin preguntar.

::: tip ¿Algo falta?
`npx morfeo doctor` revisa cada pieza y te dice cómo arreglar lo que falte.
:::

## 3. Crea tu estilo

```bash
npx morfeo estilo
```

Una página con vista previa para tu nombre, siglas, colores, letra, voz, ritmo y frase de cierre. Ver
[Tu estilo](./estudio#tu-estilo).

## 4. Genera tus videos

```bash
npx morfeo render
```

Los `.mp4`, sus miniaturas, portadas y el texto del post quedan en `salida/` con el título del video como nombre. Cada video tarda de 30 segundos a 3 minutos, según tu computadora.
Si tienes tarjeta de video, prueba `npx morfeo render --gpu`.

Para revisar uno rápido antes del render final, a un tercio del tamaño:

```bash
npx morfeo animatica <id>
```

## Estructura del proyecto

```
mi-canal/
├─ morfeo.config.mjs   tu marca, estilo, voces, música, personajes…
├─ videos.mjs          videos escritos a mano
├─ guiones/            un archivo por video (aquí escribe `morfeo guion`)
├─ assets/             tus imágenes, videos y modelos 3D
├─ escenas/            tus componentes de React (opcional)
├─ .env                tus claves (ElevenLabs, OpenAI, Anthropic), nunca a git
└─ salida/             los videos terminados
```

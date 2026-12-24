---
description: 'Install Morfeo and create your first project of animated vertical videos: Node, Python, free voices and rendering on your computer.'
---

# Install with commands

<Pide guia="empezar" />

You need **Node.js 22 or newer** ([nodejs.org](https://nodejs.org), LTS version). Python too, but the installer
helps you get it.

::: info Names stay in Spanish
Morfeo was made for videos in Spanish first, so its commands, options and values are Spanish words, and so are the
words that trigger actions when the voice says them. This guide explains them in English and leaves the script examples
as they are, so you can paste them and they work.
:::

## 1. Create your project {#_1-crea-tu-proyecto}

```bash
npx morfeo nuevo mi-canal
cd mi-canal
npm install
```

The project includes sample videos (classic, explainer, 2D and 3D), your configuration, a sample custom
component, instructions for your AI (`AGENTS.md` and `CLAUDE.md`) and its [skills](./skills) for scripts, animation and 3D.

::: tip With Claude Code or Codex
Open the folder with your AI and type **“Configúrame”** (set me up): it installs whatever is missing and opens your style page. Then,
**“Hazme un video sobre…”** (make me a video about…). See [From topic to finished reel](./estudio).
:::

## 2. Prepare your computer (only once) {#_2-prepara-tu-computadora-una-sola-vez}

```bash
npx morfeo instalar
```

It puts everything in `~/.morfeo`, shared by all your projects. It also tests your graphics card (Metal on Mac,
D3D11, Vulkan or OpenGL on Windows, Vulkan or OpenGL on Linux) and keeps the fastest one that draws correctly (software
rendering doesn't count as a card); if none works, it draws with the processor, slower but without problems. `npx morfeo doctor` shows which one it uses.

| Step | Size | What it does |
|---|---|---|
| Python 3.10–3.13 | — | Looks for it; if missing, offers to install it (Homebrew on Mac, winget on Windows) |
| Voice environment | ~230 MB | Creates an isolated environment with Kokoro, numpy, scipy and ffmpeg |
| Kokoro voices | ~340 MB | More than 50 voices in several languages |
| Render browser | ~100 MB | Official Chrome Headless at a fixed version, a single copy for all your projects |
| Whisper (optional) | ~470 MB | Subtitles synced word by word. It is compiled: on Mac it needs `xcode-select --install` and `cmake` (it offers to install it with Homebrew) |

Options: `--si` answers yes to everything; `--whisper` or `--sin-whisper` decide on Whisper without asking.

::: tip Something missing?
`npx morfeo doctor` checks every piece and tells you how to fix whatever is missing.
:::

## 3. Create your style {#_3-crea-tu-estilo}

```bash
npx morfeo estilo
```

A page with a live preview for your name, initials, colors, typeface, voice, pace and closing line. See
[Your style](./estudio#tu-estilo).

## 4. Generate your videos {#_4-genera-tus-videos}

```bash
npx morfeo render
```

The `.mp4` files, their thumbnails, covers and post text end up in `salida/`, named after the video's title. Each video takes from 30 seconds to 3 minutes, depending on your computer.
If you have a graphics card, try `npx morfeo render --gpu`.

To check one quickly before the final render, at a third of the size:

```bash
npx morfeo animatica <id>
```

## Project structure {#estructura-del-proyecto}

```
mi-canal/
├─ morfeo.config.mjs   your brand, style, voices, music, characters…
├─ videos.mjs          videos written by hand
├─ guiones/            one file per video (`morfeo guion` writes here)
├─ assets/             your images, videos and 3D models
├─ escenas/            your React components (optional)
├─ .env                your keys (ElevenLabs, OpenAI, Anthropic), never in git
└─ salida/             the finished videos
```

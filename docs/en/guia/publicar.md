---
description: 'Publish every day with Morfeo: a topic calendar that never repeats, multi-part series, and a carousel with a thread taken from each video.'
---

# Many videos and results

<Pide guia="publicar" />

Making a video is already fast; the hard part is knowing what to make tomorrow and getting more out of each one. Three commands
help with that.

## Topic calendar {#calendario-de-temas}

```bash
npx morfeo calendario --dias 30
```

It creates `calendario.md` with one day per row. Each day has a **formula** (myth, survival, mystery, escalation…) and
a **place** (island, laboratory, city, cave…) that rotate, so two videos in a row don't look alike.

- Without `--ia`, the **Tema** (topic) and **Gancho** (hook) columns are left empty for your AI (Claude Code, Codex) to fill in. The
  file includes the rules: read `gustos.md`, don't repeat, and every topic needs a source.
- With `--ia` (and `ANTHROPIC_API_KEY` in `.env`), Claude suggests the topics and the first line of each one.
- It never repeats what you already made: it reads the titles in `guiones/` and, if it exists, `temas-usados.md`.
- `--desde 2026-12-01` changes the first day.

To make a given day's video, tell your AI: “Hazme el video del 2026-12-01 del calendario” (make me the calendar's video for 2026-12-01).

## Multi-part series {#series-de-varias-partes}

```bash
npx morfeo serie "la historia de las consolas portátiles" --partes 4
```

It creates `…-parte-1` to `…-parte-4` with a series structure:
- a pill at the top reading «TEMA · PARTE 2/4»;
- from part 2 on, each opens by recalling the previous one;
- each part ends asking for the next one («Escribe PARTE 3 si quieres la que sigue»), and the last one closes the series.

Without `--ia` it leaves the gaps marked in parentheses for your AI. With `--ia`, Claude first splits the topic into parts with
their own suspense and then writes each one (`--investigar` looks for facts with sources). `--voz alberto` picks the voice.

## One video, several posts {#un-video-varias-publicaciones}

```bash
npx morfeo carrusel mi-video
```

From the rendered video it takes:

- **A carousel** in `salida/<título> (carrusel)/`: up to 8 images, the cover first and then one frame per scene,
  taken right when the title lands (with the big text and the object in place). 4:5 by default for Instagram;
  `--formato 9:16` for TikTok's photo mode or Stories.
- **A thread** in `salida/<título> (hilo).txt`: the hook, the rest of the script in numbered posts of up to 270 characters
  (1/5, 2/5…), the ending and the sources. Ready for X or Threads.

## A batch from a list {#lote}

```bash
npx morfeo lote temas.csv
npx morfeo lote temas.csv --render
```

It reads a `.txt` (one topic per line), a `.csv` with `titulo,gancho,cuerpo`, a `.json` or your `calendario.md`, and creates one
script per topic, varying style, color and voice. Whatever is missing stays in parentheses for you or your AI to write;
`--render` only makes the complete ones.

Treat them as drafts: YouTube reviews the whole channel, and many nearly identical videos count against it. `npx morfeo revisar`
warns you if two of them tell the same story or open the same way.

## What works on your channel {#resultados}

```bash
npx morfeo resultados "Contenido.zip"
```

1. In YouTube Studio, go to **Analytics → Advanced mode → Content**.
2. Add the **Average percentage viewed** metric.
3. Download the file (`.zip` or `.csv`) and pass it to the command.

Morfeo matches each video with its script by title and tells you which hooks, lengths, formulas, places and styles hold viewers
best. It saves this in `resultados.json`, and `morfeo ideas` and `morfeo guion` use it from there. Everything happens on your
computer: it doesn't connect to your account.

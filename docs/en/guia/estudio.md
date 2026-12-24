---
description: 'From topic to finished reel with Morfeo and your AI: your own style, research with sources, a preview of the hook, automatic review and a cover.'
---

# From topic to finished video

<Pide guia="estudio" />

Morfeo does the full cycle: it researches, writes, shows you the hook, renders, reviews itself and hands you the
video with its cover and post text. You can do it with your AI (Claude Code or Codex) or by hand in the terminal.

## With your AI {#con-tu-ia}

Every new project includes `AGENTS.md` (and `CLAUDE.md`), the instructions for Claude Code and Codex. Open the folder
with your AI and type:

- **“Configúrame”** (set me up): it installs whatever is missing, opens your style page and asks (if you want) for your voice key.
- **“Hazme un video sobre la Fórmula 1 en México”** (make me a video about Formula 1 in Mexico): it researches every fact with its source, picks the formula, shows you the
  script for approval, then the hook already animated, renders and reviews. Nothing is published on its own.

To do it well, the AI relies on the [skills](./skills) that ship with Morfeo: script, animation, 3D and the
complete path of a video, among others.

## Your style {#tu-estilo}

```bash
npx morfeo estilo
```

It opens a page on your computer with a live preview: channel name and initials, colors, headline typeface (12 free
Google Fonts), voice (free with Kokoro, or yours from ElevenLabs), pace (calm, natural or brisk) and the closing
line. It saves `estilo.json` and from then on all your videos come out that way. A video can change anything with its
own `estilo`, `voice` or `speed`.

## Researching with sources {#investigar-con-fuentes}

```bash
npx morfeo guion "la fuga más famosa de México" --investigar
```

Claude searches the web, gathers facts with their sources and writes the script using only those facts. The sources go in
the post text. It needs `ANTHROPIC_API_KEY` in `.env`.

## Seeing the hook before anything else {#ver-el-gancho-antes-de-todo}

```bash
npx morfeo previa mi-video          # the first ~8 s, in seconds
npx morfeo previa mi-video --hasta 5
```

If it doesn't convince you, change the first line (the script includes 3 backup hooks in `hooks`, each from a different [archetype](./skills)) and try again.

## Approving without spending your paid voice {#aprobar-sin-gastar-tu-voz-de-pago}

If you use ElevenLabs or OpenAI, `previa` and `animatica` come out with a **free draft voice** (Kokoro, on your
computer): you approve the hook, the shots and the pace without spending credits, and the paid voice is only requested for the final
render. `--voz-final` makes them with your paid voice, and `npx morfeo render mi-video --borrador` outputs the complete video with
the free voice as "<título> (borrador).mp4". Change the draft voice with `vozBorrador` in `morfeo.config.mjs`.

## Approving shots and pace without waiting for the full render {#aprobar-tomas-y-ritmo-sin-esperar-el-render-completo}

```bash
npx morfeo animatica mi-video              # the whole video at 1/3 size + its contact sheet
npx morfeo render mi-video --escenas 5-6   # you fixed a shot: redo only those scenes
```

## Touch-ups by hand {#retoques-a-mano}

```bash
npx morfeo studio mi-video
```

Change the music, move or fix a text and render from the browser. See [Editing by hand in the studio](./editor).

## Automatic review {#revision-automatica}

```bash
npx morfeo revisar mi-video
npx morfeo hoja mi-video --zona
```

- **The voice said the script**: it compares what the voice really said (with Whisper) with each scene's text.
- **Safe zone**: it warns if a text or fact ends up under the TikTok, Reels or Shorts buttons. `hoja --zona` paints
  those zones in red over the video's frames.
- **Structure**: hook, pace, questions, ending and whatever is specific to the [formula](./historias).
- **What is said is seen**: it warns you if the voice says a strong action («explota», «se hunde») and nothing shows it.
- **Repeated stories**: it compares with your other scripts and warns you if two tell the same thing or open the same way.
- **Backup hooks**: it suggests leaving three in `hooks` and warns if they repeat the main one's opening.
- **“Slideshow” risk**: scenes with only the subtitle, pure text or no background. The way out is a
  [setting](./ambientes).
- **Frames** (once the MP4 exists): nearly black or blocked frames (the camera right up against a screen, a wall or an
  object), flat backgrounds, stretches of more than 3 s where nothing moves, empty strips at the edges (the image doesn't fill
  the frame), nearly empty shots where the important thing looks small and white flashes at cuts between scenes, with the exact scene and second.

Your project includes `gustos.md`: write your channel's style rules there (“always a setting as the background”, “no
emojis”) and the AI follows them in every video. How to give it your essence: [Your essence: tastes and settings](./esencia).

## Reviewing the structure {#revisar-la-estructura}

```bash
npx morfeo revisar [id]   # hook and backup hooks, pace, questions, titles and ending
npx morfeo hoja <id>      # PNG contact sheet in salida/<id>-hoja.png (--desde 8 --hasta 11)
```

The rules come from measuring short videos that perform well:
- Nobody opens with a title or logo: the subject is there from the first frame and the voice starts immediately.
- A hook in second person (“Imagine you…”, “What if your…?”) or with an impossible figure.
- Something new on screen every 2–4 s (or a cut every 2.5–5 s).
- A question before revealing the strongest fact.
- Typical length: 30–65 s.

`render` shows this advice while preparing (it doesn't stop anything); turn it off with `render: {consejos: false}` in the config.

## What it hands you {#lo-que-te-entrega}

In `salida/`, named after the video's title:

| File | What it is |
|---|---|
| `<título>.mp4` | The 1080×1920 video with voice, music, effects and subtitles |
| `<título>.jpg` | The thumbnail (a clean frame) |
| `<título> (portada).jpg` | The cover: a few huge words, the key one in a tag of your color, and your brand (short text with `portada: '…'` in the script) |
| `<título>.txt` | Title, description, tags, sources, a text ready for each network (TikTok, YouTube Shorts and Instagram Reels) and 3 backup hooks |

Each network rewards something different: TikTok, a short text with few tags; YouTube, a title and description with sources
and `#shorts`; Instagram, a longer text with more tags. If you want another text for a network, put it in the script:
`redes: {tiktok: {texto: '…', tags: ['…']}, youtube: {titulo: '…'}, instagram: {texto: '…'}}`.

## Pieces for explaining {#piezas-para-explicar}

Besides those in [layers](./capas) and [stories](./historias): `linea` (a timeline with milestones that enter on their
word), `tierra` with `acercar: 3` (the globe flies to the place) and 14 sound effects generated by Morfeo, free of
third-party rights: pop, whoosh, tick, glitch, ding, hit, keys, radio, shutter, notification, heartbeat, alarm,
clock and cash register.

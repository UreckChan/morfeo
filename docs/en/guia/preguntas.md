---
title: Frequently asked questions
description: 'What is Morfeo? A free generator of vertical videos for TikTok, YouTube Shorts and Reels that runs on your computer: use it with your AI (Claude Code, Codex) or by writing the script in code.'
head:
  - - script
    - type: application/ld+json
    - '{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is Morfeo?","acceptedAnswer":{"@type":"Answer","text":"Morfeo is a generator of animated vertical videos (TikTok, YouTube Shorts, Reels) that runs on your computer. You write the script or ask your AI for it, and Morfeo adds the voice, music, subtitles, 2D and 3D animation and the thumbnail."}},{"@type":"Question","name":"Is Morfeo free?","acceptedAnswer":{"@type":"Answer","text":"Yes. It installs from npm at no cost and the voices it ships with (Kokoro) are free too. You only pay if you choose a voice from a provider such as ElevenLabs or OpenAI."}},{"@type":"Question","name":"Do I need to know how to code?","acceptedAnswer":{"@type":"Answer","text":"No. You can ask an AI such as Claude Code or Codex for the video: each project includes instructions and guides so the AI can research the topic, write the script and render the video. If you code, you can write the scenes yourself in JavaScript."}},{"@type":"Question","name":"Which computers does it run on?","acceptedAnswer":{"@type":"Answer","text":"Windows, macOS and Linux, with Node.js 22 or newer. The Morfeo installer sets up the rest (Python, voices and browser)."}},{"@type":"Question","name":"What kind of videos does it make?","acceptedAnswer":{"@type":"Answer","text":"1080×1920 vertical videos: fun facts, stories with characters, explainers, top lists, series, biographies and more, in 2D or 3D, with 20 styles, characters built from pieces, 3D places and story formulas."}},{"@type":"Question","name":"How is it different from Remotion?","acceptedAnswer":{"@type":"Answer","text":"Since 4.0 Morfeo has its own render engine (without Remotion or its company license) and comes with everything assembled: voice, music, subtitles, styles, 3D places, characters and quality review."}}]}'
---

# Frequently asked questions

## What is Morfeo? {#¿que-es-morfeo}

A **generator of animated videos** for TikTok, YouTube Shorts, Reels and YouTube that runs on your computer.
You write the script, or ask your AI for it, and Morfeo adds the voice, music, subtitles, 2D and 3D animation and the
thumbnail. Out comes an MP4 ready to upload.

## Is it free? {#¿es-gratis}

Yes. It installs from [npm](https://www.npmjs.com/package/morfeo) at no cost and the voices it ships with (Kokoro) are
free too. You only pay if you choose a voice from a provider such as ElevenLabs or OpenAI. See the [license](/en/licencia).

## Do I need to know how to code? {#¿necesito-saber-programar}

No. You can ask an AI such as **Claude Code** or **Codex** for the video: each project includes instructions and guides
(skills) so the AI can research the topic with sources, write the script and render the video. See
[Using it with your AI](/en/guia/ia). If you code, write the scenes yourself in JavaScript ([your first video](/en/guia/primer-video)).

## Which computers does it run on? {#¿en-que-computadoras-funciona}

Windows, macOS and Linux, with Node.js 22 or newer. `npx morfeo instalar` sets up the rest (Python, voices and
browser). See [installation](/en/guia/empezar).

## What kind of videos does it make? {#¿que-tipo-de-videos-hace}

Vertical at 1080×1920 and, if you ask for it, [long and horizontal](/en/guia/largos) at 1920×1080 (also in 2K and 4K): fun facts, stories with characters, explainers, top lists, series, biographies, “a day in the
life” and more, in 2D or 3D. It has 36 [styles](/en/guia/estilos), [characters](/en/guia/personajes) built from pieces,
[3D places](/en/guia/ambientes), [62 systems that show how things work](/en/guia/como-funciona) and
[story formulas](/en/guia/historias).

## How is it different from Remotion? {#¿en-que-se-diferencia-de-remotion}

Since 4.0 Morfeo doesn't use Remotion: it has its own render engine (React and Three.js drawn in Chrome, frame by
frame, and encoded with FFmpeg), without Remotion's company license and without security warnings on install. And it
comes with everything assembled: voice, music, subtitles, styles, 3D places, characters and a quality review that warns about
blocked frames or overlapping text.

## Can I use my own voice or my brand? {#¿puedo-usar-mi-propia-voz-o-mi-marca}

Yes: ElevenLabs or OpenAI voices, your own recording, your logo, your colors and your typeface (`npx morfeo estilo`). See
[voices and music](/en/guia/voces-musica).

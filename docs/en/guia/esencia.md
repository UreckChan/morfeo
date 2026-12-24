---
description: 'Give Morfeo videos your essence: gustos.md with your rules, your style, voices, pace and formats, so every channel sounds and looks different.'
---

# Your channel’s essence

<Pide guia="esencia" />

Morfeo ships with craft guides for your AI ([skills](./skills)), but two channels made with Morfeo don't have to
look alike. What makes the videos yours lives in three places in your project:

| File | What it holds | Who changes it |
|---|---|---|
| `gustos.md` | Your rules: tone, voice, pace, formats, what you never want | You, or your AI when you correct it |
| `estilo.json` | Name, initials, colors, typeface, voice and closing line | `npx morfeo estilo` (a page with a live preview) |
| `morfeo.config.mjs` | Brand, named voices, music, custom styles, characters and components | You or your AI |

## gustos.md: your channel's rules {#gustos-md-las-reglas-de-tu-canal}

It is a text file in your project folder. Your AI reads it **before every video** and its rules **override
the skills**: if the guide says “end by asking for a comment” and your `gustos.md` says “always end with «¿ya lo
sabías?»” (did you know?), your rule wins.

Every time you correct something (“that voice is too slow”, “don't use that word”, “make the controller bigger”), your AI
offers to save it here so it doesn't happen again in the next video. Over time, the file becomes your channel's
manual.

`npx morfeo nuevo` creates it with these sections; fill them in your own way:

```md
# Channel tastes

## Who I am and what the channel is about
- Video game curiosities for people aged 15 to 30, in Mexican Spanish.

## Voice and pace
- Alternate the voices `alberto`, `fernando` and `david` between videos, in that order.
- Ritmo rápido: voz a 1.15× y sin pausas muertas entre escenas.

## My tone
- Friendly, with humor, informal. No swearing.
- Palabras que sí uso: "neta", "de volada". Palabras que no: "increíble", "en este video".

## How it looks
- Siempre un ambiente de fondo; nunca texto sobre un color liso.
- 3D objects for everything that gets named.
- Estilo `3d` para explicar cosas; `caricatura` para historias.

## Formats that work best for me
- Mito, "construiste" y "un día en la vida de…". Cierre «¿ya lo sabías?» en los explicadores.

## What I don't want
- Emojis on screen.
- Facts without a source.
```

### Three channels, three essences {#tres-canales-tres-esencias}

The same Morfeo, three different `gustos.md` files:

| Channel | What I would put in gustos.md |
|---|---|
| Video games, humor | Fast alternating voices, light slang, the `3d` style with settings, arcade sounds, the «¿ya lo sabías?» ending |
| Science for kids | A calm, warm voice, no scares, the `ilustrado` style, a single idea per video, the ending “ask your teacher” |
| Personal finance | A sober voice, figures always with a source, the `mesa` style with counters, no promises of easy money |

## estilo.json: how it looks and sounds {#estilo-json-como-se-ve-y-como-suena}

```bash
npx morfeo estilo
```

Already have a website? `npx morfeo estilo --desde https://tusitio.com` takes its colors (your brand's first) and
picks the closest headline typeface, and saves them in `estilo.json`.

`npx morfeo estilo` opens a page on your computer with a live preview: channel name and initials, colors, headline
typeface, voice, pace (calm, natural or brisk) and the closing line. It saves `estilo.json` and from then on all your videos come out that way. A
video can change anything with its own `estilo`, `voice` or `speed`.

## morfeo.config.mjs: your voices, your music and your pieces {#morfeo-config-mjs-tus-voces-tu-musica-y-tus-piezas}

### Named voices {#voces-con-nombre}

Give your voices names and use them in scripts with `voice: 'nombre'`. If you change the voice here, every video that
uses it changes, without touching the scripts.

```js
voces: {
  narrador: [['em_alex', 0.6], ['am_michael', 0.4]],   // free: a mix of Kokoro voices
  alberto: {proveedor: 'elevenlabs', voz: 'ID_DE_LA_VOZ', idioma: 'es', ajustes: {speed: 1.15}},
},
```

- `ajustes: {speed: 1.15}` speeds up the ElevenLabs voice without sounding like fast-forward (up to 1.2). A little
  acceleration makes the video more dynamic.
- To alternate several voices between videos, name them and write the rule in `gustos.md` (“alternate `a`, `b` and `c` in
  that order”): your AI picks the next one.
- The ElevenLabs key goes in `.env`, never in the script. More in [Voices and music](./voces-musica).

### Music, custom styles, characters and components {#musica-estilos-propios-personajes-y-componentes}

```js
musicas: {intro: {archivo: './musica/intro.mp3', volumen: 0.8}},
estilos: {'mi-marca': {base: 'minimal', colores: {acento: '#00E0A0'}, subtitulos: {resalte: '#00E0A0'}}},
personajes: {neto: {poses: {normal: './personajes/neto.png', feliz: './personajes/neto-feliz.png'}}},
componentes: {MundoConsola: './escenas/MundoConsola.tsx'},
```

- **Custom styles** inherit from one of Morfeo's and change colors, typefaces, subtitles or pace.
- **Characters** with poses for series that return in every chapter.
- **Components**: your own 2D or 3D worlds in React, for whatever isn't in the kit.

Everything you can put there is in [morfeo.config.mjs](../referencia/config).

## How they work together {#como-trabajan-juntos}

1. You ask your AI for a video.
2. Your AI reads `gustos.md` and the relevant skill (script, animation, 3D).
3. It writes the script with your voices, your style and your formats.
4. Morfeo renders it with your `estilo.json` and your `morfeo.config.mjs`.
5. If you correct something, your AI offers to save it in `gustos.md` for next time.

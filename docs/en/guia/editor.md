---
description: 'Morfeo studio: edit your video in the browser. Change the background music, move or rewrite text, generate the audio and render without touching the script.'
---

# Editing in the browser

<Pide guia="editor" />

```bash
npx morfeo studio mi-video
```

Open your video in the browser for the finishing touches: change the music, move a text, fix a
word and render. Everything runs on your computer.

<figure><img src="/img/v58-estudio-textos.jpg" alt="Morfeo studio: the video in the center with a title selected, its options on the right and the timeline with scenes, voice and music below" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The video in the center, what you can change on the right and the timeline below</figcaption></figure>

If the video has no audio yet, the studio offers to generate it with the draft voice, which is free. From the menu
at the top you can switch to another video in the project.

## Music {#musica}

<figure><img src="/img/v58-estudio-musica.jpg" alt="Music tab in Morfeo studio, with the generated styles, a custom song and the volume controls" loading="lazy" style="width:100%;border-radius:12px"><figcaption>A custom song that comes in after the opening and leaves before the end</figcaption></figure>

- **Choose** one of the generated tracks, **add your own song** (mp3, wav, flac or ogg) or leave the video without music. Your
  song is copied to the project's `musica/` folder. Only use music you have the right to publish.
- **Move it** by dragging the block on the timeline.
- **Trim it** by pulling its edges: it fades in and out.
- **Part of the song**: the second your file starts playing from.
- **Volume** for the whole video, or **from the scene** you are on.

When you let go, the mix is redone automatically with the voice that already existed.

## Text {#textos}

Click a text in the video and drag it. In the Textos (text) tab you can type its exact position and change what it
says; words between `*asterisks*` are highlighted.

| Text | Move | Rewrite |
|---|---|---|
| Title (`rotulo`) | Yes | Yes |
| Layers | Yes | Those made of text |
| Headline | Yes | In the script |
| Subtitles, header and series | Yes, for the whole video | In the script |

**Dejarlo como en el guion** (leave it as in the script) removes the change to that text. Signs that are part of a 3D place can't be moved from
here.

## Voice {#voz}

Generate the final voice or the draft one. If your voice comes from a paid service (ElevenLabs, OpenAI), the studio tells you
how many characters it will use and waits for your confirmation. Changing the music never costs anything: until the final voice exists,
the mix uses the draft one.

## Rendering {#renderizar}

The **Renderizar** button produces the same MP4 as `npx morfeo render`, with its progress and the option to cancel. If you
later change only the music, the scenes already drawn are reused.

## Where the changes are kept {#donde-quedan-los-cambios}

They are saved automatically in `ajustes/<id>.json`, on top of the script, and your script is not modified. `render`, `animatica` and `revisar`
use them too. To remove them all, delete that file.

Each scene adjustment is tied to its sentence: if you reorder the script, it follows. If you change the sentence, that adjustment
stops applying.

```json
{
	"musica": {"fuente": "musica/Mi canción.wav", "desde": 1.2, "hasta": 5.4},
	"escenas": {
		"0": {"dice": "El mar guarda un secreto enorme.", "rotulo": {"mover": [0, 880]}}
	}
}
```

Positions are in video pixels (1080×1920), counted from the original place.

## Keyboard {#teclado}

| Key | What it does |
|---|---|
| Space | Play or pause |
| Arrows | Move the selected text 10 px (50 with Shift) |
| Esc | Deselects the text |
| Ctrl or Cmd + Z | Undo |

## Options {#opciones}

```bash
npx morfeo studio                        # opens the project's first video
npx morfeo studio mi-video --puerto 4000
npx morfeo studio mi-video --sin-abrir   # only shows the address
```

To close it, press Ctrl + C in the terminal.

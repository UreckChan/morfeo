---
description: 'The same 3D video in another visual style: comic, pixel art, PS2, neon, hologram, ink, cut paper, pencil sketch, clay and toy. One line in the script or one variant per look from the terminal.'
---

# Looks and render quality

<Pide guia="looks" />

Everything 3D in a video (settings, custom places, 3D scenes and your components with `Lienzo3D`) can come out in another
visual style, without touching the script or the sets:

```js
export default {
	look: 'comic',
	ambiente: 'auto',
	scenes: [/* … */],
};
```

Or output the same video in several looks at once, without overwriting the original:

```bash
npx morfeo render mi-video --looks comic,pixel,neon        # "<título> (look comic).mp4", …
npx morfeo animatica mi-video --looks plastilina,juguete   # quick, for choosing
```

<figure><img src="/img/looks.jpg" alt="The same video in the 9 looks" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The same video in the 9 classic looks (left to right): comic, pixel, ps2, neon, tinta, papel, boceto, plastilina and juguete</figcaption></figure>

<figure><img src="/img/v54-holograma.jpg" alt="Hologram 3D look: controller in a showcase, gamer room and laboratory" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>look: 'holograma'</code>: a blue projection on a 3D grid with glowing cyan edges</figcaption></figure>

| `look` | What it looks like |
|---|---|
| `comic` | Flat inks, more color, black lines and halftone dots in the shadows |
| `pixel` | Pixel art: low resolution and a short palette |
| `ps2` | Old console: fine pixels, flat shading and dithering |
| `neon` | Everything dark, with only the edges lit in each piece's color |
| `holograma` | Holographic projection on a blue 3D grid with glowing cyan edges (ideal for technical explanations and science) |
| `tinta` | India ink: three washes on paper and black strokes |
| `papel` | Cut paper: flat colors with fibers and a brown outline |
| `boceto` | Pencil: white paper, graphite outline and hatching in the shadows |
| `plastilina` | Clay: matte, soft colors, dark contact shadows and shallow focus |
| `juguete` | Toy: shiny plastic and a miniature effect (blur at top and bottom) |

- Halftones, paper and dithering are fixed on screen: they don't change every frame, so the MP4 doesn't get heavier.
- Text, subtitles and 2D layers don't change: the look applies only to the 3D world.
- **Per scene**: `{say: '…', look: 'pixel'}` changes the look only in that scene (a retro opening, a memory).
  The low-resolution ones (`pixel`, `ps2`) work better this way, at specific moments, than for the whole video.
- `Lienzo3D look="pixel"` sets it in a custom component.

## Fast or detailed {#rapido-o-detallado}

<figure><img src="/img/niveles-3.jpg" alt="The same frame at the four levels" loading="lazy" style="width:60%;border-radius:12px"><figcaption>The same video at the four levels, with how long each one took (a 9 s video on an M4 Mac)</figcaption></figure>

The same script can be rendered faster or with more detail:

| Level | What it does | Time (measured, 9 s of video) |
|---|---|---|
| `rapido` | 720×1280, no shadows or post-processing. Output as "<título> (rápido).mp4" | 20 s |
| `normal` | Soft shadows, background blur, phone-like contrast and color, vignette | 34 s |
| `detallado` | Contact shadows (ambient occlusion), sharper shadows, smoother edges and finer background blur | 89 s |
| `cine` | Everything in detallado + real motion blur (4 passes offset by a quarter of a frame, blended) | 7 min 39 s |
| `ultra` | Ray tracing (like Blender Cycles): light, soft shadows, reflections and light bounces come from following rays. 16 samples per frame and a denoiser | ~2–6 s per frame |
| `rebote` | Light bounces between surfaces (a colored wall tints the floor) with contact shadows, computed on screen with WebGPU. Clean edges. Almost as fast as `normal` | ~0.1 s per frame |

```bash
npx morfeo render mi-video --nivel detallado
npx morfeo render mi-video --niveles        # all four + a comparison video in columns
```

On the video: `nivel: 'detallado'`. For all of them: `render: {nivel: 'detallado'}` in the config. What changes is the 3D
world; text and 2D layers come out the same (smaller in `rapido`).

### Polished finish {#acabado-pulido-4-4}

Every video comes out with a more careful finish, without you asking for anything:

- A change of shot every 2 or 3 seconds and a quick push-in on key words and figures.
- In 3D, the camera moves a little, as if handheld.
- Larger subtitles, up to 4 words, that don't break the sentence at “el”, “de” or “con”.
- Color without sepia tones and without edge blur (tilt-shift).
- A whoosh at every cut, and loudness evened out to −14 LUFS, the level TikTok and YouTube use.
- Less banding in gradients.

To go back to the earlier look, set `pulido: false` on the video, or `render: {pulido: false}` in the config for all of them.

### Ultra: ray tracing {#ultra-trazado-de-rayos}

`ultra` replaces the normal WebGL drawing with a ray tracer on the graphics card
([three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer), MIT). Each frame accumulates until it has
its samples before going into the video: more samples, less grain and more time.

```bash
npx morfeo render mi-video --nivel ultra --muestras 8     # to see how it looks (~2 s per frame on an M4)
npx morfeo render mi-video --nivel ultra                  # 16 samples (~2–6 s per frame)
```

It includes a **denoiser**: it removes stray bright dots and smooths the grain without erasing
edges. With it, 16 samples look like 32 without it, in half the time. Transparent things (glass, X-rays) keep
the most grain: raise the samples there. `limpiar: 5` on the video filters harder; `limpiar: false` turns it off.

Also `muestras` on the video or `render: {muestras: 64}` in the config. It suits short videos or a single scene
(`--escenas 3`): one minute of video at 30 fps is 1,800 frames. What isn't ray traced: fog, particles and
loose lines; labels, text and 2D layers come out the same as at the other levels.

### Rebote: bouncing light, fast {#rebote-luz-que-rebota-rapido}

`rebote` draws the 3D world with three.js's new renderer (WebGPU) and adds on-screen bounced light
(SSGI): walls and floor are tinted by the color of what is next to them, and corners and floor contact
darken. It is not as exact as `ultra` (it only knows about what is visible in the frame), but it takes a fraction of
a second per frame, not several seconds.

```bash
npx morfeo render mi-video --nivel rebote
```

What `rebote` leaves out: looks (`look`), background blur and ray tracing. The sky is the same
physical sky as at the other levels. Tested on Mac (Metal); not yet tested on Windows and Linux.

### Rendering again is almost free {#volver-a-renderizar-es-casi-gratis}

Each finished scene is saved in `.morfeo/cache-escenas/`. If you change a scene's text, title, shot or clip,
the next render only redraws that scene and its neighbors, and joins them to the rest at the exact frame. Without
changes, the video comes out in seconds. Turn it off with `MORFEO_SIN_CACHE=1`.

## Polished 2D {#_2d-con-acabado}

2D styles have soft light and a vignette, and some have paper or grain (`acabado: 'luz' | 'papel' | 'grano' | 'ninguno'`).
Cartoons have shading and highlights as in animation.

## X-ray, blueprint and hologram {#rayos-x-plano-y-holograma}

To “open” something and show what is inside, a scene changes the image with a sweep right on a word:

```js
{say: 'Si lo vieras por dentro, su corazón no para.', modo: 'rayosx', modoEn: 'dentro', modoHasta: 'para+0.4'}
{say: 'Así que dibujamos el plano de la cueva.', modo: 'plano', modoEn: 'plano'}
{say: 'Imagina la ciudad entera conectada.', modo: 'holograma'}
{say: 'Tus ojos mandan la imagen al cerebro.', modo: 'esquema', modoEn: 'imagen'}
```

- `rayosx`: bright cyan on black. `plano`: blueprint blue with white lines and a grid. `holograma`: translucent
  blue with a grid and scanning. `esquema`: a flat blue diagram with flowing yellow particles, to
  explain a process (how light, blood or a signal travels) in the middle of any style.
- It changes the world, the background and the layers; the title and subtitles stay the same. It works in 2D, in 3D and with your components.
- If the next scene has the same `modo`, it carries on without sweeping again. `modoHasta` returns to the normal image.
- In light styles (`3d`, `maqueta`, `explicativo`, `infografia`, `minimal`) the image is inverted so that the
  background ends up dark; `modoInvertir: true | false` forces it.
- It shines more in shots with objects than in a flat close-up.

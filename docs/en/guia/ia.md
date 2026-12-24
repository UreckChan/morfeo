---
description: 'Scripts with Claude in Morfeo: choose a formula, research every fact with its source, and AI illustrations.'
---

# AI scripts and images

<Pide guia="ia" />

Put your keys in your project's `.env` (copy `.env.example`):

```bash
ANTHROPIC_API_KEY=...   # scripts with Claude
OPENAI_API_KEY=...      # images and poses
```

## Scripts {#guiones}

```bash
npx morfeo guion "por qué el cielo es azul"
npx morfeo guion "la leyenda de la llorona" --estilo historia --duracion 50
npx morfeo guion "el día 31 de Neto" --estilo serie --tono "comedia"
npx morfeo guion --desde mi-guion.txt                 # your text, turned into scenes
npx morfeo guion --desde mi-guion.txt --sin-ia        # without AI: one scene per sentence
npx morfeo guion "la fuga más famosa" --formula misterio --investigar
```

Claude writes the whole video: varied scenes, numbers in words for the voice, highlighted key words, the
exact moment of every animation, titles (sello, paso, pixel), X-rays where it explains “from the inside”, the title, description, tags and 3 backup hooks. The result is saved in `guiones/<id>.json` so you can
review and edit it; then run `npx morfeo render <id>`.

| Option | What for |
|---|---|
| `--estilo` | Visual style (your project's by default) |
| `--formula` | Story formula (`npx morfeo formulas`): the AI follows its skeleton. Without it, it picks the one that fits best |
| `--investigar` | Looks up every fact on the web with its source before writing; the sources go in the post text |
| `--imagenes` | Asks for AI illustrations instead of emojis |
| `--duracion` | Approximate seconds |
| `--idioma` | "inglés" (English), "portugués" (Portuguese)… |
| `--tono` | "humor", "misterio" (mystery), "serio" (serious)… |
| `--voz`, `--id` | Video voice and id |

## Images {#imagenes}

You can ask the AI for any image or background:

```js
{tipo: 'imagen', generar: 'un oso pardo de frente', ancho: 600}
fondo: {tipo: 'imagen', generar: 'un bosque al atardecer'}
```

To give them all the same graphic line, in `morfeo.config.mjs`:

```js
imagenes: {proveedor: 'openai', estilo: 'ilustración plana, colores cálidos, contornos suaves', calidad: 'medium'},
```

Each image is generated only once (cached) and stored in `assets/ia/`. Objects come out with a transparent background and
backgrounds in vertical format. With `proveedor: async (prompt) => ruta` you can use any other service.

## Character poses {#poses-de-personajes}

See [Series and characters](./series#poses-con-ia).

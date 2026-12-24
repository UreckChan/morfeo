---
description: 'All Morfeo commands: nuevo, instalar, estilo, nuevo-video, guion, previa, render, revisar, hoja and more.'
---

# Commands

<Pide guia="cli" />

```bash
npx morfeo <comando> [opciones]
```

| Command | What it does |
|---|---|
| `nuevo <carpeta>` | Creates a project with sample videos |
| `nuevo-video <id>` | Creates a video from a base that already renders. `--formato horizontal --formula como-funciona` starts a [long one in chapters](../guia/largos). `--look 2d`, `3d`, `serie`, `mito`, `escalada`, `biografia` or `construiste` (or `--formula`) |
| `ideas "tema"` / `ideas <id>` | Which tools suit each scene, starting with the ones you haven't used recently, plus one made-to-measure scene |
| `capacidades [familia]` | Everything you can use, by intent; with a family, the details with examples. `capacidades video` (voice, music, format, brand, series and publishing), `capacidades buscar "…"`, `capacidades ver balanza museo` (an image of how they look), `--formato horizontal`, `--json` |
| `sistemas [id]` | What can be explained [from the inside](../guia/como-funciona); with an id, its parts, steps, faults and sources |
| `shorts <id>` | Vertical shorts from a [long video](../guia/largos#shorts-del-mismo-video). `--proponer` looks for sections that make sense on their own |
| `unir a b c --nombre x` | Joins shorts into a long horizontal video, one chapter for each |
| `limpiar` | Says what can be deleted (tests and old cache) and how much it frees up; asks first. `--borrar 1,3`, `--todo` |
| `formulas` | Lists the story formulas with a sample hook |
| `serie iniciar "Nombre"` / `estado` / `voto <n>` / `terminar` | Interactive series: each part ends in a choice and waits for the vote (`--nota "61% en comentarios"`); `terminar` archives it in `series/` |
| `costo [ids]` | How many paid voice characters the render would use (what is cached doesn't count). In `render`, `--tope 2000` stops it if it goes over |
| `perfil "descripción"` | AI profile picture for the account (`perfil.png`; needs `OPENAI_API_KEY` or your image provider) |
| `calendario` | `calendario.md` with one topic per day: rotating formula and place, without repeating what's done. `--dias 30`, `--desde 2026-12-01`, `--ia` (Claude suggests the topics) |
| `serie "tema"` | Several linked videos (`--partes 4`), each opening by recalling the previous one and ending by asking for the next. `--ia`, `--investigar`, `--voz` |
| `carrusel <id>` | From the finished video: an image carousel of the key moments (`--formato 9:16`, `--max 8`) and a thread for X/Threads |
| `plantillas [buscar "x"]` | Your [element library](../guia/elementos-propios) (places, pieces, sets, characters, layers). `--tipo ambiente` |
| `plantilla nueva <tipo> <nombre>` | Creates a [custom piece](../guia/elementos-propios#empezar-una-pieza-con-plantilla-nueva) that already works: `escena` (`--base juego`, `transforma`, `corte` or `libre`), `lugar`, `pieza`, `escenario`, `pantalla`, `rotulo` or `prenda` |
| `plantilla revisar <nombre>` | A sheet of your piece in vertical and horizontal, with what to fix before using it |
| `plantilla guardar <nombre>` | Saves a project element to the library: `--palabras "a, b"`, `--descripcion`, `--vista imagen.png`, `--como otro-nombre`, `--reemplazar` |
| `plantilla usar <nombre>` | Copies one from the library into the project to change it, and registers it in `morfeo.config.mjs` |
| `plantilla editar <nombre>` | Saves a copy and says which file to change; `plantilla deshacer <nombre>` brings it back |
| `plantilla variante <base> <nueva>` | Another version with its own name (at night, in ruins…); the original doesn't change |
| `skills` | Installs or updates the [guides for your AI](../guia/skills) in `.claude/skills/` and `.agents/skills/`, and Morfeo's part of your `AGENTS.md` (`--lista` only lists them) |
| `clonar <video.mp4>` | Measures a video you like (cuts, color, text, voice, place, time and protagonist) and turns it into a style (`estilos/<nombre>.json`), a draft script with its pace and place, and a report. It only keeps measurements: nothing from the original video. `--nombre mi-clon`, `--sin-voz`. See [Cloning a style](../guia/estilos#clonar-el-estilo-de-un-video) |
| `ajustar <id>` | How closely the finished video matches its style (0–100) and the color grade that would bring it closer; saves it for the next videos in that style. It also happens automatically at the end of `render` or `animatica`. See [Letting the style learn](../guia/estilos#que-el-estilo-aprenda-con-cada-video) |
| `aprobar <id>` / `rechazar <id>` | Your vote: approving makes that video a reference for its style and locks its grade; rejecting stops using what was learned from it |
| `estilo` | Opens the page to create your style (saves `estilo.json`). `--desde https://tusitio.com` takes the colors and typeface from your website |
| `musica` | Copyright-free [famous music](../guia/voces-musica#musica-famosa): `musica buscar "persecución"`, `musica oir <nombre>` |
| `voces` | The free voices; `--elevenlabs` lists the most used Spanish ones in its library with their IDs (`--acento mexicano`, `--genero mujer`, `--muestras 5` generates a sample of each; `--tono nervioso`, `--edad joven`, `--uso personajes`, `--buscar "texto"`, `--detalle`) |
| `previa <id>` | Just the hook (~8 s) for approval, with the free draft voice. `--hasta 5`, `--voz-final` |
| `studio [id]` | Browser editor: music, audio, text and rendering. `--puerto 4000`, `--sin-abrir`. See [Editing by hand in the studio](../guia/editor) |
| `animatica <id>` | The whole video at 1/3 size (faster) and its sheet, with the free draft voice, to approve shots and pace before the final render. `--voz-final` |
| `instalar` | Sets up the computer: Python, voices, browser and Whisper (optional). `--si`, `--whisper`, `--sin-whisper` |
| `doctor` | Checks what is installed and what is missing |
| `lista` | Shows the project's videos and which ones are already done |
| `render [id...]` | Generates the missing ones, or the ones you name. `--todos` regenerates them all, `--gpu` uses the graphics card, `--solo-fallidos` retries the ones that failed in the last batch, `--cambiados` redoes only the videos whose script or components changed since their last render, `--revisar` outputs the sheet and reviews each video when done, `--escenas 5-7` only those scenes (to fix a shot), `--capitulo 2` only that chapter, `--continuar` resumes an interrupted render, `--2k` and `--4k` give more pixels, `--borrador` does it with the free draft voice. `--looks comic,pixel,neon` outputs one variant per [look](../guia/looks) (also in `animatica`). `--nivel rapido\|normal\|detallado\|cine\|ultra` and `--niveles` ([levels](../guia/looks#rapido-o-detallado)); `--muestras 8` the passes per frame at the `ultra` level. Scenes that didn't change come from the cache (`MORFEO_SIN_CACHE=1` turns it off). |
| `render … --modo <m>` | For that run only: `cantidad` (Full HD at 30 fps, no shadows or post-processing), `balanceado` or `cine`. `--perfil <nombre>` uses one of the `perfiles` in `morfeo.config.mjs` |
| `lote <archivo>` | Creates one script per topic from `.txt`, `.csv` (`titulo,gancho,cuerpo`), `.json` or `calendario.md`, varying style, color and voice. Whatever is missing is left in parentheses. `--limite 5`, `--rotar-voces`, `--render` (only the complete ones) |
| `resultados <archivo>` | Reads the `.zip` or `.csv` that YouTube Studio exports and tells you what holds viewers best on your channel. See [What works on your channel](../guia/publicar#resultados) |
| `mcp-server` | Morfeo as tools for your agent (Claude Code, Codex, Antigravity): search pieces, review scripts, view sheets, render scenes |
| `revisar [id...]` | Reviews the structure (hook, pace, questions, titles, ending), the voice, the safe zone, the “slideshow” risk and, if the MP4 exists, black, blocked, flat or still frames. `--sin-cuadros` skips the latter. See [Structure](../guia/estudio#revisar-la-estructura) |
| `hoja <id>` | PNG contact sheet to review a video at a glance. `--desde 8 --hasta 11`, `--cols 5 --filas 3`, `--zona` (areas covered by the apps) |
| `guion "tema"` | Claude writes a video. `--formula serie` follows a formula; `--investigar` looks up each fact with its source. See [Scripts](../guia/ia#guiones) |
| `guion --desde f.txt` | Turns your script into scenes (`--sin-ia`: one scene per sentence) |
| `estilos` | Lists the visual styles |
| `recursos temas` | Dictionary of 2D/3D objects by theme |
| `recursos buscar "x"` | Searches for an object: `--3d`, `--realista`, `--2d --variante clay` |
| `ayuda`, `-v` | Help and version |

They all accept `--proyecto <carpeta>` to work with a project that isn't in the current folder.

## What gets generated {#que-se-genera}

```
salida/
├─ cafe.mp4        the video (1080×1920 at 60 fps, or 1920×1080 at 30 fps; H.264)
├─ cafe.jpg        the thumbnail
└─ resumen.json    title, file and duration of each video
.morfeo/           trabajo interno (voz, mezcla, caché): no lo subas a git
```

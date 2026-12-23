---
description: 'Morfeo version history: what each version published on npm brings.'
outline: [2, 2]
---

# Version history

Every version published on npm, from the newest to the first. To update a project:

```bash
npm install morfeo@latest
```

<div class="historial-lista">
<Versiones enlaces="misma" />
</div>

## 7.4.0 {#v7-4-0}

<p class="fecha-version">December 23, 2026</p>

A review of every 3D place and title, one by one:

- **Matches seen up close:** in a live match the camera follows whoever has the play (soccer, basketball, baseball, tennis, American football, racing, skate, swimming and the universal stadium). Shots used to be fixed and far away: tiny players and a lot of grass. `plano: 'partido'`, `'general'` and the place's own shots give three different views. [See how](/en/guia/en-accion#como-se-graba-un-partido).
- **Stadiums with color:** a blue and purple night sky instead of black, colored stands, defined shadows and a crowd behind the hoops too. Cinematic lights (`dramatica`, `contraluz`…) no longer turn the whole stadium off.
- **Cleaner places:** no gray veil darkening the top, smooth walls and floors, livelier colors and blue nights. Light beams fade out (they looked like triangles) and the campfire has flames and sparks, without rock-like smoke.
- **The person, bigger:** when a place is shown in `general` without you asking for it, the camera moves in until the person is clearly visible.
- **Titles that are always readable:** the letters and the highlighted word change color depending on their background, in light styles too. Subtitles do the same on light backgrounds (`cultural`, `maqueta`). In vertical, `cine` no longer adds black bars.
- **Toy-like characters:** `estilo: 'muneco'` on the person gives clay-like figures with a big head and doll eyes. There is also a `llorando` (crying) expression.
- **Grandma's house:** four places that are the same house (`casa-abuela`, `-recamara`, `-pasillo`, `-fachada`).
- **Live screen:** the phone or camcorder in the hand shows what its lens really sees (normal, night vision or VHS), and a figure with
  `soloCamara` only appears on that screen.
- **`revisar` knows about framing:** it warns about signs over the subject, too much text at once, empty places, courts without `partido` or `jugada`, hand-placed scoreboards, stacked dark lights and too many looks.
- **The render warns about overlapping texts:** it measures what is on screen in each scene and says what is covered, and by how many pixels to separate it.
- **Guides for the AI:** `morfeo-3d` starts with the recipe that works and how to ask for sports.
- **Fixes:** the batter no longer jumps back to home plate mid-run, and tennis players don't jump from side to side; a library template no longer
  breaks the project because it can't find `react`; the speaker's name and the channel mark no longer overlap the HUD clock, and `capitulo`
  has its own background.

## 7.3.2 {#v7-3-2}

<p class="fecha-version">December 23, 2026</p>

A deep review of what versions 7.1 to 7.3 brought, running the real commands:

- **Options that were ignored:** `--modo`, `--perfil`, `--fps`, `--limite` and `--calidad` now work separated by a space (`--modo cantidad`). They used to work only with `=`: `render mi-video --modo cantidad` answered that the video “cantidad” didn't exist, and `lote` and `nuevo-video` ignored them.
- **`--modo cantidad` delivers Full HD (1080×1920).** It came out at 720×1280 without warning. For a quick 720p test there is still `--nivel rapido`.
- **`--modo` and `--perfil` win for that run** over what is written in the video. `balanceado` and `cine` respect the project's fps. The style each video gets in a profile depends on its name: adding a video no longer changes the look of the others.
- **`morfeo lote` reads `calendario.md` by columns** (it used to create videos called “jueves” or on topics already done). Each scene has a place, the body is split into one idea per scene, and whatever is missing stays in parentheses for you to write: it no longer invents the same filler text for all of them, and `--render` skips the incomplete ones.
- **MCP server:** `ver_lamina` and `hoja_contacto` deliver the image (and `capacidades ver` no longer fails in a project with the initial style), `render_escena` no longer mixes its progress with the protocol's messages, and renders run one at a time.
- **Catalog:** the examples can be pasted as is, search understands intentions («ver algo por dentro», see something inside; «casa embrujada», haunted house) and the studio's cards are no longer cut off.
- **Choreographies:** the debate has chairs; the judge sits behind a hollow bench and strikes with the gavel in hand on its base; whoever speaks moves their hands; people no longer come out identical. There is a new tool, `sostiene: 'mazo'`, and the hammer is gripped facing forward instead of being stuck in the forearm.
- **Body systems:** the glass body also stands out on light backgrounds, and in horizontal the labels no longer cover the channel name.
- **Contrast in `morfeo revisar`:** it measures the line where the subtitle really goes, according to the style and format. The 7.3.0 version looked at another area and almost never warned.
- **Video background:** `desde` respects the seconds at 30 fps too.
- **Scripts with Claude:** the default model is `claude-opus-5-6` (change it with `MORFEO_MODELO_GUION`). If the model doesn't exist or the optional dependency is missing, the message says what to do, also in `calendario --ia` and `serie --ia`.

## 7.3.1 {#v7-3-1}

<p class="fecha-version">December 23, 2026</p>

Fixes after live tests of 7.3.0:

- **Style rotation (`--estilo rapidos` / `rotar` and `morfeo lote`):** automatically excludes the classic `datos-curiosos` style so that every script generated with `mundo` or `capas` validates the first time.
- **`revisar_guion` by `id` in `morfeo mcp-server`:** avoids false warnings about normalized internal fields (such as `gradoAuto`) when reviewing videos already loaded from the project.

## 7.3.0 {#v7-3-0}

<p class="fecha-version">December 23, 2026</p>

Native agent ecosystem (MCP server), Visual Explorer in Morfeo Studio 2.0 and automatic contrast audit:

- **Official Morfeo MCP server (`npx morfeo mcp-server`):** a JSON-RPC 2.0 server over stdio with no external dependencies, ready to connect directly to Antigravity, Claude Code and Codex. It exposes 8 native tools:
  - `buscar_piezas` (searches 3D pieces, places, systems, styles, choreographies and layers with ready-made snippets)
  - `listar_sistemas` (the 62 systems seen from the inside with their parts, flows and processes)
  - `listar_estilos` (the 36 styles with a speed badge and a `solo_rapidos` filter)
  - `revisar_guion` (structure, safe-zone and field validation)
  - `estimar_costo` (exact calculation of voice characters minus the cache)
  - `ver_lamina` (card and base64 PNG of the piece/place/system directly for the agent)
  - `hoja_contacto` (delivers the MP4's PNG contact sheet for visual inspection)
  - `render_escena` (quick render of a specific range of scenes)
- **Morfeo Studio 2.0 — Interactive Visual Explorer:** a new **Catálogo** tab inside `morfeo studio` connected to `GET /api/catalogo`, with real-time search and category filters (`Estilos`, `Sistemas`, `Piezas`, `Lugares`, `Coreos`, `Capas`), speed badges (`⚡ 2D turbo`, `◆ 3D`, `★ 3D cine`) and a **Copiar** button to take any snippet to the script in 1 click.
- **Automatic visual contrast audit (`morfeo revisar`):** `revisarCuadros` now inspects the subtitle area on the MP4's real frames (fixed in 7.3.2).

## 7.2.0 {#v7-2-0}

<p class="fecha-version">December 23, 2026</p>

Bulk batch engine with anti-repetition rotation, hardware acceleration in FFmpeg, a hybrid AI B-roll workflow, looping Shorts 2.0 and choreographed 3D scenes:

- **High-volume batch engine (`npx morfeo lote <archivo>`):** reads topic lists from `.txt`, `.csv`, `.json` or `calendario.md` and creates all the scripts ready to render, automatically rotating styles (prioritizing the 2D turbo ones in `--modo cantidad`), color grades, title styles and free voices (`--rotar-voces`) to produce at scale without repeating templates. With `--render` it renders them in a chain and saves a manifest in `.morfeo/lote-resumen.json`.
- **Automatic hardware encoding in FFmpeg + frame skipping:** our own engine now automatically detects `h264_videotoolbox` (Apple Silicon), `h264_nvenc` (NVIDIA), `h264_amf` (AMD) or `h264_qsv` (Intel), with a transparent fallback to `libx264` on the CPU (controlled with `MORFEO_CODIFICADOR=cpu|auto`). Also, in `cantidad` mode and in static 2D scenes/chapter cards it reuses identical frames without capturing them again in Chrome.
- **Built-in benchmark (`npx morfeo doctor --rendimiento`):** shows the available accelerated encoder and runs a 60-frame `1080×1920` test reporting real fps and estimated time per minute.
- **Hybrid workflow with B-roll / generative AI clips:** the `{tipo: 'video'}` layer and background now support color matching (`grado`), cinematic movement (`kenBurns`, `zoom`), a dark veil (`oscurecer`), smart cropping (`posicion`, `pantallaCompleta`), blend mode (`mezcla`), mirroring and a top label (`etiqueta`) to combine clips from Veo, Kling, Runway or stock with Morfeo's exact data and subtitles.
- **Derived Shorts 2.0 (`bucle` + suggested hook):** `morfeo shorts <id> --proponer --bucle` suggests a 2–3 s hook and a viral looping ending (`bucle: true` or your own bridge sentence) while keeping the cost of the long video's already generated voice at zero.
- **6 choreographed 3D scenes in `morfeo/kit`:** `CoreoPersecucion`, `CoreoCaida`, `CoreoDebateMesa`, `CoreoEntrevista`, `CoreoJuicio` and `CoreoRecorridoMapa` with real physical movement of characters and objects.
- **Lighter installation:** `@anthropic-ai/sdk` and `xatlas-web` move to `optionalDependencies`.

## 7.1.0 {#v7-1-0}

<p class="fecha-version">December 23, 2026</p>

Production profiles (quality vs. quantity), native 16:9 covers, 2D/3D improvements and automatic mechanical foley:

- **Production modes (`--modo cantidad | balanceado | cine`):** you can now decide whether to prioritize fast volume or maximum finish from `morfeo.config.mjs` (`render.modo`), per video (`modo: 'cantidad'`), or directly in the CLI (`npx morfeo render <id> --modo cantidad`). The `cantidad` mode (`rapido`) uses 30 fps, the fast level and light compression; `cine` (`estudio`) turns on maximum detail and high quality; if you ask for nothing, the usual values stay (60 fps vertical / 30 fps horizontal).
- **Reusable profiles and style rotation (`perfiles`):** define complete configurations in `morfeo.config.mjs` (such as `volumen`, `documental` or `diario`) with a mode, format, voice and a list of `estilos: [...]` that rotates automatically between videos so the same look isn't repeated.
- **New options in `morfeo nuevo-video` and `morfeo estilos`:**
  - `npx morfeo nuevo-video <id> --tipo noticia --modo cantidad --estilo rapidos --voz gratis --fps 30` (11 preset types: `short`, `largo`, `explica`, `historia`, `terror`, `top`, `versus`, `noticia`, `deportes`, `plataformas`, `tutorial`).
  - `npx morfeo estilos --rapidos` filters the fastest 2D styles without WebGL for volume production, and `morfeo estilos` shows speed badges (`⚡ 2D turbo`, `◆ 3D`, `★ 3D cine`).
- **Native 16:9 covers for YouTube:** two new styles (`documental-16x9` and `explica-16x9`) with an asymmetric side composition that leave the 3D subject or system clear on the right and are chosen automatically in horizontal videos.
- **Visual leap in 3D and 2D:**
  - Anatomical silhouette in translucent glass on the human body systems (`Tronco`, `Circulacion`, `Digestion`) so the organs stand out cleanly.
  - A more natural 3D resting pose with comfortable arm separation and subtle vertical breathing.
  - New `cuerpo: 'organico'` silhouette in 2D and 3D with soft editorial outlines.
- **Automatic mechanical foley + broadcast auto-ducking:** `sistema` layers now trigger discreet mechanical effects when opening into an exploded view/cutaway, going through steps or failing (turn off with `foley: false`), and the music mix uses a smoothed broadcast-style envelope that drops 65% when someone speaks and comes back without steps in the pauses.

## 7.0.1 {#v7-0-1}

<p class="fecha-version">December 23, 2026</p>

Fixes after the launch of 7.0.0:

- **`morfeo miniatura` / `portada` respects `portadaFondo`:** when regenerating the thumbnail or quick cover, the scene set in `portadaFondo` is now used, as in the full render (unless you give `--en` or `--escena`).
- **Readable brand in dark horizontal videos:** the channel name in the corner now detects global settings (`mundo` and `lugares`) and is painted white with a strong shadow instead of black.
- **Cleaner 2D diagrams (`sistema`):** flow arrows and particles now go behind the labels, and the text has a subtle dark halo so no line cuts through the letters.
- **More comfortable subtitles in 16:9:** `pop` subtitles in horizontal use a more proportional size, a wider usable margin to fit on a single line and better contrast on upcoming words (vertical doesn't change).
- **Default model in `morfeo guion`:** fixed the Anthropic model identifier (`claude-sonnet-4-6`, customizable with `MORFEO_MODELO_GUION`).

## 7.0.0 {#v7-0-0}

<p class="fecha-version">December 23, 2026</p>

Horizontal and long videos, things seen from the inside and rebuilt characters. Vertical and short is still the default:

<figure><img src="/img/v7-horizontal.jpg" alt="Frames from horizontal videos made with Morfeo 7" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Horizontal 1920×1080 videos</figcaption></figure>

- **[Horizontal and long](/en/guia/largos):** `formato: 'horizontal'`, chapters, 11 formulas for long stories and `.srt` and `.vtt` subtitles. Every style works in both formats.
- **Shorts from the same video:** `npx morfeo shorts <id>` produces them in vertical, and the voice already made isn't paid for again. `npx morfeo unir a b c` does the opposite.
- **2K and 4K:** `--2k`, `--4k` or `render.resolucion`. The default is still Full HD.
- **30 or 60 fps** in any video: 60 in vertical and 30 in horizontal if you don't say anything.
- **[62 things from the inside](/en/guia/como-funciona):** computing, appliances, video games, mechanics and the human body, with parts, flows, cutaway, X-ray, exploded view and diagram.
- **[New people](/en/guia/personajes):** natural proportions, 24 templates, 8 feature sets, more eyes, eyebrows, beards, bodies, hairstyles and tattoos, 84 outfits and 54 animals. In 2D, with volume and no black outline.
- **[251 life-size pieces](/en/guia/recursos#_251-piezas-a-tamano-real):** objects rest on the floor or the table and no longer spin on their own.
- **Nobody floats or goes through things:** whoever sits has a seat and whoever stands has a floor, in every place with people.
- **Five new styles:** `grabado`, `archivo`, `acuarela`, `manual` and `radiografia`. That makes 36.
- **Two new skills** for your AI, `morfeo-explica` and `morfeo-largo`, and `capacidades ver` so it can look at the pieces before choosing.
- **[Your own designs reviewed](/en/guia/elementos-propios):** `plantilla revisar` draws your piece and says what to fix.
- **Fixed:** the `cinta` title showed the asterisks.

**When updating:** videos look different because the default character changed. To continue a series with the earlier one, use
`persona: {estilo: 'redondo'}` in 3D and `trazo: 'tinta'` on the `caricatura` layer.

## 6.2.0 {#v6-2-0}

<p class="fecha-version">December 17, 2026</p>

Stories about video games, heroes and monsters, in 3D and 2D:

<figure><img src="/img/v62-niveles-poderes.jpg" alt="Platform levels in 3D and 2D, a giant werewolf, drawn monsters and an angel transformation" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Levels, powers, transformations and 2D monsters</figcaption></figure>

- **Platform levels:** the `mundo-plataformas` setting in 3D and the `plataformas` layer in 2D. There are 8 themes, 14 platforms, 8 traps, 12 objects and enemies. They build themselves or use your `piezas`, and the character reaches the goal or falls.
- **14 powers:** `poder: 'rayo'` on the scene (3D) or the `poder` layer (2D). In 3D they start when the voice says them, make their own sound and choose a full-body shot.
- **11 transformations:** `transformacion: 'gigante'` on the scene or the `transformacion` layer. In 3D they continue in that person's following scenes.
- **All 23 monsters in 2D:** the `monstruo2d` layer.
- **Game objects in any 3D place:** chests, flags or traps with `piezas` on the setting.
- **For your AI:** everything is in `morfeo ideas` and `morfeo capacidades`, with a new guide inside the skills.

Examples to copy: [Levels, powers and transformations](/en/guia/niveles-y-poderes).

## 6.1.0 {#v6-1-0}

<p class="fecha-version">December 16, 2026</p>

A leap in visual quality, smoothness and real 3D choreography from the first try:

- **Real procedural PBR textures** (`map` + `roughnessMap` + `bumpMap`): damp Backrooms wallpaper with a geometric pattern and stains, wet carpet with reflective puddles, acoustic ceiling tiles with a grid and leaks, cracked concrete, dark aged wallpaper, dirty pleated fabric and soft volumetric light beams.
- **More organic, animated 3D monsters:** `entidadBackrooms` with a spine/ribs made of cables, inverted knees, claws and a stalking gait; `espectro` with 8 waving shroud strips, skeletal arms and a hooded skull; a hunched humanoid `sonrisaOscura` with claws and 15 sharp teeth; `llorona` and `parca` with layered PBR fabric and a real contact shadow.
- **Flashlight always facing forward and better materials:** `Persona3D` automatically compensates the `linterna` wrist to point where the character is looking in any action (walking, running, standing or lighting the way) with an additive double-cone beam and a point light; a sealed `hazmat` helmet with a reflective visor; living dust, real shadows and organic handheld camera sway (`mano`).
- **Ready-made cinematic pieces in `morfeo/kit` + real movement in `figuras`:** new exported pieces for multi-act scenes (`PuertaSalida3D` with a lit `EXIT` sign, `PuertaSeguridad3D` with a closer, sliding metal bolt and peephole, `MonitorApagon3D` with a CRT collapse from a white line to a black screen, `TunelCaida3D` for vertical free fall, plus `Monstruo3D` and `Animal3D`); and trajectories/behaviors in `figuras` (`hastaPos`, `comportamiento: 'acechar' | 'perseguir' | 'abalanzar' | 'parpadeo-acerca' | 'cruzar'`).
- **Exact sync with the voice and a smarter review:** every custom component now receives `progreso` (the scene's exact `0..1`) along with `dur` and `cuando('palabra')`; `morfeo revisar` warns if a `mirilla` fixed at `en: 0` would cover earlier or later actions narrated in the scene; and the skills (`morfeo-3d`, `morfeo-animacion`, `morfeo-video`) guide the AI from the start on 3D orientation, chases, falls and multi-act scenes.

## 6.0.0 {#v6-0-0}

<p class="fecha-version">December 16, 2026</p>

A major release dedicated to **Horror, Urban Legends and Suspense** for Shorts, TikTok and Reels:

<figure><img src="/img/v60-terror.jpg" alt="Morfeo 6.0.0: Backrooms with a hazmat suit and VHS, La Llorona and the Charro Negro on the river bridge with Bodycam, Cemetery with the Plague Doctor and Grim Reaper in night vision, and Dark Hallway with a Sinister Clown seen through a peephole" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New in 6.0.0: horror sets (Backrooms, River Bridge, Cemetery, Dark Hallway), new 3D monsters, horror masks/suits and viral cameras (VHS, Bodycam, Night Vision and Peephole)</figcaption></figure>

- **23 3D monsters (+13 new) and 8 horror actions:**
  - Latin American legends: `llorona`, `charroNegro`, `silbon`, `duende` and `brujaFuego`.
  - Viral and classic entities: `sonrisaOscura`, `entidadBackrooms`, `munecaPoseida`, `payasoSiniestro`, `doctorPeste`, `espectro`, `parca` and `aranaGigante`.
  - Suspense body actions: `acechar`, `susto`, `cabeza-torcida`, `temblar`, `alumbrar`, `flotar`, `mirar-atras` and `esconderse`.
- **Horror wardrobe, masks, features and props:**
  - 9 masks and headpieces: `mascara-peste`, `mascara-hockey`, `mascara-calavera`, `mascara-gas`, `mascara-sonrisa`, `mascara-payaso`, `capucha-oscura`, `velo-rasgado` and `cuernos`.
  - 6 torsos (`hazmat`, `bata-hospital`, `tunica-culto`, `ropa-rasgada`, `camisa-fuerza`, `vestido-antiguo`) and 9 ready-made outfits (`hazmat`, `cultista`, `paciente`, `slasher`, `exorcista`, `sobreviviente`, `noviafantasma`, `doctorpeste`, `medium`).
  - Horror eyes (`huecos`, `blancos`, `sangre`), skin tones (`cadaver`, `ceniza`) and 12 handheld objects: `linterna` (with a 3D light beam), `vela`, `farol`, `crucifijo`, `hacha`, `guadana`, `globo-rojo`, `craneo`, `cinta-vhs`, `camara-mano`, `radio` and `muneca`.
- **6 3D horror and suspense sets** (with automatic detection by voice and dedicated audio beds): `backrooms`, `pasillo-oscuro`, `panteon`, `casa-abandonada`, `sotano` and `puente-rio`.
- **4 full-screen viral camera layers:** `bodycam` (Axon police tactical HUD), `vhs-cam` (1998 camcorder with tracking and scanlines), `vision-nocturna` (green NVG infrared viewer) and `mirilla` (circular door mask).
- **9 synthesized horror sound effects** ready without external downloads: `riser`, `stinger`, `estatica-vhs`, `golpe-puerta`, `crujido`, `silbido-siniestro`, `campana-funebre`, `zumbido-fluorescente` and `viento-nocturno`.
- **New thumbnail and cover engine (8 styles + quick command):**
  - 8 professional designs that adapt automatically to the video's style (or with `portada: {texto, estilo, etiqueta, pie, acento, posicion, zoom, marca}` / `portadaEstilo`): `viral`, `terror`, `cine`, `versus`, `roblox`, `expediente`, `editorial` and `limpia`.
  - Typography in the lower third inside the 3:4 crop of TikTok/Shorts/Reels (without covering faces or monsters), balanced lines with no orphan words, a smart zoom that never cuts camera overlays and respect for `tema: {marca: 'ninguna'}`.
  - New quick command **`npx morfeo miniatura <id>`** (alias `portada`) to regenerate only the thumbnail and cover in ~3 seconds without rendering the video again or spending voice (`--estilo`, `--texto`, `--etiqueta`, `--pie`, `--en`, `--escena`, `--salida`).

<figure><img src="/img/v60-portadas.jpg" alt="Morfeo 6.0.0: 4 styles from the new cover engine (terror, expediente, cine and viral) with labels, footers and a clear subject at the top" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New cover engine in 6.0.0: terror, expediente, cine and viral styles generated in seconds with morfeo portada</figcaption></figure>

## 5.9.0 {#v5-9-0}

<p class="fecha-version">December 15, 2026</p>

Your AI knows everything Morfeo includes, creates what is missing, and videos come out more polished.

- **Ideas for each story:** `npx morfeo ideas "tema"` (or `ideas <id>` with the script written) proposes, scene by scene,
  which tools suit what the voice says. It prioritizes what you haven't used in your latest videos and always
  suggests one custom-made scene.
- **Catalog by intention:** `npx morfeo capacidades` answers "mostrar una cifra" (show a figure) or "ver algo por dentro" (see something inside); with a family
  (`capacidades lugar`) or `capacidades buscar "…"` it gives the detail with examples ready to paste.
- **Custom pieces that already work:** `npx morfeo plantilla nueva escena MiEscena` leaves a scene registered and animated. There are
  also bases for a place, piece, 2D set, screen, title and garment, and a
  [finishing kit](/en/guia/elementos-propios#empezar-una-pieza-con-plantilla-nueva).
- **Famous copyright-free music:** pieces such as *Can-can*, *In the Hall of the Mountain King* or *The Entertainer* with
  `music: 'famosa:can-can'`. The ones that require credit are off by default. See [Famous music](/en/guia/voces-musica#musica-famosa).
- **Far fewer collisions:** whoever walks goes around the others, two people no longer share a seat and decorations make
  room for the scene's object.
- **`revisar` helps more:** it warns about misspelled fields ("did you mean…?"), about what you repeat between videos, about dark
  or still openings and about custom scenes with blank areas or very small text.
- **Up-to-date guides:** `npx morfeo skills` also updates Morfeo's part in your `AGENTS.md`, without deleting what you wrote.
- **Fixes:** several places came out overexposed, the police cap and the pilot cap sat inside the
  head, and custom scenes appeared in miniature for an instant on some cuts.

When you render an earlier video again, some people or decorations may appear in another spot. In a project
you already have, run `npx morfeo skills --agentes` after installing: it replaces your `AGENTS.md` with the new guide and keeps a
copy of the previous one.

## 5.8.1 {#v5-8-1}

<p class="fecha-version">December 15, 2026</p>

A complete redesign of **Morfeo Studio** (`npx morfeo studio`) to match the editorial identity of the documentation:

- **Official palette and brand:** ink black (`#0b0b0f`), graphite panel (`#141418`), electric lime (`#c6f432`), the moon + play logo in the header and favicon, and a `STUDIO` badge.
- **Typography and hierarchy:** `Bricolage Grotesque` in titles, `Instrument Sans` in the interface and `JetBrains Mono` in technical headings, the tabular clock and track labels (`ESCENAS`, `VOZ`, `MÚSICA`).
- **Dark and light theme:** a button in the header to switch between dark (`#0b0b0f` + lime) and light (`#f7f7f4` + ink black/lime), also syncing the timeline's waveforms.
- **Interface polish:** a stage with a subtle studio grid, segmented tabs with icons and concentric radii, pixel-aligned position controls and a music block with handles and playhead in electric lime.

## 5.8.0 {#v5-8-0}

<p class="fecha-version">December 15, 2026</p>

`morfeo studio` is back, now as an editor: the final touches are done in the browser. See [the guide](/en/guia/editor).

<figure><img src="/img/v58-estudio-textos.jpg" alt="Morfeo Studio 5.8.0: video in the center, options on the right and a timeline with scenes, voice and music" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New in 5.8.0: Morfeo Studio</figcaption></figure>

- **Music:** choose a generated one, add your song or remove it; move and trim it on the timeline, and adjust its
  volume for the whole video or from a scene onward.
- **Text:** drag titles, layers, headlines and subtitles over the video, and rewrite titles and text layers.
- **Audio and render:** generate the voice (final or draft) and render with progress and a cancel button. A paid voice
  always waits for your confirmation with the exact characters.
- **Your script isn't touched:** changes are kept in `ajustes/<id>.json` and `render`, `animatica` and `revisar` use them too.
- **Fix:** the golden plaque (`rotuloEstilo: 'placa'` and the `fecha` layer) cut off the last letter of long texts;
  now it shrinks until they fit.

## 5.7.0 {#v5-7-0}

<p class="fecha-version">December 15, 2026</p>

A visual leap in 3D characters (faces, hairstyles and clothing) and in the energy of sports plays and celebrations:

<figure><img src="/img/v57-personajes-deportes.jpg" alt="Morfeo 5.7.0: sculpted faces, layered hairstyles, double-hooded sweatshirt, armor with gold trim and sports celebrations with 3D confetti" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New in 5.7.0: triple-layer iris, layered 3-tone hairstyles, clothing details (hoodie, uniform with crest, armor) and plays with a glowing impact and 3D confetti</figcaption></figure>

- **More expressive and varied faces (`CaraRasgos` and `CaraBloque`):**
  - **Triple-layer** iris (dark limbal ring, base iris and warm inner halo) with a **double corneal highlight** that disappears cleanly on blinking.
  - **9 eye shapes** (`+ felinos, caidos, anime`), **12 iris colors** (`+ ambar, turquesa, violeta, dorado, rojo`), **8 eyebrows** (`+ cortadas, rectas`), **5 lip styles** (`+ corazon, sonrisa-ladina`), a sculpted nose, natural blush on the cheekbones and **9 beards / 6 mustaches** (`+ perilla, degradada, dali`).
- **37 layered hairstyles in 3 harmonic tones (round and blocks):**
  - A satin palette of 3 soft tones, wide overlapping locks, integrated sideburns and colored hair ties.
  - **12 new cuts:** `fade`, `mullet`, `wolf-cut`, `cortina`, `samurai`, `coletas`, `trenza-francesa`, `dreadlocks-altos`, `pompadour`, `undercut`, `rizos-altos` and `media-cola`.
- **More variety of clothing and outfits (26 torsos, 11 legs, 10 shoes and 65 recipes):**
  - **8 new torsos:** `varsity`, `bomber`, `gabardina`, `kimono`, `tactico`, `crop-top`, `jersey-basket` and `poncho`; plus improvements to `uniforme` (chest crest clear of the number), `sudadera` (double hood and kangaroo pocket) and `armadura` (gold trim and gem).
  - **New legs and shoes:** `cargo`, `jogger`, `bermuda`, `sneakers` and `botas-tacticas`, plus **8 new recipes** (`urbano`, `detective`, `samurai`, `tactico`, `universitario`, `ajedrecista`, `streamer`, `retro`) and more automatic diversity in `lookAlAzar`.
- **84 real sports plays (+24 new) and 28 common and iconic celebrations:**
  - **New plays:** soccer (`panenka`, `vaselina`, `rabona`, `taconazo`, `tiro-esquina`, `olimpico`, `barrida`), basketball (`alley-oop`, `step-back`, `buzzer-beater`, `fadeaway`, `eurostep`), volleyball (`plancha`, `finta-voleibol`, `saque-salto`), tennis (`dejada`, `smash`, `passing`), baseball (`grand-slam`, `doble-play`), boxing (`gancho`, `combinacion`) and American football (`hail-mary`, `intercepcion`).
  - **28 celebrations (`persona.accion` / `jugada.festejo`):** `siuuu` and `calma` (Cristiano), `pose-suelo`, `arquero` and `banderilla` (Cuauhtémoc Blanco), `palmas-cielo` and `oreja` (Messi), `brazos-cruzados` (Mbappé), `encoger-hombros` (Jordan), `silenciador` and `corona` (LeBron), `a-dormir` (Curry), `hielo`, `salto-pecho` (volleyball), `puno-tenis` and `reverencia` (tennis/chess), `bate-aire` (baseball), `guantes-arriba` (boxing), `rayo` (Usain Bolt), `jaque-mate` (chess/esports), `rodillas`, `voltereta`, `puno-cielo`, `baile-gol`, `silencio`, `corazon`, `trofeo` and `derrota`.
  - **Automatic detection from the voice + 3D spectacle:** if the narration names the celebration or the player, `jugada.festejo` is assigned on its own; `JugadaEnSet` makes the **teammates run to celebrate**, puts the **rivals in `derrota`** and adds a **glowing impact wave, golden sparks and a shower of 3D confetti**.

## 5.6.2 {#v5-6-2}

<p class="fecha-version">December 15, 2026</p>

A complete redesign of the 3D cities with live traffic, vegetation and 6 different architectural styles (that makes **102 3D worlds**):

<figure><img src="/img/v562-ciudades.jpg" alt="Morfeo 5.6.2: 6 3D cities (modern, Tokyo, Europe, Latin, cyberpunk and coastal)" loading="lazy" style="width:100%;border-radius:12px"><figcaption>A family of 6 3D cities: modern, neon Tokyo, Europe with pitched roofs, colorful Latin, cyberpunk and coastal with palm trees</figcaption></figure>

- **Living avenue and urban details:** an asphalt road with lane lines and a crosswalk, raised sidewalks, street lamps that turn on, urban trees or palms and 3D cars driving both ways.
- **6 different architectures (`FAMILIAS_AMBIENTE.ciudad`):**
  - `ciudad` (modern with stepped towers and antennas), `ciudad-tokio` (vertical neon signs), `ciudad-europa` (mansard roofs in slate and terracotta), `ciudad-latina` (vibrant façades and awnings), `ciudad-cyberpunk` (dark megatowers with LED strips) and `ciudad-costera` (white towers with balconies, palm trees and a sea horizon).
  - Automatic variation per project and direct detection from the voice (`Tokio`, `París`, `CDMX`, `cyberpunk`, `Miami`…).

## 5.6.1 {#v5-6-1}

<p class="fecha-version">December 15, 2026</p>

Visual polish over 5.6.0 for close-ups, eyes and text effects:

- **Clean blinking (no pupils over the eyelid):** on stylized (`CaraRasgos`) and block (`CaraBloque`) characters, the eyelid now wraps in front of the iris and compresses/hides the pupil and highlights when closing.
- **`rostro` framing and titles that don't cover faces:** `planosRostro()` centers the head in the middle third of the vertical frame, and titles automatically move up to the clear upper area in close-up shots (`rostro`, `terror-zoom`, `primer-plano`).
- **`pip`, `cinetico`, `fondo-gigante` and `avatar-esquina` effects:** `pip` now accepts `texto`, `acento` and `esquina` (`arriba-izq`, `arriba-der`, `abajo-izq`, `abajo-der`); `cinetico` highlights multi-word phrases between `*...*`; `fondo-gigante` adjusts its size to the frame width so it isn't cut off at the sides; and `avatar-esquina` supports `esquina` and a `nombre` label.

## 5.6.0 {#v5-6-0}

<p class="fecha-version">December 15, 2026</p>

A full leap in storytelling, visual realism and viral dynamism: characters who gesture with every word, TVs and monitors with animated 2D programs, stories/horror mode, viral layers and an open AI layer that creates new tools inside the project.

<figure><img src="/img/v56-narrativa-pantallas.jpg" alt="Morfeo 5.6: zoom to the face with lip-sync, animated 2D screens and the terror, papel and sombra styles" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New in 5.6: close-up with lip-sync, living 2D screens (newscast, CCTV, stream, show), <code>terror</code>, <code>papel</code> and <code>sombra</code></figcaption></figure>

- **Real viseme lip-sync + automatic zoom to the face:**
  - 3D characters (round, stylized, blocks/Roblox, chibi) and 2D ones now move their mouth in sync word by word with Whisper (`A/E/O/M/F/L`, teeth, rounded lips, emphasis with eyebrows, head and hand gestures).
  - New automatic shots in all 97 settings: `plano: 'rostro'` (alias `'cara'`, `'primer-plano'`), `'terror-zoom'` (a slow suspense push-in) and `'rostro-rapido'`.
- **Animated 384 px 2D screens on 3D TVs, monitors and laptops:**
  - Whoever appears on the TV is now an **animated 2D character talking and blinking** (`noticias` with a 2D anchor + editable headline, `show` a talk show with 2 hosts, `stream` a gamer with a 2D facecam + game + chat, `videollamada` with 4 2D faces).
  - New work and suspense screens: `codigo` with continuous scroll and a terminal, `edicion` (an NLE timeline with playhead and VU bars), `cctv` (a night camera with a shadow), `terror` (static + 2D silhouette + `03:33`) and `alerta` (EAS emergency).
  - **Custom screens (`pantallas` in `morfeo.config.mjs`):** create your own Canvas 2D renderers for any 3D TV or monitor.
- **Stories and Horror mode (`estilo: 'terror'`, `formula: 'terror'`, `mundoHistoria`, visual `reparto`):**
  - Design the world's rules and atmosphere first (`mundoHistoria: {reglas, atmosfera: 'terror', hora: 2}`) and the fixed characters in `reparto` (voice + 3D clothing/features) to keep 100% consistency between scenes.
  - New `terror` formula (28 formulas in total) with an *In Medias Res* hook, the Rule of Three, a rehook halfway through and a looping ending.
- **Viral dynamism and real text variety (31 styles, 35 titles, 17 subtitles):**
  - Two new viral styles: **`papel`** (a tactile dotted collage with cut-out stickers) and **`sombra`** (high-contrast obsidian/neon chiaroscuro).
  - Property `energia: 'calma' | 'normal' | 'viral' | 'extrema'` (automatic cuts every 1.3–1.7 s + a bouncing punch-in and micro-rotation on key words) and 3 fast transitions (`latigazo`, `zoom-golpe`, `glitch-corte`).
  - New viral layers: `hotspot` (a pulsing radar dot + guide line), `pip` (a tilted mini-card in a corner) and `avatar-esquina` (a 2D avatar with lip-sync reacting).
  - 8 new titles (`terror`, `susurro`, `chat`, `expediente`, `cinta-vhs`, `cinetico`, `burbuja`, `fondo-gigante`, plus `rotuloEstilo: 'auto'`) and 5 new subtitles (`terror`, `cinetico`, `historia`, `vhs`, `sticker`). `morfeo revisar` warns if you repeat the same title style in 4+ scenes.
- **AI without limits (`npx morfeo capacidades [--json]`):**
  - A new command that shows people and AI agents (Antigravity, Claude Code, Codex) the full catalog, the 12 extension points (`ambientes`, `piezas`, `pantallas`, `rotulos`, `componentes`, `prendas`, `herramientas/`…) and the custom tools already created in the project.

## 5.5.1 {#v5-5-1}

<p class="fecha-version">December 14, 2026</p>

- **ElevenLabs by API, CLI (OAuth) and MCP:**
  - New command `npx morfeo mcp elevenlabs` (alias `morfeo conectar elevenlabs`, `--solo antigravity|claude|codex`): automatically configures `https://api.elevenlabs.io/v1/mcp` in **Antigravity**, **Claude Code** and **Codex** without touching your other MCP servers, and shows the instructions for **Claude Desktop**, **ChatGPT** and **Grok Build**.
  - Native support for **ElevenLabs CLI** (`@elevenlabs/cli` + `elevenlabs auth login`, without copying API keys into `.env`): use `modo: 'cli'` or `proveedor: 'elevenlabs-cli'` (or it is used automatically if there is no `ELEVENLABS_API_KEY`). [Voices and music](/en/guia/voces-musica)

## 5.5.0 {#v5-5-0}

<p class="fecha-version">December 14, 2026</p>

Live matches for any sport, seven new styles, more expressive characters and viral free voices.

<figure><img src="/img/v55-partidos.jpg" alt="Live matches 5.5: soccer, basketball, F1 and esports with a TV scoreboard" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Live matches with <code>partido</code> and a TV scoreboard: soccer, basketball, F1 and esports</figcaption></figure>

<figure><img src="/img/v55-estilos-nuevos.jpg" alt="New 5.5 styles: deportivo, esports, cultural and roblox" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New 5.5 styles: <code>deportivo</code>, <code>esports</code>, <code>cultural</code> and <code>roblox</code></figcaption></figure>

<figure><img src="/img/v55-expresiones-ropa.jpg" alt="Facial expressions and 3D clothing 5.5: happy, angry, suspicious and blocks" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Soft blinking, jointed eyebrows, clenched teeth and clothing with zippers, seams and pockets</figcaption></figure>

<figure><img src="/img/v55-deportes-cultura.jpg" alt="5.5 places: ring-box, skatepark, museo and concierto" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New 3D places: <code>ring-box</code>, <code>skatepark</code>, <code>museo</code> and <code>concierto</code></figcaption></figure>

- **Live matches in any sport (`partido`):** narrate a full match with continuous action, defenders, team uniforms, contact shadows and a live TV broadcast scoreboard (`marcador-partido`) with a clock and animated callouts (`¡GOL!`, `¡TRIPLE! +3`, `¡CLUTCH!`, `¡NOCAUT! KO`…).
  - **7 new sports venues (12 in total):** `ring-box` (boxing, MMA, UFC), `cancha-americano` (NFL, rugby), `pista-carreras` (F1 and motor racing with 3D cars), `skatepark` (skateboarding, BMX and extreme sports with a 3D skateboard), `arena-esports` (RGB booths, giant screen and trophy), `alberca-olimpica` (swimming and diving in 6 lanes) and `estadio-arena` (automatic fallback for any other sport).
  - **60 plays** with a dedicated camera and sounds synced to the exact moment of the word. [Seeing it happen](/en/guia/en-accion)
- **7 new styles (28 in total):** `deportivo`, `esports`, `cultural`, `roblox` (automatic block characters, `Fredoka`, white/yellow `pop` subtitles and a red sticker), `viral`, `noir` and `blueprint`, plus the `editorial` title with a vertical bar and a `rotuloPie` subtitle. [Styles](/en/guia/estilos)
- **3 cultural 3D places (97 places in total):** `museo` (a gallery with pictures and sculptures), `concierto` (a festival stage with an LED equalizer, lights and a crowd) and `templo` (a stepped pyramid with a colonnade and torches), plus PBR walls and floors indoors. [Settings](/en/guia/ambientes)
- **Detailed facial expressions and 3D clothing:**
  - Soft blinking with an occasional double blink, eye micro-movements (saccades), a double highlight in the eyes, an eyelid crease, **arched eyebrows jointed in 2 segments** with asymmetry (`sospecha`, `pensativo`), a furrowed brow, a nose bridge and a mouth animated when speaking (including clenched teeth in `enojado`), on both round and `bloques`/Roblox characters.
  - Fabric texture with wrinkles and stitching, shoulder and side seams, a metal zipper with a pull and pockets on jackets, a chest pocket and placket on shirts/polos, a pocket square on suit jackets, tipped drawstrings on hoodies, sports stripes on uniforms, golden stitching on jeans and striped sports socks when using `short`.
  - Change the face or clothing in a single scene by writing `expresion: 'enojado'` or `persona: {...}` without repeating `ambiente`. [Characters](/en/guia/personajes)
- **Viral free voices without an API key (`edge` and `tiktok`):**
  - **Edge Neural TTS (`npx morfeo voces --edge`):** 14 ready-made aliases without a key or account, including `roblox` (`es-MX-JorgeNeural`), `edge-andrew` / `edge-brian` (ultra-natural multilingual voices speaking Spanish), `edge-dalia`, `edge-alvaro`, `edge-tomas`, `edge-gonzalo`… Installed automatically by `npx morfeo instalar`.
  - **TikTok TTS (`npx morfeo voces --tiktok`):** 15 real viral TikTok voices without a key, including `tiktok` / `tiktok-mx` (`es_mx_002`), `tiktok-julio` (`es_male_m3`), `tiktok-mujer` (`es_female_f6`), `tiktok-es`, `tiktok-jessie` and `tiktok-ghostface`. [Voices and music](/en/guia/voces-musica)

## 5.4.0 {#v5-4-0}

<p class="fecha-version">December 14, 2026</p>

<figure><img src="/img/v54-holograma.jpg" alt="The 5.4 hologram 3D look in a showcase, gamer room and laboratory" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The <code>holograma</code> 3D look: a blue grid projection with emissive cyan edges</figcaption></figure>

- **Native support for Antigravity (and any compatible IDE):** `npx morfeo nuevo` and `npx morfeo skills` install the 5 guides in `.claude/skills/` and `.agents/skills/` with `.agents/skills.json` and `AGENTS.md`, working the same in Antigravity, Claude Code and Codex. [Skills](/en/guia/skills)
- **New `holograma` 3D look (10 looks):** a world in a blue 3D grid with lit cyan edges (`look: 'holograma'`). [Render looks](/en/guia/looks)
- **Visual catalog and variety:** a new `npx morfeo catalogo` command and an automatic warning in `revisar` when a long video stays on a single static set without varying its register.

## 5.3.0 {#v5-3-0}

<p class="fecha-version">December 10, 2026</p>

<figure><img src="/img/v53-lugares.jpg" alt="New 5.3 places: library, physics laboratory, crystal cave and electronics store" loading="lazy" style="width:100%;border-radius:12px"><figcaption>New 5.3 places: <code>biblioteca</code>, <code>laboratorio-fisica</code>, <code>cueva-cristales</code> and <code>tienda-electronica</code></figcaption></figure>

- Each place comes in several versions: the same set changes palette, back wall and details from one video to
  another. Landscapes change tone, terrain shape and vegetation (the mountain, in five shapes).
- `opciones.version` (or `variante`) fixes a version. The same set in two different spots of the video comes out in two
  versions; by day and by night it is still the same one.
- New places: `biblioteca`, `biblioteca-moderna`, `libreria`, `laboratorio-biologia`, `laboratorio-fisica`,
  `laboratorio-robotica`, `cueva-cristales`, `cueva-hielo`, `mina`, `cueva-lava`, `gruta`, `tienda-abarrotes` and
  `tienda-electronica`, with their shots, background sound and clothing.
- New families `biblioteca`, `cueva` and `tienda`; `laboratorio` adds three. `ambiente: 'auto'` recognizes them by the voice.
- The cave no longer shows the person from behind in their shot.

## 5.1.2 {#v5-1-2}

<p class="fecha-version">December 10, 2026</p>

- A `tempo` option on ElevenLabs voices (from 0.5 to 2): speeds up or slows down the recording without changing the pitch. Eleven v4,
  ElevenLabs' most expressive model, doesn't accept `speed`; with `tempo: 1.15` it sounds at the usual pace.
- Changing the `tempo` doesn't charge for the voice again: the original recording stays in the cache and the tempo is applied on top.

## 5.1.1 {#v5-1-1}

<p class="fecha-version">December 10, 2026</p>

- In the nine 5.1 interiors (offices, laboratories, data center and studios) the person's shot
  was less than two meters away and the face filled the frame. Now the camera backs off and shows them from the waist up.
- The chairs in the cubicles and the electronics laboratory had their backs to the camera; now they face it.

## 5.1.0 {#v5-1-0}

<p class="fecha-version">December 10, 2026</p>

Every scene in a video looks different.

<figure><img src="/img/v51-interiores.jpg" alt="Nine new 5.1 interiors: startup office, data center, podcast studio and TV studio" loading="lazy" style="width:100%;border-radius:12px"><figcaption>5.1 interiors: <code>oficina-startup</code>, <code>centro-datos</code>, <code>estudio-podcast</code> and <code>estudio-tv</code></figcaption></figure>

- **No repeated shot**: each scene takes an angle its place hasn't used in the video, and so do the cuts within
  the scene. Before, every scene that changed place went back to the wide shot with no cuts. If the
  shots run out, a new angle derived from an existing one appears. [Camera](/en/guia/ambientes#camara)
- **Nine new interiors**: executive, startup and cubicle offices; chemistry and electronics laboratories;
  a data center; recording and podcast studios and a news set. Each with 7 angles.
  [Settings](/en/guia/ambientes)
- **Offices and laboratories that change**: `oficina` and `laboratorio` take a different version in each place of the
  video and in each video.
- **Calm windows**: a fire or an explosion through the window only appears if the sentence says where it happens ("el juego
  explotó en ventas", the game's sales exploded, no longer sets anything on fire) and it calms down in the next scene.
- **`revisar` warns about repeated shots**: the same `plano` of the same place in two scenes.

## 5.0.0 {#v5-0-0}

<p class="fecha-version">December 9, 2026</p>

When the script talks about a console, everything around it belongs to that console and its era.

<figure><img src="/img/v50-consolas.jpg" alt="Real 5.0 3D consoles: PS5, N64 with a CRT TV and Switch" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Real 3D consoles with their controllers and their era: PS5, N64 and Switch</figcaption></figure>

- **Each console with its own shape**: 20 home consoles (PS1, PS2, PS3, PS4, PS5, Xbox, Xbox 360, Xbox One, Xbox Series,
  NES, Super Nintendo, Nintendo 64, GameCube, Wii, Wii U, Switch, Switch 2, Mega Drive, Atari and Dreamcast) and 9
  handhelds (Game Boy, Game Boy Advance, DS, 3DS, PSP, Vita, Switch Lite, Steam Deck and the Switch in hand). Before,
  they all came out as the same white box.
- **Its controller**: the square NES one, the three-pronged N64 one, the purple GameCube one, the Wiimote, the
  Joy-Con, the DualShock, the white DualSense, the Xbox ones with offset sticks… It appears next to the console and with
  `objeto: 'control'` (or `objeto: 'control de N64'`).
- **Cartridges and discs with the cover**: with `juego: 'Ocarina of Time'` on the scene, `objeto: 'cartucho'` is that
  console's cartridge with the cover on the label, and `objeto: 'disco'` the case (blue for PS4, green for Xbox,
  red for Switch…) with the cover and the printed disc in front.
- **The cover on screens**: the TV, the monitor and the laptop show the cover of the scene's game.
- **A TV from its era**: a retro console comes with a CRT TV (wooden or gray); PS2, GameCube or Xbox,
  with a silver CRT or a thick flat screen; modern ones, with a slim one. Monitors too (beige CRTs for
  retro).
- **Furniture that changes**: the chair (wooden for retro, office or colorful gaming chairs), the desk, the couch,
  the coffee table (wood or glass) and the headphones (foam, gaming with a microphone, white or studio)
  change from one video to another and with the era. In a retro room there are no LED strips.
- **You see the one the voice names**: if the script says "la PS2", that console and its world continue in the following scenes
  until another is named. `consola: 'n64'` on the scene sets it by hand; `consola: false` goes back to the generic one.

## 4.9.4 {#v4-9-4}

<p class="fecha-version">December 9, 2026</p>

- **Covers that catch the eye**: `<título> (portada).jpg` now puts a few huge words in the center, with a
  thick outline, and the key word in a label of your color. The background is zoomed in (the character looks
  bigger) and has more color and contrast. The text stays inside TikTok's grid crop.
- **The background relates to the title**: the cover no longer always comes from the first scene; it takes the one that shows
  what the text says (the game, the figure, the object). You can set it with `portadaEscena: 3` or, if none works, create
  a scene just for the cover with `portadaFondo: {ambiente: 'arcade', juego: 'Tetris'}` (it doesn't appear in the video).
- Write a short text for the cover in the script: `portada: 'GTA 6 vs un juego de *1998*'`. Without it, the
  title is used.

## 4.9.3 {#v4-9-3}

<p class="fecha-version">December 9, 2026</p>

- **Nobody goes through their seat**: whoever is seated rests on the chair, couch or bench below them, whether a
  child or an adult (before, the seat cut through the body, especially with children).
- **A blackout you can see**: with the place set per scene, `luz: 'apagon'` no longer leaves everything black; the TV stays
  on and casts light, and the dark city is visible through the window.
- **The right game on the TV**: phrases such as "el nivel 157" (level 157) or "transmitía en vivo" (was streaming live) no longer change the game
  being shown.

## 4.9.2 {#v4-9-2}

<p class="fecha-version">December 9, 2026</p>

- **Different windows**: the city seen through the window changes in every video and in every window, with lights that
  turn on, clouds and planes; and it shows what the voice tells (fire, blackout, fireworks, storm…).
- **Screens with their own program**: TVs, monitors, laptops and arcade machines no longer all show the same thing; if the voice talks
  about a game, you see that game.

## 4.9.1 {#v4-9-1}

<p class="fecha-version">December 9, 2026</p>

- **The hand goes into the hole**: when going through the wall, the creature stretches its arm and its claws pass through the hole.
- **On the right side**: "una mano atravesó la pared" (a hand came through the wall) or "desde afuera" (from outside) = the creature is outside and only its arm comes in;
  if it was already inside, it breaks the wall to get out and the pieces fall outward.
- The hole no longer lands behind a window or a picture.

## 4.9.0 {#v4-9-0}

<p class="fecha-version">December 9, 2026</p>

<figure><img src="/img/criaturas-luces.jpg" alt="Standing creatures and 3D lights per scene in 4.9" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Standing creatures, collisions and real 3D lights per scene</figcaption></figure>

- **Standing creatures**: `hombreLobo`, `chupacabras` (now standing) and `nahual` with their own build: an animal head,
  a hunched muscular body, claws and animal legs. `{erguido: 'cabra'}` does the same with any species
  ([figures](/en/guia/primera-persona#figuras-en-el-set)).
- **Nothing goes through anything**: figures and actors move away from furniture, from the person and from whoever is seated.
- **Consistency with the voice**: "movió la mesa" (moved the table) slides it, "aventó la mesa" (threw the table) splits and throws it, "atravesó la pared" (went through the wall)
  leaves a hole the size of the creature ([figures](/en/guia/primera-persona#figuras-en-el-set)).
- **Real lights per scene**: `luz` (blackout, flicker, flashlight, lightning, emergency) now moves the 3D lights instead
  of darkening the frame, and `iluminacion` (horror, dramatic, backlight, noir, warm, soft) sets up key,
  fill and rim light according to the shot ([suspense](/en/guia/primera-persona#suspenso)).

## 4.8.0 {#v4-8-0}

<p class="fecha-version">December 8, 2026</p>

- **`morfeo clonar`**: measures a video you like (rhythm, color, subtitles, voice, place, time and protagonist) and
  turns it into a style and a draft script with its place and shots. It only keeps measurements
  ([clone](/en/guia/estilos#clonar-el-estilo-de-un-video)).
- **The light of each hour**: the sun in its real position and the sky of that hour (pink dawn, orange sunset, moonlit night).
  Indoors, the light comes through the window with its color. `hora: {de: 17, a: 20.5}` makes the sun set while you talk
  ([time](/en/guia/ambientes#la-luz-de-cada-hora-4-8)).
- **Actors**: cars that start, brake and skid, children who cross, dogs that pass by, on the word the voice says
  ([actors](/en/guia/ambientes#actores-lo-que-se-mueve-cuando-lo-dice-la-voz-4-8)).
- **The style learns with each video**: at the end it says how close it is to its style and saves the color grade
  that brings it closer for the next one; `aprobar` and `rechazar` are up to you
  ([learn](/en/guia/estilos#que-el-estilo-aprenda-con-cada-video)).
- **`ultra` with a denoiser**: 16 samples look like 32, in half the time ([ultra](/en/guia/looks#ultra-trazado-de-rayos)).
- **`rebote` level**: light that bounces between surfaces and contact shadows with WebGPU, almost as fast as `normal` ([rebote](/en/guia/looks#rebote-luz-que-rebota-rapido)).
- `--escenas` no longer starts with a frame from the previous scene.
- New place **`linde`** (forest edge with pines, buildings or hills) and **furious** animals that roar.
- Places **`rancho`** and **`cocina-rancho`** for village stories, and **`estadio-capas`**: a cutaway stadium that
  assembles in layers while you explain ([ranch and stadium](/en/guia/ambientes#rancho-y-su-cocina-4-8)).
- **Roles**: `personaje: 'abuela'`, `'abuelo'`, `'niño'`… now come out with their age and hair; `ranchero` and
  `ranchera` outfits (palm hat, shawl) ([roles](/en/guia/personajes#roles-el-abuelo-la-abuela-el-nino-4-8)).
- **Goat** (`chiva`) with curved horns and eyes that glow in the dark (`ojos` on the figure).
- **`plano: 'quien'` over the shoulder** in places without first person: shot and reverse shot in conversations
  ([over the shoulder](/en/guia/primera-persona#sobre-el-hombro-4-8)).
- Fix: the `etiquetas` of several scenes in the same place are no longer lost (only the first scene's remained).
- `grado` with numbers and `cadaCorte` (seconds between cuts) on the video.
- Internally, the engine folder is called `animacion/` (the Remotion name is gone). Old components
  that import from `'remotion'` still work.
- Fix: an animal no longer comes out with the tie or scarf from the people's random look.

## 4.7.0 {#v4-7-0}

<p class="fecha-version">December 8, 2026</p>

<figure><img src="/img/acciones-objeto.jpg" alt="3D object actions synced with the voice in 4.7" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The 3D object is thrown, falls, presses or vibrates right on the word the voice says</figcaption></figure>

- **The object does what the voice says**: "lo avientas" (you throw it) launches it spinning, "se cae" (it falls) drops it and it bounces, "aprietas" (you press)
  presses it, "vibra" (it vibrates) makes it vibrate… 11 actions, on their word and with sound
  ([actions](/en/guia/ambientes#lo-que-hace-el-objeto-4-7)).
- **A scene without the 3D place**: `ambiente: false` on a scene leaves it in 2D with its background, even if the video has a place.
- **`revisar` warns about nearly empty shots** where the important thing looks small.
- Fix: `romper`, `adentro` and the sports plays searched for their word in the whole video; now they look for it in their scene (a
  "cae" in scene 4 is no longer triggered by the one in scene 1), and their seconds count from their scene.

## 4.6.0 {#v4-6-0}

<p class="fecha-version">December 8, 2026</p>

<figure><img src="/img/infografia-46.jpg" alt="4.6 documentary infographic with dimension lines, stopwatch and labels" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Documentary infographic: arched dimension lines, a stopwatch with decimals and technical labels</figcaption></figure>

- **Documentary infographic**: thin dimension lines with a dotted arched trajectory, a stopwatch that counts with
  decimals (0.004 s) and facts in a small black label (`estilo: 'tecnico'` / `'etiqueta'`)
  ([annotations](/en/guia/mundo#infografia-de-documental-4-6)).
- **A label attached to the 3D object**: `objeto: {buscar: 'control', etiqueta: '280 g'}`.
- **Header**: a hook title fixed at the top with the key word in a colored box.
- **“GUÁRDALO” (save it) ending**: `{type: 'cta', pide: 'guarda'}`, with a bookmark that fills up; the script AI can already choose it.

## 4.5.0 {#v4-5-0}

<p class="fecha-version">December 8, 2026</p>

<figure><img src="/img/estilo-juego.jpg" alt="The juego style and challenge layers in 4.5" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The <code>juego</code> style, challenge layers, <code>esquema</code> mode and stats cards</figcaption></figure>

- **`juego` style** for challenges and mobile games: spinning sun rays, chunky outlined letters, candy
  colors and everything bounces ([styles](/en/guia/estilos)).
- **Challenges to play with the video paused**: the layers `reto` ("find the Q", "how many are there?", with a countdown and
  an answer), `ronda` (bumper), `versus` (YOU against RIVAL) and `stats` (a card with bars), all with their sound
  ([challenges](/en/guia/en-accion#retos-de-juego-de-celular)).
- **`esquema` mode**: a blueprint-blue diagram with flowing yellow particles, to explain a process in any
  style ([modes](/en/guia/mundo#rayos-x-plano-y-holograma)).
- **`rondas` and `tipo` formulas** ("what type of gamer are you?").
- The `tech`, `leyenda` and `estante` styles now load their font (before, they used the fallback), and fonts with a
  number in their name, such as Baloo 2, no longer fall back to a serif one.

## 4.4.0 {#v4-4-0}

<p class="fecha-version">December 8, 2026</p>

<figure><img src="/img/realista.jpg" alt="Polished finish and realistic look in 4.4" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Polished finish by default and the <code>realista</code> look</figcaption></figure>

- **Polished finish by default**:
  - a shot change every 2–3 s and quick push-ins on key words;
  - in 3D, a camera that moves a little, as if handheld;
  - larger subtitles that don't break the sentence at an article;
  - color without sepia or tilt-shift;
  - a whoosh on every cut and an even volume at −14 LUFS;
  - less banding in gradients.

  `pulido: false` turns it off ([polished finish](/en/guia/looks#acabado-pulido-4-4)).
- **The `normal` level looks better**: soft shadows, background blur, contrast and vignette. The earlier one is called `clasico`.
- **Realistic look**: main objects come out photorealistic, on a real table, with the light of a real
  place and a bokeh background. It all comes from Poly Haven (CC0). An object that isn't in Poly Haven stays in the stylized
  studio. It is controlled with `apariencia` and `fondoRealista` ([realistic look](/en/guia/ambientes#apariencia-realista-4-4)).

## 4.3.7 {#v4-3-7}

<p class="fecha-version">December 2, 2026</p>

- `npx morfeo doctor` approves Morfeo's and esbuild's install scripts in projects created before 4.3.6: npm 11 no longer warns on every `npm install`. If you set one of them to `false`, it respects that.
- `doctor` says which security patch the project has (it used to name some that no longer exist).

## 4.3.6 {#v4-3-6}

<p class="fecha-version">December 2, 2026</p>

- **Windows thoroughly tested**: installing, the examples, 3D, per-scene cache, animatic, review and every level work the same as on Mac.
- **Without a graphics card, much faster**: processor mode no longer runs the whole page through emulated graphics; a 2D video comes out in less than a minute (before, more than 10).
- The graphics card test no longer mistakes Windows software rendering for the card.
- Whisper installs correctly from Git Bash (what Claude Code uses on Windows).
- A `CONOUT$` file no longer appears in the project when installing from Git Bash or an editor.
- `npm audit` is back to 0 warnings, and new projects don't show npm 11's `allowScripts` warning.
- `npx morfeo doctor` suggests how to install ffmpeg depending on your system (winget, brew or apt).

## 4.3.5 {#v4-3-5}

<p class="fecha-version">December 2, 2026</p>

- **Mobile game covers** ([guide](/en/guia/en-accion#portada-del-juego)): `juego: 'Pokémon GO'`, `'Flappy Bird'` or `'Clash Royale'` now bring their correct image (before, “Pokémon GO” brought the one from *Pokémon: Let's Go, Pikachu!*). Since their image is usually the horizontal logo, it enters flat instead of as a box.

## 4.3.4 {#v4-3-4}

<p class="fecha-version">December 2, 2026</p>

- **Night road with a sky**: moon, stars, clouds and hills; visible fog, pines and houses at the sides.
- `morfeo studio` (the preview in the browser) is removed. To review a video use `animatica` or `previa`.
- Fix: some 3D videos with signs came out black.

## 4.3.3 {#v4-3-3}

<p class="fecha-version">December 2, 2026</p>

- At the wheel, the left hand grips the rim and the phone goes in front: they no longer go through the steering wheel.

## 4.3.2 {#v4-3-2}

<p class="fecha-version">December 2, 2026</p>

- **Steering wheel in view while driving**: spokes, center and column, which reflect the dashboard light at night.
- **A back door that opens** (`puertaEscena`) and a `puerta` shot to see who is outside.

## 4.3.1 {#v4-3-1}

<p class="fecha-version">December 2, 2026</p>

- **`carretera` place** ([guide](/en/guia/primera-persona#la-carretera-de-noche)): you drive at night with only your headlights, with fog, reflective markers, a kilometer sign that goes by once and a back seat. Shots `pov`, `camino`, `atras`, `puerta`.
- **GPS or ride app screen** (`navegacion`): an instruction with an arrow, normal route, off route or recalculating, passenger, ride request and notice. Every phone screen accepts `bateria` (red at 10% or less).
- **People who get on halfway through the story**: `desde`, `hasta` or `escenas` on each seated person.
- `volante` with a true night mode.
- Fix: near-black no longer comes out white at the `detallado` and `cine` levels.
- The ending button says “SÍGUEME PARA LA PARTE 2” (follow me for part 2).

## 4.3.0 {#v4-3-0}

<p class="fecha-version">December 2, 2026</p>

- **Movie and series posters** ([guide](/en/guia/en-accion#poster-de-pelicula-o-serie)): `pelicula: 'Titanic'` or `serie: 'Stranger Things'` on the scene, just like `juego`. The poster enters flat when the voice names it; for a series, the first season's poster is used. It accepts the name in Spanish ('El viaje de Chihiro', 'Los Simpson'). It comes from Wikipedia without a key; with a free TMDB key, in high resolution.

## 4.2.0 {#v4-2-0}

<p class="fecha-version">December 2, 2026</p>

- **Video game covers** ([guide](/en/guia/en-accion#portada-del-juego)): put `juego: 'Halo 2'` on the scene and the game box enters when the voice names it: it turns, sways and a gleam crosses it. Morfeo finds it on its own (on Wikipedia, without a key; with a free Twitch key, on IGDB and in high resolution) and saves it for next time. Also as a layer `{tipo: 'portada', juego}`, with a console strip, a footer with title and year, or flat.

## 4.1.0 {#v4-1-0}

<p class="fecha-version">December 2, 2026</p>

- **Per-scene cache:** each finished scene is saved; when you render again, only the ones that changed are drawn and they are joined to the exact frame. With no changes, a 52 s video goes from 95 s to 2 s; changing a title, to 35 s. Bundling is only repeated if the code changed. `MORFEO_SIN_CACHE=1` turns it off.
- **Faster capture** (12–15% less time, same image) and **place changes on the exact frame**: no frame from the previous place slips in anymore.
- **`ultra` level: ray tracing** like Blender's: real light, soft shadows, reflections and light bounces. Each frame accumulates 32 samples (`--muestras 8` for quick tests, more for less grain). It is slow: ~3–11 s per frame on a Mac M4. [See the guide](/en/guia/looks#ultra-trazado-de-rayos).
- **Inside a vehicle** ([guide](/en/guia/en-accion#dentro-de-un-transporte)): an airplane cabin with passengers and passing clouds, a subway car with the tunnel rushing past the windows and the driver's view with the road, the dashboard and the needle. They appear on their own with «avión», «metro» or «manejando».
- **Relief map**: with `relieve: true`, each country or Mexican state rises to the height of its value (before, only columns).
- **Layers `ruleta`** (spins and stops on the slice you say, ticking) and **`cancha2d`** (shots that appear one by one on the basketball court or soccer field, zones that light up and the percentage).
- `three` 0.186.

## 4.0.0 {#v4-0-0}

<p class="fecha-version">December 1, 2026</p>

- **Our own render engine, without Remotion.** Chrome (official, pinned version) draws each frame, esbuild bundles the animation and FFmpeg encodes.
  - **0 `npm audit` warnings** from the first `npm install`, and fewer than 100 packages (before, 281).
  - **No Remotion license:** it is no longer needed, for companies either.
- **Faster:** up to 21% less time in 2D and 11% in long videos; the same in 3D. Bundling drops from 3–10 s to less than half a second. The fast level takes 24 s where it used to take 37.
- **Same images** as before in everything tested (render, preview, animatic, `--escenas`, levels, cine, comparison, thumbnail, cover and video clips). When changing place, a couple of frames from the previous place are no longer seen.
- **Your graphics card, whichever way works best:** `instalar` tests Metal, D3D11, Vulkan or OpenGL and keeps the fastest one that draws correctly; without a usable GPU, the processor. How many things it draws at once depends on free memory.
- **Whisper** installs without Remotion (it is compiled on Mac and Linux; on Windows it comes ready) and gives the same timings per word.
- **Requirement:** Node.js 22 or newer. When updating, `npx morfeo instalar` adds ffmpeg to the Python environment and downloads the new browser.
- `render.motor` is gone: there is only one engine.

## 3.3.1 {#v3-3-1}

<p class="fecha-version">December 1, 2026</p>

- **No `npm audit` warnings**: three Remotion dependencies (`ws`, `cross-spawn` and `terser`) came in versions with security warnings. `npx morfeo instalar` and `npx morfeo doctor` put the patched versions in your project and reinstall; new projects start out that way.
- **Animated welcome** when installing, and after each video or installation a note: Morfeo is free and you can [support it](https://buymeacoffee.com/ureck).
- **Credits**: `npx morfeo creditos` and the [credits page](/en/creditos) with the free software and resources it uses, each with its license.

## 3.3.0 {#v3-3-0}

<p class="fecha-version">December 1, 2026</p>

- **Seeing it happen** ([guide](/en/guia/en-accion)): when the voice says «gol», «canasta», «triple» or «jonrón», the whole play appears and the ball arrives on that word (a net that bulges, a rim that vibrates, a goalkeeper who dives, a celebration, a shot of the play and its sound). 11 plays in 5 venues, and your own in the config.
- **Workplaces with people working**: restaurant, supermarket, construction site, hospital, factory, barbershop and gym. The verb in the voice («prepara», «cobra», «revisa», «empaca»…) sets the person doing it and takes the camera to that station. 21 trades with their tool.
- **Pieces from the examples**: streets seen from above with traffic lights and a roundabout, a relief world map with columns by value (countries, Mexican states and cities) and routes, a building or underground city in cutaway, a TV show set, a pile of money that doubles and a hand with X-rays.
- **Characters**: a `comic` style (huge head, big eyes, blush), clothing as another layer (fabric, hem, collar, belt, sneakers with volume) and animals with fur, a one-piece body, legs with knees and claws, and its own whale. An animal protagonist is framed according to its size.
- **Fast or detailed**: render levels `rapido` (720p, for testing), `normal`, `detallado` (more contrast, color, reflections and soft shadows) and `cine` (plus real motion blur). `--niveles` produces all four and a side-by-side comparison with how long each took. [See the guide](/en/guia/looks#rapido-o-detallado).
- **Styles** `halo`, `tech`, `leyenda` and `estante` (with their places: a showcase and a shelf with a plaque and a pet), titles `kicker` and `onomatopeya`, layers `app` (menu, payment, chat, notification…), `puntos`, `numero3d` and `casillas`, and formulas `estante`, `puntaje`, `producto` and `leyenda`.
- **Sound based on what happens**: footsteps, a kick, the net, an ovation, a whistle, an object that appears or opens, a tap in an app and the hit of each title, with varying pitch and under the voice. Your own sounds, and what each thing sounds like, in the config.

## 3.0.4 {#v3-0-4}

<p class="fecha-version">November 27, 2026</p>

- **From the inside**: when the voice says what is inside something, the object opens (or goes into X-ray, or comes apart) and the piece being named glows, moves closer and gets its label. With a ready-made interior: cartridge, console, controller, cell phone, tablet, TV, monitor, car and house (foundations, columns with rebar, bricks, slab, pipes and wiring). Any other object comes apart or builds its interior with `adentro.piezas`. [See the guide](/en/guia/textos#por-dentro).
- New piece: car.

## 3.0.3 {#v3-0-3}

<p class="fecha-version">November 26, 2026</p>

- **Objects with condition and damage**: any object can be new, used, worn, dirty, rusty, burnt, battered, broken (with cracks) or destroyed, and break on a word (`romper: {en: 'cayó', tipo: 'estrellar' | 'choque' | 'explotar' | 'aplastar'…}`) with pieces, sparks, smoke, shaking and sound. In 3D and on 2D images; also for your worlds (`Desgaste` in the kit).
- New pieces: cell phone, TV, monitor and tablet.
- Special balls: fire, ice, lightning and energy, in the hand or in actions.
- The landscape sky follows the time: at night with a moon and stars, orange at sunset (before, the sun was always out). The person in landscapes looks at the camera.
- Matches by division: women's (women only), men's or mixed; Morfeo detects it from the script.
- New place: computer room (a computing, AI or video game laboratory), different from the chemistry laboratory.

## 3.0.2 {#v3-0-2}

<p class="fecha-version">November 26, 2026</p>

- **Nothing limited by the catalog** ([guide](/en/guia/personajes#lo-que-no-existe-se-agrega)): custom garments and body parts in any slot (helmet, sneakers, tattoo, horns, tail, piercing, hairstyle…) or as unlimited `extras`, in 3D and 2D; they replace built-in ones with the same name.
- **Custom species**: with data on top of a built-in one or with a file of your own.
- Everything is saved and reused from the library, just like places, objects, trades, actions and titles.

## 3.0.1 {#v3-0-1}

<p class="fecha-version">November 26, 2026</p>

- **Diverse bodies** ([guide](/en/guia/personajes#cuerpos-diversos-y-rasgos-de-la-piel)): acne, dark circles, patches (vitiligo), scars on the cheek, eye, forehead, lip or eyebrow, eye patch; missing parts (arm, forearm, hand, leg, eye, ear), prostheses (leg, running blade, hook, hand) and aids (cane, crutches, wheelchair, walker). In 3D and 2D.
- Fish swim with side fins and are no longer given wings; neither are birds (they already have their own).

## 3.0.0 {#v3-0-0}

<p class="fecha-version">November 26, 2026</p>

A channel's videos no longer look alike (except for series).

<figure><img src="/img/personajes-3.jpg" alt="Characters by pieces in 4 styles and 56 trades in 3.0" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Characters by pieces in several styles, trades, animated actions and animals</figcaption></figure>

- **Characters by pieces** ([guide](/en/guia/personajes)): four body styles (round, blocks, chibi, stylized), 25 hairstyles, 24 caps and hats, glasses, earrings, necklaces, ties, 18 garments, footwear (sneakers, boots, heels…), watch, bracelet, backpack, cape and wings. 56 trades as recipes that are changed piece by piece; yours in `atuendos`.
- **Without saying how they are dressed**, each video has another person, dressed according to the place; the background people change too.
- **Skin, face, beard and mustache**: named tones, eyes, eyebrows, nose, lips, ears, mole, scar, 7 beards and 5 mustaches.
- **Animated actions**: running, shooting at goal, celebration, basketball shot, dunk, spike, header, batting, pitching, serving, dancing and more, with their ball. They are changed or created in `animaciones`.
- **Animated models** (Kenney and KayKit) and **33 animals** with accessories; an animal can be the protagonist.
- **Text** ([guide](/en/guia/textos)): about 50 fonts that download on their own (`rotuloFuente`, `fuente` on any layer), 15 new titles, custom titles and 5 new subtitles.
- **Art direction per video**: a different color grade and set tone in every video; `revisar` warns when a video looks like the previous ones.
- **Landscapes**: much more detailed relief, rock, snow, sky, water and vegetation; new canyon, volcano, river, meadow, jungle and waterfall.
- **2D**: light, vignette, paper or grain depending on the style, and cartoons with the same pieces and shading.
- To go back to the earlier character: `persona: {estilo: 'clasico'}`. To remove the automatic color: `direccion: false`.

## 2.0.2 {#v2-0-2}

<p class="fecha-version">November 25, 2026</p>

- Videos with several 3D places: when changing place, the canvas no longer freezes on the image of the previous place (it happened with certain sequences, such as mountain → office → snow → mountain).
- If a render gets stuck while encoding the video, it is now cut and retried on its own instead of waiting forever.

## 2.0.1 {#v2-0-1}

<p class="fecha-version">November 25, 2026</p>

- **`look` per scene**: one moment in pixel art or comic and the rest normal (`{say: '…', look: 'pixel'}`). Low-resolution looks work better this way than for the whole video.
- Studio: the pedestal is no longer buried in the backdrop and objects are seen whole (before, they were cut diagonally at the bottom).
- The object shot gets less close: tall objects no longer leave the frame.
- Clay and toy: an object that changes color between scenes no longer keeps the first one's color.
- `comparte` ending: if the text takes two lines, it no longer collides with your avatar. The `balanza` layer has a dark panel and larger letters so it can be read on any background.

## 2.0.0 {#v2-0-0}

<p class="fecha-version">November 24, 2026</p>

Morfeo is no longer limited to what it includes: your AI creates what the topic calls for and saves it forever.

<figure><img src="/img/looks.jpg" alt="3D render looks introduced in 2.0" loading="lazy" style="width:100%;border-radius:12px"><figcaption>3D render looks (comic, pixel, PS2, neon, ink, paper, sketch, clay and toy) and the template library</figcaption></figure>

- **[Custom-made elements and library](/en/guia/elementos-propios)**: 3D places (`defineAmbiente`, which grow with the
  story), 3D pieces, 2D backgrounds and characters of your own in `morfeo.config.mjs`, chosen automatically by their words.
  A library in `~/.morfeo/plantillas` that works in all your projects: `npx morfeo plantillas`, `plantilla guardar`,
  `usar`, `editar` (with `deshacer`) and `variante`. A new guide for your AI: `morfeo-plantillas`.
- **[Render looks](/en/guia/looks)**: the same 3D video as comic, pixel, PS2, neon, ink, paper, sketch, clay or
  toy. `look` in the script or `--looks comic,pixel` to produce variants.
- **View from above** in every place: `plano: 'cenital'`.
- **7 new formulas** ([Stories](/en/guia/historias#formulas)): `elige`, `despiertas`, `pausa`, `imagina`, `ranking`,
  `balanza` and `rant`.
- **8 new layers** ([Layers](/en/guia/capas#recursos-de-guion)): `opciones`, `balanza`, `panel-led`, `pausa`,
  `rebobinar`, `pie`, `comparte` and `parte2`.
- Videos at **60 frames per second** (smoother; the render takes longer). `realista` post-processing. Uniforms with
  `ropa2`, `patron` (stripes, halves, sash) and a number on the back; fuller stands.
- The render retries on its own if a tab gets stuck (and gives a clear error instead of hanging).
- New pieces in `morfeo/kit` for building places: `Gradas`, `TorreLuz`, `Porteria`, `Pasto3D`, `Marcador3D`,
  `Fila3D`, `Letrero3D`, `Fuego`.

**To move from 1.x to 2.0:** `npm install morfeo@latest` and `npx morfeo skills` (it brings the new guide for your AI). 1.x
scripts work the same. Two noticeable changes: videos come out at 60 frames (the render takes ~70% longer) and
the `video` layer uses that same clock. If you had a setting with a name now used by an element in your library,
the library's wins.

## 1.7.3 {#v1-7-3}

<p class="fecha-version">November 19, 2026</p>

- Meeting room: the light from the screen no longer burns out the face of whoever sits in front of it.
- The voice review no longer gives false warnings when the transcription splits a word into pieces.

## 1.7.2 {#v1-7-2}

<p class="fecha-version">November 19, 2026</p>

- The `video` layer starts with its scene (before, it followed the whole video's clock and in late scenes showed the end of the clip). New options for collages: `desde` (second of the clip), `velocidad`, `recortar`, `sombra` and `borde`.
- The new project template lists the 16 styles.

## 1.7.1 {#v1-7-1}

<p class="fecha-version">November 19, 2026</p>

- `npx morfeo estilos` describes the 16 styles (caricatura, linea, corporativo, pizarra and datos were missing) and the npm README explains the business styles, business layers, the 35 places, the background people and the uniforms.

## 1.7.0 {#v1-7-0}

<p class="fecha-version">November 19, 2026</p>

- **[Business, sports and life stories](/en/guia/temas-serios)**: the `linea` style (white on black) with `pictograma`, `icono-linea` (36 icons that draw themselves) and `leyenda`.
- **New places**: soccer, basketball, volleyball, baseball and tennis venues with full stands; `auditorio`, `teatro`, `conferencia`, `sala-juntas` and `vlog`. `ambiente: 'auto'` chooses them on its own.
- **Life stories**: `etapa` on a scene makes the person grow up (from child to adult) and changes their clothes (school, soccer player, hoodie, graduate, suit…).
- New 2D backgrounds: stadium, basketball court, theater, auditorium, meeting room, city at night, countryside, street, office and sea.
- **Business styles**: `corporativo`, `pizarra` and `datos`, with the layers `grafica` (bars, columns, line, area, donut), `kpi` and `proceso`.
- **Background people**: no 3D place looks empty; `publico: 'vacio' | 'poco' | 'normal' | 'lleno'` (or it detects it from the script).
- **Uniforms and gear** in 3D and 2D: sports with jersey, shorts, socks and cleats; 20 trades; `sostiene` puts balls, a bat, a racket, a microphone, a laptop or a trophy in the hand.
- 2D cartoon with 8 hairstyles; 5 more 2D backgrounds (classroom, open office, conference, vlog, store) and `fondos: 'auto'`.
- New page: [Gallery](/en/guia/galeria) with all the styles, places, backgrounds, uniforms, video types and formats.

## 1.6.0 {#v1-6-0}

<p class="fecha-version">November 18, 2026</p>

- **Places for stories**: `campamento` (a campfire with friends facing the fire) and `recamara` (alone in your bed: door, closet, window). A `correr` shot in the street and the neighborhood (the camera bounces with each step).
- **Day and night in every place**: `hora` lights a night place as daytime and darkens a day one; lightning lights up interiors.
- `plano: 'quien'` also in the living room and the campsite, and with the people of the place where the scene happens. The phone is lowered on the choice even if the story changes place.
- The missing-voice warning says which scene has no `quien`. «Son las tres…» (it's three o'clock…) counts as a hook.

## 1.5.0 {#v1-5-0}

<p class="fecha-version">November 18, 2026</p>

- **[First-person stories](/en/guia/primera-persona)**: the inside of the `combi`, seated people with names and changes per scene, your phone with screens (chat, call, gallery, photo, location and security camera) and `acercar`.
- 22 characters, 19 outfits, expressive faces and gestures (`shh`, `saludar`, `señalar`, `cubrirse`).
- Monsters and animals on the set (`figuras`), suspense lights per scene, `suspenso` and `terror` music and `sonidos` per scene.
- Voices: ElevenLabs v3 with emotion per line, voice search by tone, age and use, and `morfeo costo` with `--tope`.

## 1.4.0 {#v1-4-0}

<p class="fecha-version">November 18, 2026</p>

- **Cast**: one voice per character (final and draft), with a name and color; the scene says `quien` is speaking.
- **Interactive series**: `morfeo serie iniciar / estado / voto / terminar`; the part with a choice waits for the vote before the next one.
- `morfeo perfil` makes the account's profile picture with AI.

## 1.3.0 {#v1-3-0}

<p class="fecha-version">November 18, 2026</p>

- **[The object, inside the scene](/en/guia/ambientes#el-objeto-del-que-se-habla-dentro-de-la-escena)**: `objeto: 'consola'` puts it on the set (on the desk, the counter or the pedestal) with the camera on it, instead of a 3D object layered on top. With `ambiente: 'auto'` it appears on its own when named.
- **Settings `estudio` and `cueva`**: a display pedestal for the main object, and a cave with torches and crystals. `auto` recognizes «cueva», «caverna», «mina», «calle» and «esquina».
- **[Calendar](/en/guia/publicar#calendario-de-temas)**: `npx morfeo calendario --dias 30`, one topic a day without repeating what is done.
- **[Series](/en/guia/publicar#series-de-varias-partes)**: `npx morfeo serie "tema" --partes 4`, linked videos.
- **[Carousel and thread](/en/guia/publicar#un-video-varias-publicaciones)**: `npx morfeo carrusel <id>` produces the images of the key moments and the thread for X/Threads.

## 1.2.1 {#v1-2-1}

<p class="fecha-version">November 17, 2026</p>

- **[Technical blueprint](/en/guia/ambientes#plano-tecnico-plano)**: the `plano` setting with a blue background and grid, a wireframe skyscraper that assembles floor by floor (`armado`), a tower crane, orange CAD annotations and a "Comando: _LINE_" bar. In the kit: `Alambre`, `Cuadricula`, `BarraCAD` and `post: 'plano'`.
- **[Golden date plaque](/en/guia/mundo#estilos-de-rotulo)**: `rotuloEstilo: 'placa'` (with `rotuloPie`) and `fecha` with `estilo: 'placa'`, for documentary dates: "1898", "13 DE AGOSTO / DE 1971".

## 1.2.0 {#v1-2-0}

<p class="fecha-version">November 17, 2026</p>

- **[Daytime settings](/en/guia/ambientes)**: `laboratorio`, `salon`, `parque` and `barrio`, with their sunlight and background sound (birds, fountain, bubbling, cars).
- **[Changing place in a video](/en/guia/ambientes#cambiar-de-lugar-dentro-de-un-video)**: `ambiente` on a scene takes the story to another set, which opens with its wide shot.
- **[Generated landscapes](/en/guia/ambientes)**: `isla`, `montana`, `playa`, `desierto`, `bosque`, `nevado`, `oceano` and `ciudad`, with rippling water and a drone camera.
- **[`ambiente: 'auto'`](/en/guia/ambientes#que-el-lugar-siga-a-la-historia-ambiente-auto)**: each scene goes to the place it talks about.
- **[Weather, seasons and disasters](/en/guia/ambientes#clima-estaciones-y-desastres)**: rain, snow, storm, fog, wind; spring, autumn, winter; flood, fire, earthquake, tornado, volcano, meteorite and heat, with their sound.
- **[Lines of people and signs](/en/guia/ambientes#filas-y-letreros)**: a line of different people and the name of the store or brand.
- **[Games, documents and flags](/en/guia/capas#juegos-documentos-y-banderas)**: the game screen in motion (tetris, comecocos, invasores, pong, snake…), sheets with text, a signature and a stamp, and waving flags of 27 countries.
- **[Video game figures](/en/guia/recursos)**: comecocos, ghosts, tetrominoes, invaders, mushroom, block, pipe… and `buscar: 'bandera de japón'`.
- **[Several copies](/en/guia/capas#varias-copias)**: `cantidad: 4` repeats an object in an arrangement (row, grid, pile, circle or scattered).
- **A person with a name**: `persona: {nombre: 'Satoru Iwata', sub: 'presidente de Nintendo'}`.
- **[Several characters](/en/guia/ambientes#persona)**: 10 people with different skin, hair, clothes, glasses or beard; each video takes a different one, or you choose with `persona: 'ana'`. `Persona3D` adds `peinado`, `lentes`, `barba` and `bata`.

## 1.1.0 {#v1-1-0}

<p class="fecha-version">November 17, 2026</p>

- **[Draft voice](/en/guia/estudio#aprobar-sin-gastar-tu-voz-de-pago)**: `previa` and `animatica` use a free voice even if the video uses ElevenLabs or OpenAI, so you don't spend credits while approving. `--voz-final` and `render --borrador`.
- `npx morfeo voces --elevenlabs`: the most used voices in Spanish with their ID, by accent and gender, with optional samples.
- `npx morfeo estilo --desde https://tusitio.com`: your website's colors and font in `estilo.json`.
- `revisar` also warns about empty strips at the edges and white flashes on cuts.

## 1.0.0 {#v1-0-0}

<p class="fecha-version">November 17, 2026</p>

The first stable version: everything from the 0.x versions together, tested from end to end (one video per style, a full
batch and a new project installed from the package).

- **Music without static.** The cymbals and claps in the generated music were white noise up to 22 kHz, and the background rain in the
  settings was almost as loud as the music. Now they are filtered and the rain is much quieter: the
  hiss dropped from 2.7% to 0.03% of the power in `chillpop`.
- **`caricatura` style**: big-headed 2D characters (the `caricatura` layer, with expressions, poses and a talking mouth)
  and uppercase subtitles.
- **First person**: `ambiente: {nombre, pov: {sostiene: 'movil', manos: 'ambas'}}` puts your hands on camera.
- **`fila` layer**: people holding hands who enter one by one, for collective challenges.
- **[Your essence: taste and settings](/en/guia/esencia)**: how to make your videos sound and look like you, and a
  more complete `gustos.md` in new projects.
- **Fix:** projects stored behind a symbolic link (such as macOS temporary folders) couldn't find
  Morfeo's files when rendering with custom components.
- The home page shows live npm downloads and GitHub stars.

## 0.9.0 {#v0-9-0}

<p class="fecha-version">November 17, 2026</p>

- [Recorded sound effects](/en/guia/capas#sonido): 44 by Kenney (CC0), which download on their own. They play on stamps, counters, coins, video game objects, each `enfasis` and the ending; ask for one with `sonido: 'moneda'`, `'error'`, `'victoria'`…
- “Did you already know?” ending: `{type: 'cta', pide: 'sabias', si: 'PINZA', no: 'CABLE'}`.
- Layers `marcador` (the running joke that keeps adding up) and `hora` (a clock with a place for series), and `habla` on the scene to put the speaker's name above the subtitle.
- `cuerpo` piece: an X-ray human body that highlights an organ and can run. That makes 158.
- Formulas `dia` ("A day in the life of…") and `reto` (a collective goal with followers).
- Each video's `.txt` has text ready for TikTok, YouTube Shorts and Instagram Reels.

## 0.8.0 {#v0-8-0}

<p class="fecha-version">November 15, 2026</p>

- [Exits](/en/guia/animacion#entrada-y-salida) with the same types as the entrances (`rebote`, `caer`, `girar`, `enfocar`, `bajar`, sliding up or down). Now they leave accelerating, like something going away, and accept `duracionSalida` and `curvaSalida`.
- `enfasis`: one-off hits on a word without moving the layer from its spot (`pop`, `sacudir`, `saltar`, `girar`).
- `anticipar`: before `mover` or `escalar`, the layer winds up in the opposite direction.
- `mover` and `escalar` accept `curva: 'resorte'` (overshoots and settles) and `'seca'`.
- [`escalonar`](/en/guia/animacion#escalonado) on the scene (or in the style): layers that enter at the same time do so one after another.

## 0.7.2 {#v0-7-2}

<p class="fecha-version">November 15, 2026</p>

- Searching for "control" now gives a video game controller and not an arcade basket. Model search stopped matching words that only start the same way ("gamepad" isn't "game"); butterfly, baseball, wallet, suitcase and others were also fixed.
- 12 more [pieces in code](/en/guia/recursos#piezas-de-ingenieria): controller, console, cartridge, headphones, stopwatch, thermometer, brush, wallet, safe, pill, fireworks and tag. That makes 157.

## 0.7.1 {#v0-7-1}

<p class="fecha-version">November 14, 2026</p>

- Videos with a [setting](/en/guia/ambientes) and `'cine'` post-processing now render on Windows: the background blur exhausted the graphics card after ~30 seconds.
- A very large `tamano` on a `modelo` or `recurso` layer is now an error with an explanation: it is the object's scale (1 = normal); the on-screen size is set with `ancho`.

## 0.7.0 {#v0-7-0}

<p class="fecha-version">November 14, 2026</p>

- [Skills for your AI](/en/guia/skills) inside the package: `morfeo-guion` (hooks, story for retention, ending), `morfeo-animacion` (timing, curves, staggering, camera), `morfeo-3d` (light, materials, framing) and `morfeo-video` (the complete route).
- The `npx morfeo skills` command to install or update them; `npx morfeo nuevo` already includes them.
- The template's `AGENTS.md` says which guide to open at each step, for Claude Code, Codex or another AI.
- `revisar` looks at the backup hooks: it suggests leaving three and warns if they repeat the main one's opening. It also recognizes discovery and experiment hooks ("Dentro de tu…", inside your…; "Probé…", I tried…).
- `guion` with AI writes backup hooks from different archetypes.

## 0.6.7 {#v0-6-7}

<p class="fecha-version">November 14, 2026</p>

- Nine more [pieces in code](/en/guia/recursos#piezas-de-ingenieria), the ones that still had no model: lake, bubble, code, muscle, doctor, stationary bike, confetti, health registration and submarine cable. That makes 145.

## 0.6.6 {#v0-6-6}

<p class="fecha-version">November 14, 2026</p>

- 51 more [pieces in code](/en/guia/recursos#piezas-de-ingenieria), for what no library had: music (guitar, piano, drum, trumpet), animals (octopus, jellyfish, turtle, bird, owl), motorcycle, sports, office and school (scissors, map, calculator, diploma, graduation cap), industry (treatment plant, refinery, oil well, substation) and space (galaxy, comet). With the previous ones, that makes 136.
- The brain and the dam were remade: they are easier to recognize.

## 0.6.5 {#v0-6-5}

<p class="fecha-version">November 14, 2026</p>

- 35 [engineering pieces](/en/guia/recursos#piezas-de-ingenieria) made in code, to explain how a house, a city or a console works: valve, faucet, water tank, boiler, switch, outlet, panel, transformer, chip, motherboard, graphics card, gears, motor… `recurso` finds them by their Spanish name.
- Another 50 pieces in code for science and the body (atom, DNA, cell, virus, brain, lungs), console (disc, USB, HDMI cable, VR headset), house and city (gas tank, security camera, cell tower, dam, elevator) and transport (bus, helicopter, submarine, bicycle).
- Kenney goes from 12 to 49 kits (about 3,100 more models): a factory with belts and robot arms, industrial and commercial city, modular buildings, trains, space station.
- Two new libraries for [`recurso`](/en/guia/recursos) in the `3d` style, both CC0: Quaternius (about 1,500 models: animals, dinosaurs, fish, spaceships, robots, role-playing items, interiors) and KayKit (about 900: characters, dungeon, city, furniture, restaurant, space base).
- Searching by topic brings the whole pack: `dinosaurio` returns the pack's six even if the file is called "Trex".
- Models with a skeleton (animals, characters) are now centered and scaled like the rest; before, they could come out huge and cropped.
- The dictionary adds animals, fantasy, space and ships: `rana`, `venado`, `caballero`, `esqueleto`, `torreta`, `velero`, `panel solar`…

## 0.6.4 {#v0-6-4}

<p class="fecha-version">November 14, 2026</p>

- When it finishes, `render` deletes the temporary bundle Remotion leaves (about 350 MB per render, which used to stay in the system's temporary folder) and, when it starts, those older than a day.
- It keeps only the two most recent bundling caches in `node_modules/.cache`; before, one of about 300 MB piled up with every Morfeo update.

## 0.6.3 {#v0-6-3}

<p class="fecha-version">November 14, 2026</p>

- Two new [settings](/en/guia/ambientes): `tienda` (a video game store with a wall of games, counter, demo TV and neon) and `calle` (a street at night with rain, a shop with a display window, a street lamp and a car), each with its background sound.
- `render --revisar`: when each video finishes, it makes its contact sheet and reviews it, in a single step.
- `render --cambiados`: redoes only the videos whose script or components changed since their last render.
- Videos with post-processing (settings, `post: 'cine'`) render about 14% faster, with no visible change.
- With a setting, template headlines have a dark outline: they can be read over any background on the set.
- The two-line "Escribe PALABRA" (write WORD) ending no longer overlaps the text below.
- `MORFEO_TIEMPOS=1` shows how long each phase of the render took (audio, bundling, video, thumbnail).

## 0.6.2 {#v0-6-2}

<p class="fecha-version">November 14, 2026</p>

- Dark-text styles (such as `explicativo`) can be used with a [setting](/en/guia/ambientes): the text switches to light on its own. Your `tema` settings still win.
- With a setting, a soft shadow at the top (subtitles and headline) and a darkened ending: white text can be read even if the set is bright, like the office.
- The two-line `titular` no longer covers its label: it measures the text with the real font and raises it as needed.
- In the arcade, scenes with an icon in the center use shots without the person behind.
- `sello` accepts `fondo` to put a box behind it on light backgrounds.
- `revisar` no longer flags a daytime scene with a pastel sky as "covered".

## 0.6.1 {#v0-6-1}

<p class="fecha-version">November 13, 2026</p>

- Two new [settings](/en/guia/ambientes): `taller` (a repair bench with an open controller, soldering iron, magnifier and tools) and `oficina` (desks with a monitor, a sunset window and a whiteboard), each with its background sound.
- Between scenes the setting's camera cuts hard: travelling from one shot to another could go through walls and furniture.
- Each camera cut has a soft whoosh.
- Better framed shots: the bedroom TV with the player from behind, the face from farther away and no chair backs blocking the shot.

## 0.6.0 {#v0-6-0}

<p class="fecha-version">November 13, 2026</p>

**Living background** (see [3D settings](/en/guia/ambientes))
- `ambiente: 'cuarto-gamer' | 'sala' | 'arcade'`: complete 3D sets as the background of any video, with a life of their own (a TV that casts light, LEDs, rain, dust, a cat) and background sound.
- A person on the set who reacts to what is said (question, surprise, celebration).
- 3D post-processing (`post: 'cine' | 'miniatura' | 'suave'`): blurred background, glow and vignette.

**Camera with rhythm**
- A different angle in each scene and a hard cut on the key word in long scenes (`plano`, `cortes`).
- A camera hit when a `sello` or `pixel` title drops (`golpe`).
- Clear lens: the camera moves forward if something blocks the lens. `tomaA()` calculates a shot where the whole object fits.
- 3D labels with `en: 'palabra'`: they appear together with their object.

**Reviewing without redoing everything**
- `npx morfeo animatica <id>`: the whole video at 1/3 size and its contact sheet. `render --escenas 5-7`: only those scenes.
- `revisar` warns about the "slideshow" risk and, in the MP4, about black, blocked, blank or still frames.
- A template with `gustos.md`: your style rules, which the AI follows in every video.
- New kit pieces: `Tele3D`, `Gato3D`, `Chip`, `Ventilador`, `Escritorio`, `Puerta`, `Audifonos`, `Nube3D`.

**Fixes**
- A 3D object that doesn't exist now looks for its 2D version before a realistic one (no more photorealistic statues in a flat video).
- The X-ray suggestion in "demuéstralo" only appears if the script talks about what is inside.

## 0.5.1 {#v0-5-1}

<p class="fecha-version">November 13, 2026</p>

**Fixes**
- 3D videos without ghost text: with the graphics card, videos that use 3D render at most 3 frames at a time (with more, some frames came out with titles or subtitles from earlier frames). Almost as fast; `render.concurrencia` or `MORFEO_CONCURRENCIA` still change it.
- `morfeo revisar` now recognizes "tú" and other accented second-person forms.
- The length tips for long format name the formula and its range (for example, biography 90–180 s).
- The package page on npm points to the documentation at morfeo.ureck.dev.

## 0.5.0 {#v0-5-0}

<p class="fecha-version">November 13, 2026</p>

**From topic to finished reel** (see [the guide](/en/guia/estudio))
- Each project comes with instructions for Claude Code and Codex: «Configúrame» (set me up) and «Hazme un video sobre…» (make me a video about…).
- `npx morfeo estilo`: a page to create your style (name, initials, colors, font, voice, rhythm and ending) with a preview.
- `npx morfeo guion "tema" --investigar`: every fact with its source, searched on the web.
- `npx morfeo previa <id>`: only the hook, to approve it before the full render.
- `revisar` checks that the voice said the script and that nothing ends up under the apps' buttons; `hoja --zona` paints them.
- A cover with your brand (`<título> (portada).jpg`) and post text with sources and 3 backup hooks.
- The `linea` layer (timeline), a `tierra` that flies to the place and 8 new sound effects.

## 0.4.0 {#v0-4-0}

<p class="fecha-version">November 12, 2026</p>

**Every story formula, with its base ready** (see [Stories, series and formulas](/en/guia/historias))
- 11 formulas measured in reference videos: `construiste`, `recomendable`, `escalada`, `supervivencia`, `experimento`, `misterio`, `demuestralo`, `mito`, `roast`, `serie` and `biografia`. `npx morfeo formulas` lists them.
- `npx morfeo guion "tema" --formula serie`: the AI follows the formula's skeleton (and already uses stamps, steps, pixel and X-rays). Without `--formula`, it chooses the one that fits best.
- `formula: 'serie'` in the script: `morfeo revisar` gives advice specific to each formula.
- `npx morfeo nuevo-video mi-video --look serie` (or `mito`, `escalada`, `biografia`, `construiste`): bases that already render.

**Interactive series and documentary**
- New layers: `bloqueo` (a lock screen with a year jump and notifications), `llamada`, `recuento` (what people voted), `capitulo` (end of chapter with A/B and a schedule), `vigilancia`, `cintillo`, `fecha`, `calendario`, `dividida` (A | B screen) and `tierra` (a globe that spins and drops a pin).
- `lugares`: several worlds in one video; each scene picks its own with `lugar`, and the camera cuts or uses the transition on changing.

**Kit for building** (`morfeo/kit`)
- `Aparece` (pieces that fall with a bounce or grow on their word), `Multitud3D` (hundreds of figures in a single piece), `Mano3D` (a first-person hand that presses a controller), and `Rueda`, `Motor`, `Asiento`.

**Fixes**
- The `paso` and `pixel` titles no longer overlap the subtitles at the top, and `sello` moves away from the mid-height subtitle.

## 0.3.4 {#v0-3-4}

<p class="fecha-version">November 12, 2026</p>

**Stamps and image modes** (see [X-ray, blueprint and hologram](/en/guia/mundo#rayos-x-plano-y-holograma))
- New titles: `sello` (a tilted rubber stamp that slams down, with its sound), `paso` (a headline at the top left with a numbered badge, `rotuloPaso`) and `pixel` (a video game font in a colored box). `rotuloColor` and `rotuloY` for all of them.
- Image modes per scene: `modo: 'rayosx' | 'plano' | 'holograma'`, with `modoEn` and `modoHasta` by word and an entry sweep. They work in 2D, 3D and custom components.
- `palabra` and `pop` subtitles: `coloresClave` rotates colors among the key words.
- Validation: title styles and modes that don't exist, `rotuloPaso` without `paso` and `modoEn` without `modo` are reported before rendering.

## 0.3.3 {#v0-3-3}

<p class="fecha-version">November 11, 2026 · includes the changes from 0.3.2, which wasn't published separately</p>

**Videos ready to upload**
- Finished videos are named after their title: `salida/El cachalote, el gigante del océano.mp4` (with their `.jpg` and `.txt`). YouTube and TikTok take the file name as the title when uploading. `render.nombreArchivo: 'id'` goes back to naming by id.
- Videos you already had with the id, or with a title you changed, are renamed on their own without rendering again. Two equal titles get " (2)".
- The name is cleaned so it works on Windows, Mac and Linux (it keeps accents and emojis).

**Clean render**
- One render at a time per computer: if you run two, the second waits its turn. Two renders using the graphics card at once left pieces of text from other frames (ghost titles or subtitles).
- 3D reflections are applied from the first frame (before, the start of some sections came out darker).
- Your components can import `three` and `react` even if your project doesn't have them installed.
- `morfeo revisar` recognizes more second-person phrases ("¿sabías…?", "crees", "pagarías").

## 0.3.1 {#v0-3-1}

<p class="fecha-version">November 11, 2026</p>

**Mass production**
- `npx morfeo nuevo-video <id> --look 2d|3d`: creates the script and its world from a base that already renders and registers the component in `morfeo.config.mjs`. `morfeo nuevo` now includes `ejemplo-2d` and `ejemplo-3d`.
- A batch that doesn't stop: if one video fails, the others continue; at the end you see which ones failed, and `render --solo-fallidos` retries only those.
- A warning before rendering when a word-based moment (`en`, `rotuloEn`, `hasta`…) isn't in what the voice says or in the `show`.
- Clearer validation: unregistered components, `toma` without `mundo`, `medida`, `trazo`, `cta pide`, `calidad`, `tags`.
- Quality per video: `calidad: 'alta' | 'media' | 'ligera'` (or `render.calidad`); videos with `mundo` use `media` by default and weigh less.
- `salida/<id>.txt` with the title, `descripcion`, `tags` and credits ready to publish.
- Automatic sounds depending on how each layer enters (`sonido: false` turns them off); a new `golpe` effect.
- Faster: if the voice is already cached, the audio is prepared in a single pass (about 40% less waiting when rendering again).
- A layer's text that doesn't fit shrinks on its own (the longest word, or more than `maxLineas` lines); `ajustar: false` turns it off.

**A kit for any topic, in 2D or 3D** (see [World, annotations and structure](/en/guia/mundo#kit-para-escenas-a-medida))
- 2D characters: `Persona2D` with 8 expressions (happy, sad, angry, surprised, afraid, asleep, thoughtful, neutral), 7 poses, a mouth that moves while speaking and changes by word; `Multitud` and a dialogue `Globo` (with `en` and `hasta`).
- Ready-made 2D sets: `CiudadNoche`, `Cuarto`, `Campo`, `Calle`, `Oficina` and `Mar` (surface or seabed).
- 3D: `Persona3D` with a face and the same expressions and poses, `Ciudad` (by day or night), `Camino` and `Cuarto3D`.
- Charts that draw themselves: `GraficaBarras`, `GraficaLinea`, `Comparacion` and `Lupa`.
- The names `Persona` and `Coche` are still the diorama's (0.3.0).

**Fixes**
- Windows: Whisper now works (Remotion left its binaries in another folder and the render crashed); its download progress stays on a single line.
- An installation from npm no longer asks for `npx morfeo instalar` again because of line-ending differences (CRLF/LF).
- Sound effects land at their moment with `en: 'palabra+0.3'`, `'voz'` or `'fin'`, and with accented words.
- `hoja` accepts relative paths.

## 0.3.0 {#v0-3-0}

<p class="fecha-version">November 11, 2026</p>

**3D model: explainers in a low-poly diorama**
- New style **`maqueta`**: one word at a time in the center (Title Case, soft shadow), white titles with an outline or in a tilted dark pill (`rotuloEstilo: 'pastilla'`), quick cuts. See [3D model](/en/guia/maqueta).
- Diorama kit (`morfeo/kit`): `Maqueta` (a floating island with strata, grass and flowers), `Modelo` (any `.glb` or library resource, with its animations), `Persona`, `Coche`, `Trafico` (cars that queue at a barrier or a red light), `Pluma`, `Corte` (X-ray), `Gotas`, `Confeti3D` and `Linterna`.
- `Lienzo3D` with `hora` (day → sunset → night) and `etiquetas`: pills with an arrow attached to 3D points that follow the object when the camera moves. `proyectar()` says where a 3D point lands on the screen.
- New data cards: `reloj`, `cronometro`, `termometro`, `recipientes`, `ficha` (ID card), `checklist` and `mapa`.
- `morfeo revisar` understands long format: in `maqueta` (or `formato: 'largo'`) 90–130 s is fine and it asks for a camera cut every 2–3 s.
- Titles: `tema.rotulo` (`estilo`, `inclinar`, `y`, `tam`) and, per scene, `rotuloEstilo` and `rotuloInclinar`. Subtitles with `mayusculas: 'inicial'`, and `contorno: 0` uses a soft shadow.

## 0.2.1 {#v0-2-1}

<p class="fecha-version">November 11, 2026</p>

**Whisper installs the first time**
- `npx morfeo instalar --whisper` first checks that `git`, `make` and `cmake` are there. On a Mac with Homebrew, if `cmake` is missing, it asks and installs it.
- If compilation fails, it no longer leaves the folder half done: the next attempt starts clean (before, you had to delete `~/.morfeo/whisper` by hand).

## 0.2.0 {#v0-2-0}

<p class="fecha-version">November 10, 2026</p>

**Videos that look produced**
- **A world per video**: `mundo: [...]` and `toma` on each scene; the camera travels between shots instead of changing background. See [World, annotations and structure](/en/guia/mundo).
- **Kit** (`morfeo/kit`) for building custom scenes: illustrated 2D with parallax and 3D (`Lienzo3D`, terrain, pipes with water, houses, table, piles).
- **Annotations**: `dato`, `medida`, `trazo`, `contorno`, `fuente`, `seccion`, `insignia`, `sello`, `nombre`, `accion`, `cursor` and `terminal`; `sigue` attaches one layer to another.
- **Text on two levels**: the `seleccion` subtitle (small, at the top) with `claves`, and a big `rotulo` per scene. `serie` puts a fixed pill at the top.
- **An ending that asks for something**: `{type: 'cta', pide: 'comenta', palabra: '…'}` or `pide: 'comparte'`.
- Transitions `barrido`, `empuje`, `mascara` and `destello`; curves `resorte` and `seca`; a `post` finish (tint, light, edges).

**Structure and review**
- `npx morfeo revisar`: advice on hook, rhythm, questions and ending measured in viral videos (also when rendering; `render.consejos: false` turns it off).
- `npx morfeo hoja <id>`: a PNG contact sheet of the video.
- The AI script aims for ~45 s, and adds titles, key words and an ending that asks for something.

**Faster on Windows**
- The graphics card (`angle`) is the default mode on Windows too (~4× faster) and more frames are rendered in parallel. `MORFEO_CONCURRENCIA=n` forces it.

**The look changes**
- The default subtitles for documental, ilustrado, historia and mesa are now small and at the top (`seleccion`). For the earlier look: `tema: {subtitulos: {tipo: 'karaoke', y: 330, tam: 54}}`.
- The `3d` style uses `pop` subtitles of up to 3 words (before, one word at a time).

## 0.1.3 {#v0-1-3}

<p class="fecha-version">November 10, 2026</p>

**Resources that are harder to break**
- If a resource isn't available in the requested 2D variant, it tries the other 2D variants before using a 3D model.
- New 2D variant `plano`: flat illustration with a huge number of animals and objects.
- A resource that isn't in any library no longer stops the render: it warns and skips the layer.
- Dictionary (Spanish words): televisión, tele, tv, monitor, pantalla, cd, disco, dvd, tablet, consola portátil, cartucho, joystick, arcade, vida, nivel, bloque, hongo and more.
- Flat external models (a controller lying down) are raised toward the camera, and framing ignores cables and long loose parts.

**Fixes**
- `pop` subtitle: words no longer stick together when the active word grows.

## 0.1.2 {#v0-1-2}

<p class="fecha-version">November 10, 2026</p>

**2D and 3D objects without drawing anything**
- A resource library with a thematic dictionary in Spanish (19 themes): `{tipo: 'recurso', buscar: 'tubería', estilo: '3d'}`.
- Low-poly 3D by Kenney (~1,400 models), realistic 3D by Poly Haven (~500 with textures), 2D by Iconify (200 thousand+, in 17 visual styles) and optional Poly Pizza.
- A shared cache in `~/.morfeo/biblioteca` and automatic credits in `salida/creditos.md`.
- `npx morfeo recursos temas` and `npx morfeo recursos buscar "pizza" --3d`.
- 20 3D objects made in code (trophy, rocket, heart…) and construction pieces: a pipe with flowing water, a brick wall, beam, column, staircase, slab, tank and ground section.
- The AI script chooses objects from the dictionary according to the topic; emojis are left as a last resort.

**Illustrated sets**
- Forest, room, apartment, tunnel and hallway, animated, as a background (`{tipo: 'escenario'}`) or as a layer.
- `serie`, `ilustrado` and `historia` use them by default.

**Fixes**
- A scene with only `say` (no layers) is now valid.
- A character, pose, set or 3D object that doesn't exist is reported before rendering.
- More readable chat and less dark 3D metals.

## 0.1.1 {#v0-1-1}

<p class="fecha-version">November 10, 2026</p>

**Faster, more stable render**
- On a Mac with Apple Silicon it uses the GPU by default (about 4 times faster); if it fails, it retries with the CPU.
- Safe concurrency and an automatic retry if the browser crashes.
- Progress is visible without an interactive terminal too.
- A thumbnail from when the first scene is complete and without subtitles (`miniaturaEn`).

**Errors before rendering**
- Voices that don't exist, with suggestions ("did you mean em_alex?").
- Files in `assets/` that don't exist.

**Visual fixes**
- `escribir` no longer shows the highlight's `**`.
- `3d` style readable over a light sky.
- The `eleccion` buttons no longer overlap the `serie` subtitles.
- A phone without an image shows an app screen; a fixed paper texture (the `explicativo` style weighed 10 times more).
- Changing only part of a theme (for example `tema: {subtitulos: {tipo: 'bloque'}}`) no longer erases the rest.

**New:** the `ventana` layer, a circular porthole with a metal rim.

## 0.1.0 {#v0-1-0}

<p class="fecha-version">November 9, 2026</p>

First version: 10 styles, a layer engine, Kokoro/ElevenLabs/OpenAI voices, music, subtitles, AI scripts,
characters, HUD, 3D and custom components.

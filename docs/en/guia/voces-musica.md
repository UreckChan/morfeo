---
description: 'Voices and music in Morfeo: free Kokoro voices, free Microsoft Edge Neural TTS (viral Roblox-style voice), ElevenLabs, OpenAI or your own recording, and generated rights-free music.'
---

# Voices, music and effects

<Pide guia="voces-musica" />

## Kokoro voices (free, on your computer) {#voces-kokoro-gratis-en-tu-computadora}

```js
voice: 'em_alex'                                  // one voice
voice: [['em_alex', 0.6], ['am_michael', 0.4]]    // a mix: your own timbre
voice: './voces/mi-voz.npy'                       // your own Kokoro voice style (510×1×256)
```

The name shows the language (1st letter) and the gender (2nd letter): `e` Spanish, `a` US English, `b` British English,
`f` French, `i` Italian, `p` Portuguese, `j` Japanese, `z` Chinese and `h` Hindi; `f` is female and `m` male.

- **Spanish:** `em_alex`, `ef_dora`, `em_santa`.
- **To mix with the Spanish ones:** `am_michael`, `am_onyx`, `am_puck`, `am_eric`, `am_liam`, `am_adam`, `bm_george`,
  `af_heart`, `af_bella`, `af_nova` and `af_sarah`.

| Video field | What for |
|---|---|
| `speed` | Voice speed (1.2 by default) |
| `lang` | Pronunciation language: `es`, `en-us`, `en-gb`, `fr-fr`, `it`, `pt-br`, `ja`, `cmn` or `hi`. A script in English is detected on its own |

Define aliases so you don't repeat mixes, in `morfeo.config.mjs`:

```js
voces: {narrador: [['em_alex', 0.6], ['am_michael', 0.4]]},
```

and in the video use `voice: 'narrador'`.

## Edge and TikTok voices (free, over the internet) {#voces-gratuitas-de-edge-neural-tts-y-tiktok-viral-sin-api-key}

Besides Kokoro, there are two free families with no account or key. The difference is where the text of your script goes:

| Voice | Where it is generated | What it asks for |
|---|---|---|
| Kokoro (`em_alex`, `gratis`…) | on your computer | nothing; nothing leaves your machine |
| Edge (`edge-…`, `roblox`) | on Microsoft's servers | internet; Morfeo tells you when you use it |
| TikTok (`tiktok-…`) | on a third party's server, which isn't TikTok | your permission: `terceros: true` |

### Microsoft Edge Neural TTS (`edge`) — Roblox storytimes and ultra-natural narrators {#microsoft-edge-neural-tts-edge-—-storytimes-roblox-y-narradores-ultra-naturales}

```js
voice: 'roblox'                                                           // es-MX-JorgeNeural (+12%, Roblox storytime)
voice: 'edge-andrew'                                                      // en-US-AndrewMultilingualNeural (warm, very natural in Spanish)
voice: 'edge-brian'                                                       // en-US-BrianMultilingualNeural (friendly narration in Spanish)
voice: 'edge-dalia'                                                       // es-MX-DaliaNeural (+10%, female, MX)
voice: 'es-ES-AlvaroNeural'                                               // any Edge *Neural voice works directly
voice: {proveedor: 'edge', voz: 'es-MX-JorgeNeural', velocidad: '+15%', tono: '+2Hz'}
```

Run `npx morfeo voces --edge` to see the 14 ready-made aliases (`roblox`, `edge-andrew`, `edge-brian`, `edge-ava`, `edge-emma`, `edge-jorge`, `edge-dalia`, `edge-alonso`, `edge-paloma`, `edge-alvaro`, `edge-elvira`, `edge-tomas`, `edge-gonzalo`). If a video uses `estilo: 'roblox'` without `voice`, Morfeo automatically activates `es-MX-JorgeNeural` (`+12%`). `edge-tts` is installed by `npx morfeo instalar` (or automatically the first time you use it).

### Viral TikTok voices (`tiktok`) — the classic TikTok voices in Spanish and English {#voces-virales-de-tiktok-tiktok-—-las-voces-clasicas-de-tiktok-en-espanol-e-ingles}

```js
voice: 'tiktok'                                                           // es_mx_002 (the classic viral male voice of TikTok Mexico)
voice: 'tiktok-julio'                                                     // es_male_m3 (Latin American narrator)
voice: 'tiktok-mujer'                                                     // es_female_f6 (female, in Spanish)
voice: 'tiktok-es'                                                        // es_002 (Spain)
voice: 'tiktok-ghostface'                                                 // en_us_ghostface (horror / Scream)
voice: {proveedor: 'tiktok', voz: 'es_mx_002', tempo: 1.12, terceros: true}   // with permission and optional tempo
```

Without permission, the render stops and tells you why. You can grant it on the voice (`terceros: true`) or for the whole
project with `MORFEO_VOZ_TERCEROS=1` in the `.env`. The server may keep the text or stop working: don't use it with private scripts.

Run `npx morfeo voces --tiktok` to see the 15 available aliases (`tiktok`, `tiktok-mx`, `tiktok-es`, `tiktok-julio`, `tiktok-mujer`, `tiktok-joven`, `tiktok-mama`, `tiktok-jessie`, `tiktok-narrador`, `tiktok-comedia`, `tiktok-emocion`, `tiktok-ghostface`, `tiktok-stitch`, `tiktok-rocket`, `tiktok-cody`). You can also pick them directly in `npx morfeo estilo`.

## ElevenLabs (API, CLI with OAuth, or MCP), OpenAI or your own service {#elevenlabs-api-cli-con-oauth-o-mcp-openai-o-tu-servicio}

Morfeo supports **three ways to connect ElevenLabs**, depending on how you prefer to work:

1. **With an API key (directly in `npx morfeo render`):** put `ELEVENLABS_API_KEY=...` in your project's `.env` file.
2. **With the ElevenLabs CLI (OAuth in the browser, without copying API keys):**
   ```bash
   npm install -g @elevenlabs/cli        # or on Mac: brew install elevenlabs/tap/elevenlabs
   elevenlabs auth login                 # opens the browser and signs you in
   ```
   In your script use `voice: {proveedor: 'elevenlabs', modo: 'cli', voz: 'TU_VOICE_ID', modelo: 'eleven_v4', tempo: 1.15}` (or simply leave `ELEVENLABS_API_KEY` out of `.env` and Morfeo will use your CLI session automatically).
3. **With the ElevenLabs MCP (`https://api.elevenlabs.io/v1/mcp`):** connect the official remote server in Antigravity, Claude Code and Codex with a single command:
   ```bash
   npx morfeo mcp elevenlabs
   ```
   (It also works in Claude Desktop, ChatGPT and Grok Build by adding the remote connector `https://api.elevenlabs.io/v1/mcp`). With MCP connected, your agent can list voices, generate the `.mp3` files directly (taking advantage of any current MCP discounts) and pass them to Morfeo in each scene with `audio: './...'`.

To choose an ElevenLabs voice without searching by hand:

```bash
npx morfeo voces --elevenlabs                     # the 20 most used in Spanish, with their IDs
npx morfeo voces --elevenlabs --acento mexicano --muestras 5   # plus a sample of the first 5 in salida/voces/
```

Samples cost around 60 characters each; the list costs nothing. While you approve a video, `previa` and
`animatica` use a free draft voice ([how](./estudio#aprobar-sin-gastar-tu-voz-de-pago)).

```js
voice: {proveedor: 'elevenlabs', voz: 'TU_VOICE_ID', modelo: 'eleven_multilingual_v2'}   // ELEVENLABS_API_KEY
voice: {proveedor: 'openai', voz: 'nova', instrucciones: 'tono entusiasta'}                // OPENAI_API_KEY
voice: {proveedor: async (texto) => './audio/frase.wav'}                                   // whatever you want
```

### Eleven v4: emotion per scene {#eleven-v4-emocion-por-escena}

`eleven_v4` is ElevenLabs' most expressive model. With `etiquetas` on a scene, the voice acts out the emotion (it doesn't
read it aloud). v4 doesn't accept `speed`: use `tempo`, which speeds up the recording without changing the pitch.

```js
voice: {proveedor: 'elevenlabs', voz: 'TU_VOICE_ID', modelo: 'eleven_v4', tempo: 1.15, ajustes: {stability: 0.4}}

{say: 'Nadie sabe quién lo puso ahí.', etiquetas: '[whispers]'}
```

Tags that work well in Shorts: `[mysterious]` and `[curious]` in the hook, `[excited]` in the reveal,
`[whispers]` in a secret. One per scene is enough. Changing the `tempo` doesn't charge for the voice again.

Keys go in your project's `.env` file. Each sentence is requested only once and cached (`.morfeo/cache`):
if you don't change the text, it isn't requested or charged again.

## Your own recording {#tu-propia-grabacion}

Per scene, with `audio`. `say` is still used for the subtitles:

```js
{type: 'titular', say: 'Hola, soy Uriel.', audio: './grabaciones/hola.wav', texto: 'HOLA'}
```

Formats: wav, mp3, flac or ogg (m4a and aac if you have ffmpeg). All voices go through the same broadcast chain
(equalization, compression and even loudness), so your recording sounds on par with the others. If every scene
has `audio`, the video doesn't need a `voice`.

## Music {#musica}

```js
music: 'lofi'                                                        // generated: lofi, lofi2, chillpop, synth, house, ballad, trap
music: './musica/cancion.mp3'                                        // yours
music: {archivo: './musica/cancion.mp3', volumen: 0.7, inicio: 12}   // with a volume and from second 12
music: false                                                         // no music
```

The music lowers itself when the voice speaks. Your track loops if it is short and ends with a fade. Generated music
is different in every video (key, tempo and melody) even when they share a style, and it is copyright-free.

To choose it, move it and trim it while listening to the video, use the [studio](./editor).

Aliases in the config: `musicas: {intro: {archivo: './musica/intro.mp3', volumen: 0.8}}`.

### Famous music {#musica-famosa}

Pieces everyone recognizes, in the public domain or CC0: they don't require credit.

```bash
npx morfeo musica                        # the list, by emotion
npx morfeo musica buscar "persecución"   # the ones that suit your scene
npx morfeo musica oir can-can            # listen to it
```

```js
music: 'famosa:can-can'
music: {famosa: 'can-can', volumen: 0.9, inicio: 12}
```

It downloads the first time you use it and stays on your computer.

Other free pieces require you to put the credit in the description of every post, which is why they are off by default. If you
are going to include it, add `musicaConCredito: true` in `morfeo.config.mjs`; Morfeo writes the credit in the post text.

::: tip If YouTube claims it
It sometimes flags free classical music by mistake. `salida/creditos.md` keeps the link to the license so you can dispute it. Hits
by current artists can't be included for free: add them inside TikTok, Reels or Shorts when you post.
:::

## Effects by action {#efectos-por-accion}

The effects come from what happens on screen: footsteps when running, a kick, the net and a cheer on a goal, a whistle
on a penalty, an object that appears or opens, a tap in an app, the stars of a rating, and each title's
hit. They vary slightly in pitch each time (so they don't sound repeated) and lower when the voice speaks.

Your own sounds, and what things sound like, in `morfeo.config.mjs`:

```js
sonidos: {campana: './sonidos/campana.wav'},
eventosSonido: {acciones: {patear: 'campana'}, rotulos: {sello: ['campana', 0.8]}, formas: {moneda: 'campana'}},
```

`MORFEO_SONIDOS=1 npx morfeo render <id>` lists each effect with its second.

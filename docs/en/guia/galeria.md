---
description: 'Morfeo gallery: styles, 3D places, the 20 2D backgrounds, uniforms and gear, and the video types and formats every render produces.'
---

# Gallery

Everything Morfeo can draw, in one place. Every image comes from a real render (sample project, free Kokoro
voice).

## Styles {#estilos}

<div class="galeria-docs">
<figure><img src="/img/estilo-datos-curiosos.jpg" alt="datos-curiosos" loading="lazy"><figcaption><code>datos-curiosos</code></figcaption></figure>
<figure><img src="/img/estilo-explicativo.jpg" alt="explicativo" loading="lazy"><figcaption><code>explicativo</code></figcaption></figure>
<figure><img src="/img/estilo-documental.jpg" alt="documental" loading="lazy"><figcaption><code>documental</code></figcaption></figure>
<figure><img src="/img/estilo-ilustrado.jpg" alt="ilustrado" loading="lazy"><figcaption><code>ilustrado</code></figcaption></figure>
<figure><img src="/img/estilo-historia.jpg" alt="historia" loading="lazy"><figcaption><code>historia</code></figcaption></figure>
<figure><img src="/img/estilo-mesa.jpg" alt="mesa" loading="lazy"><figcaption><code>mesa</code></figcaption></figure>
<figure><img src="/img/estilo-serie.jpg" alt="serie" loading="lazy"><figcaption><code>serie</code></figcaption></figure>
<figure><img src="/img/estilo-infografia.jpg" alt="infografia" loading="lazy"><figcaption><code>infografia</code></figcaption></figure>
<figure><img src="/img/estilo-3d.jpg" alt="3d" loading="lazy"><figcaption><code>3d</code></figcaption></figure>
<figure><img src="/img/estilo-maqueta.jpg" alt="maqueta" loading="lazy"><figcaption><code>maqueta</code></figcaption></figure>
<figure><img src="/img/estilo-minimal.jpg" alt="minimal" loading="lazy"><figcaption><code>minimal</code></figcaption></figure>
<figure><img src="/img/estilo-caricatura.jpg" alt="caricatura" loading="lazy"><figcaption><code>caricatura</code></figcaption></figure>
<figure><img src="/img/estilo-linea.jpg" alt="linea" loading="lazy"><figcaption><code>linea</code></figcaption></figure>
<figure><img src="/img/estilo-corporativo.jpg" alt="corporativo" loading="lazy"><figcaption><code>corporativo</code></figcaption></figure>
<figure><img src="/img/estilo-pizarra.jpg" alt="pizarra" loading="lazy"><figcaption><code>pizarra</code></figcaption></figure>
<figure><img src="/img/estilo-datos.jpg" alt="datos" loading="lazy"><figcaption><code>datos</code></figcaption></figure>
</div>

Details of each one in [Styles](/en/guia/estilos).

## 3D places {#lugares-3d}

![The 35 3D places](/img/lugares-3d.jpg)

35 of the 109 `ambiente` places: rooms, shops, streets, a laboratory, a classroom, landscapes (island, mountain, beach, desert,
forest, snow, ocean, city), a cave, a studio, a minibus, a campsite, a bedroom, courts and fields for five sports, an auditorium,
a theater, a conference, a meeting room and a vlog. All by day or night, with weather and with background people
(`publico: 'vacio' | 'poco' | 'normal' | 'lleno'`). See [Settings](/en/guia/ambientes).

## 2D backgrounds {#fondos-2d}

![The 20 2D backgrounds](/img/fondos-2d.jpg)

`fondo: {tipo: 'escenario', nombre}` or `fondos: 'auto'` on the video: forest, bedroom, apartment, tunnel, hallway,
stadium, basketball court, theater, auditorium, meeting room, city at night, countryside, street, office, sea, classroom,
open-plan office, conference, vlog and shop. Those with an audience accept `publico`.

## Uniforms and gear {#uniformes-y-equipo}

![Uniforms in 2D and 3D](/img/uniformes.jpg)

`atuendo` dresses the 3D person, the background people and the 2D cartoon: soccer, basketball, baseball,
tennis and volleyball players, referee, doctor, nurse, police officer, firefighter, chef, construction worker, suit, pilot, astronaut,
mechanic, scientist, programmer, teacher, graduate and student. `sostiene` puts something in their hand: balls for every
sport, a bat, glove, racket, microphone, laptop, briefcase, clipboard, trophy, whistle or key.

## Types of video {#tipos-de-video}

| Type | How it is built | Example |
|---|---|---|
| Fun fact | the `datos-curiosos` style or any with a `rotulo` | “Pac-Man was born from a pizza” |
| Tutorial / explainer | `explicativo`, `pizarra` or `infografia` with `proceso`, `medidor`, `barra` | “Why your controller moves by itself” |
| Business and finance | `corporativo`, `datos` or `linea` with `grafica`, `kpi`, `pictograma` | “What you spend on microtransactions” |
| Life story | `ambiente: 'auto'` + `etapa` in each scene | “From the classroom to the conference” |
| First-person story | `historia` + `pov`, `reparto`, `pantalla` | [First-person stories](/en/guia/primera-persona) |
| Series with voting | `serie` + an `eleccion` scene + `morfeo serie` | “30-day challenge, part 2” |
| Sports | 3D courts and fields with players, uniforms and a ball | “The FIFA stadium is real” |
| Model / building process | `maqueta` + the `plano` setting with `armado` | “How a studio is built” |
| Vlog | the `vlog` setting or 2D background | “Today I'll tell you…” |

## Output formats {#formatos-de-salida}

Every `npx morfeo render` leaves in `salida/`:

- **`<título>.mp4`**: the 1080×1920 vertical video, with voice, music, effects and subtitles.
- **`<título> (portada).jpg`**: the cover with the big title, ready to upload.
- **`<título>.jpg`**: the thumbnail.
- **`<título>.txt`**: title, description, hashtags and sources per network (TikTok, YouTube Shorts, Instagram Reels).
- **`morfeo previa`** (the first 2 scenes) and **`morfeo animatica`** (everything at 1/3 size, with its contact sheet) to approve before the final render.
- **`morfeo carrusel`**: the 4:5 images for a carousel and the text thread.

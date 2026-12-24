---
description: 'Del tema al reel terminado con Morfeo y tu IA: estilo propio, investigación con fuentes, previa del gancho, revisión automática y portada.'
---

# Del tema al video terminado

<Pide guia="estudio" />

Morfeo hace el ciclo completo: investiga, escribe, te enseña el gancho, renderiza, se revisa solo y te entrega el
video con su portada y el texto del post. Puedes hacerlo con tu IA (Claude Code o Codex) o a mano en la terminal.

## Con tu IA

Cada proyecto nuevo trae `AGENTS.md` (y `CLAUDE.md`), las instrucciones para Claude Code y Codex. Abre la carpeta
con tu IA y escribe:

- **«Configúrame»**: instala lo que falte, abre la página de tu estilo y te pide (si quieres) tu clave de voz.
- **«Hazme un video sobre la Fórmula 1 en México»**: investiga cada dato con su fuente, elige la fórmula, te enseña el
  guion para aprobarlo, luego el gancho ya animado, renderiza y revisa. Nada se publica solo.

Para hacerlo bien, la IA se apoya en las [skills](./skills) que vienen con Morfeo: guion, animación, 3D y la
ruta completa del video.

## Tu estilo

```bash
npx morfeo estilo
```

Abre una página en tu computadora con vista previa: nombre y siglas del canal, colores, letra de títulos (12 letras
libres de Google Fonts), voz (gratis con Kokoro o la tuya de ElevenLabs), ritmo (pausado, natural o ágil) y la frase de
cierre. Guarda `estilo.json` y desde ahí todos tus videos salen así. Un video puede cambiar cualquier cosa con su
propio `estilo`, `voice` o `speed`.

## Investigar con fuentes

```bash
npx morfeo guion "la fuga más famosa de México" --investigar
```

Claude busca en la web, junta los datos con su fuente y escribe el guion solo con esos datos. Las fuentes quedan en
el texto del post. Necesita `ANTHROPIC_API_KEY` en el `.env`.

## Ver el gancho antes de todo

```bash
npx morfeo previa mi-video          # los primeros ~8 s, en segundos
npx morfeo previa mi-video --hasta 5
```

Si no te convence, cambia la primera frase (el guion trae 3 ganchos de reserva en `hooks`, cada uno de un [arquetipo](./skills) distinto) y vuelve a probar.

## Aprobar sin gastar tu voz de pago

Si usas ElevenLabs u OpenAI, `previa` y `animatica` salen con una **voz de borrador gratis** (Kokoro, en tu
computadora): apruebas el gancho, las tomas y el ritmo sin gastar créditos, y la voz de pago solo se pide en el render
final. `--voz-final` las hace con tu voz de pago, y `npx morfeo render mi-video --borrador` saca el video completo con
la voz gratis en "<título> (borrador).mp4". Cambia la voz de borrador con `vozBorrador` en `morfeo.config.mjs`.

## Aprobar tomas y ritmo sin esperar el render completo

```bash
npx morfeo animatica mi-video              # todo el video a 1/3 de tamaño + su hoja de contacto
npx morfeo render mi-video --escenas 5-6   # corregiste una toma: rehaz solo esas escenas
```

## Retoques a mano

```bash
npx morfeo studio mi-video
```

Cambia la música, mueve o corrige un texto y renderiza desde el navegador. Ver [Editar a mano en el estudio](./editor).

## Revisión automática

```bash
npx morfeo revisar mi-video
npx morfeo hoja mi-video --zona
```

- **La voz dijo el guion**: compara lo que la voz dijo de verdad (con Whisper) con el texto de cada escena.
- **Zona segura**: avisa si un texto o dato queda bajo los botones de TikTok, Reels o Shorts. `hoja --zona` pinta
  en rojo esas zonas sobre los cuadros del video.
- **Estructura**: gancho, ritmo, preguntas, cierre y lo propio de la [fórmula](./historias).
- **Lo que se dice, se ve**: avisa si la voz dice una acción fuerte («explota», «se hunde») y nada la enseña.
- **Historias repetidas**: compara con tus otros guiones y avisa si dos cuentan lo mismo o abren igual.
- **Ganchos de reserva**: sugiere dejar tres en `hooks` y avisa si repiten el arranque del principal.
- **Riesgo de "diapositiva"**: escenas con solo el subtítulo, puro texto o sin fondo. La salida es un
  [ambiente](./ambientes).
- **Cuadros** (cuando ya existe el MP4): cuadros casi negros, tapados (la cámara pegada a una pantalla, una pared o un
  objeto), fondos lisos, tramos de más de 3 s en los que nada se mueve, franjas vacías en los bordes (la imagen no llena
  el cuadro), tomas casi vacías donde lo importante se ve chico y destellos blancos en los cortes entre escenas, con la escena y el segundo exactos.

Tu proyecto trae `gustos.md`: escribe ahí las reglas de estilo de tu canal ("siempre fondo con ambiente", "sin
emojis") y la IA las sigue en todos los videos. Cómo darle tu esencia: [Tu esencia: gustos y configuración](./esencia).

## Revisar la estructura

```bash
npx morfeo revisar [id]   # gancho y ganchos de reserva, ritmo, preguntas, rótulos y cierre
npx morfeo hoja <id>      # hoja de contacto PNG en salida/<id>-hoja.png (--desde 8 --hasta 11)
```

Las reglas salen de medir videos cortos con buen desempeño:
- Nadie abre con título ni logo: el sujeto está desde el primer cuadro y la voz arranca de inmediato.
- Gancho en segunda persona ("Imagina que…", "¿Y si tu…?") o con una cifra imposible.
- Algo nuevo en pantalla cada 2–4 s (o un corte cada 2,5–5 s).
- Una pregunta antes de revelar el dato fuerte.
- Duración típica: 30–65 s.

`render` muestra estos consejos al preparar (no detienen nada); se apagan con `render: {consejos: false}` en el config.

## Lo que te entrega

En `salida/`, con el título del video como nombre:

| Archivo | Qué es |
|---|---|
| `<título>.mp4` | El video 1080×1920 con voz, música, efectos y subtítulos |
| `<título>.jpg` | La miniatura (cuadro limpio) |
| `<título> (portada).jpg` | La portada: pocas palabras enormes, la clave en una etiqueta de tu color, y tu marca (texto corto con `portada: '…'` en el guion) |
| `<título>.txt` | Título, descripción, etiquetas, fuentes, un texto listo para cada red (TikTok, YouTube Shorts e Instagram Reels) y 3 ganchos de reserva |

Cada red premia algo distinto: TikTok, un texto corto con pocas etiquetas; YouTube, título y descripción con fuentes
y `#shorts`; Instagram, un texto más largo con más etiquetas. Si quieres otro texto para una red, ponlo en el guion:
`redes: {tiktok: {texto: '…', tags: ['…']}, youtube: {titulo: '…'}, instagram: {texto: '…'}}`.

## Piezas para explicar

Además de las de [capas](./capas) y [historias](./historias): `linea` (línea de tiempo con hitos que entran en su
palabra), `tierra` con `acercar: 3` (el globo vuela hasta el lugar) y 14 efectos de sonido generados por Morfeo, sin
derechos de terceros: pop, whoosh, tick, glitch, ding, golpe, teclas, radio, obturador, notificación, latido, alarma,
reloj y caja registradora.

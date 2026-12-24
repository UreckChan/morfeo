---
description: 'Todos los comandos de Morfeo: nuevo, instalar, estilo, nuevo-video, guion, previa, render, revisar, hoja y más.'
---

# Comandos

<Pide guia="cli" />

```bash
npx morfeo <comando> [opciones]
```

| Comando | Qué hace |
|---|---|
| `nuevo <carpeta>` | Crea un proyecto con videos de ejemplo |
| `nuevo-video <id>` | Crea un video desde una base que ya renderiza. `--formato horizontal --formula como-funciona` empieza un [largo por capítulos](../guia/largos). `--look 2d`, `3d`, `serie`, `mito`, `escalada`, `biografia` o `construiste` (o `--formula`) |
| `ideas "tema"` / `ideas <id>` | Qué herramientas le sirven a cada escena, primero las que no has usado hace poco, y una escena a la medida |
| `capacidades [familia]` | Todo lo que puedes usar, por intención; con una familia, el detalle con ejemplos. `capacidades video` (voz, música, formato, marca, series y publicar), `capacidades buscar "…"`, `capacidades ver balanza museo` (imagen de cómo se ven), `--formato horizontal`, `--json` |
| `sistemas [id]` | Lo que se puede explicar [por dentro](../guia/como-funciona); con un id, sus partes, pasos, fallas y fuentes |
| `shorts <id>` | Shorts verticales de un [video largo](../guia/largos#shorts-del-mismo-video). `--proponer` busca tramos que se entienden solos |
| `unir a b c --nombre x` | Junta shorts en un largo horizontal, un capítulo por cada uno |
| `limpiar` | Dice qué se puede borrar (pruebas y caché vieja) y cuánto libera; pregunta antes. `--borrar 1,3`, `--todo` |
| `formulas` | Lista las fórmulas de historia con su gancho de ejemplo |
| `serie iniciar "Nombre"` / `estado` / `voto <n>` / `terminar` | Serie interactiva: cada parte termina en elección y espera el voto (`--nota "61% en comentarios"`); `terminar` la archiva en `series/` |
| `costo [ids]` | Cuántos caracteres de voz de pago gastaría el render (lo que está en caché no cuenta). En `render`, `--tope 2000` lo detiene si se pasa |
| `perfil "descripción"` | Foto de perfil de la cuenta con IA (`perfil.png`; necesita `OPENAI_API_KEY` o tu proveedor de imágenes) |
| `calendario` | `calendario.md` con un tema por día: fórmula y lugar rotando, sin repetir lo hecho. `--dias 30`, `--desde 2026-12-01`, `--ia` (Claude propone los temas) |
| `serie "tema"` | Varios videos encadenados (`--partes 4`), cada uno abre recordando el anterior y cierra pidiendo el siguiente. `--ia`, `--investigar`, `--voz` |
| `carrusel <id>` | Del video hecho: carrusel de imágenes de los momentos clave (`--formato 9:16`, `--max 8`) e hilo para X/Threads |
| `plantillas [buscar "x"]` | Tu [biblioteca de elementos](../guia/elementos-propios) (lugares, piezas, escenarios, personajes, capas). `--tipo ambiente` |
| `plantilla nueva <tipo> <nombre>` | Crea una [pieza propia](../guia/elementos-propios#empezar-una-pieza-con-plantilla-nueva) que ya funciona: `escena` (`--base juego`, `transforma`, `corte` o `libre`), `lugar`, `pieza`, `escenario`, `pantalla`, `rotulo` o `prenda` |
| `plantilla revisar <nombre>` | Lámina de tu pieza en vertical y horizontal, con qué arreglar antes de usarla |
| `plantilla guardar <nombre>` | Guarda un elemento del proyecto en la biblioteca: `--palabras "a, b"`, `--descripcion`, `--vista imagen.png`, `--como otro-nombre`, `--reemplazar` |
| `plantilla usar <nombre>` | Copia uno de la biblioteca al proyecto para cambiarlo y lo registra en `morfeo.config.mjs` |
| `plantilla editar <nombre>` | Guarda una copia y dice qué archivo cambiar; `plantilla deshacer <nombre>` la regresa |
| `plantilla variante <base> <nueva>` | Otra versión con nombre propio (de noche, en ruinas…); la original no cambia |
| `skills` | Instala o actualiza las [guías para tu IA](../guia/skills) en `.claude/skills/` y `.agents/skills/`, y la parte de Morfeo en tu `AGENTS.md` (`--lista` solo las muestra) |
| `clonar <video.mp4>` | Mide un video que te gusta (cortes, color, texto, voz, lugar, hora y protagonista) y lo vuelve un estilo (`estilos/<nombre>.json`), un guion borrador con su ritmo y su lugar, y un reporte. Solo guarda medidas: nada del video original. `--nombre mi-clon`, `--sin-voz`. Ver [Clonar un estilo](../guia/estilos#clonar-el-estilo-de-un-video) |
| `ajustar <id>` | Qué tanto se parece el video hecho a su estilo (0–100) y el grado de color que lo acercaría; lo guarda para los siguientes videos de ese estilo. También pasa solo al terminar `render` o `animatica`. Ver [Que el estilo aprenda](../guia/estilos#que-el-estilo-aprenda-con-cada-video) |
| `aprobar <id>` / `rechazar <id>` | Tu voto: aprobar vuelve ese video referencia de su estilo y fija su grado; rechazar deja de usar lo aprendido de él |
| `estilo` | Abre la página para crear tu estilo (guarda `estilo.json`). `--desde https://tusitio.com` toma los colores y la letra de tu web |
| `musica` | [Música famosa](../guia/voces-musica#musica-famosa) sin copyright: `musica buscar "persecución"`, `musica oir <nombre>` |
| `voces` | Las voces gratis; `--elevenlabs` lista las más usadas de su biblioteca en español con su ID (`--acento mexicano`, `--genero mujer`, `--muestras 5` genera una muestra de cada una; `--tono nervioso`, `--edad joven`, `--uso personajes`, `--buscar "texto"`, `--detalle`) |
| `previa <id>` | Solo el gancho (~8 s) para aprobarlo, con la voz gratis de borrador. `--hasta 5`, `--voz-final` |
| `studio [id]` | Editor en el navegador: música, audio, textos y render. `--puerto 4000`, `--sin-abrir`. Ver [Editar a mano en el estudio](../guia/editor) |
| `animatica <id>` | Todo el video a 1/3 de tamaño (más rápido) y su hoja, con la voz gratis de borrador, para aprobar tomas y ritmo antes del render final. `--voz-final` |
| `instalar` | Prepara la computadora: Python, voces, navegador y Whisper (opcional). `--si`, `--whisper`, `--sin-whisper` |
| `doctor` | Revisa qué está instalado y qué falta |
| `lista` | Muestra los videos del proyecto y cuáles ya están hechos |
| `render [id...]` | Genera los que faltan, o los que indiques. `--todos` regenera todos, `--gpu` usa la tarjeta de video, `--solo-fallidos` reintenta los que fallaron en el último lote, `--cambiados` rehace solo los videos cuyo guion o componentes cambiaron desde su último render, `--revisar` saca la hoja y revisa cada video al terminar, `--escenas 5-7` solo esas escenas (para corregir una toma) `--capitulo 2` solo ese capítulo, `--continuar` sigue un render cortado, `--2k` y `--4k` dan más píxeles, `--borrador` lo hace con la voz gratis de borrador. `--looks comic,pixel,neon` saca una variante por [look](../guia/looks) (también en `animatica`). `--nivel rapido\|normal\|detallado\|cine\|ultra` y `--niveles` ([niveles](../guia/looks#rapido-o-detallado)); `--muestras 8` las pasadas por cuadro del nivel `ultra`. Las escenas que no cambiaron salen de la caché (`MORFEO_SIN_CACHE=1` la apaga). |
| `render … --modo <m>` | Solo en esa corrida: `cantidad` (Full HD a 30 fps, sin sombras ni postproceso), `balanceado` o `cine`. `--perfil <nombre>` usa uno de `perfiles` en `morfeo.config.mjs` |
| `lote <archivo>` | Crea un guion por tema desde `.txt`, `.csv` (`titulo,gancho,cuerpo`), `.json` o `calendario.md`, variando estilo, color y voz. Lo que falte queda entre paréntesis. `--limite 5`, `--rotar-voces`, `--render` (solo los completos) |
| `resultados <archivo>` | Lee el `.zip` o `.csv` que exporta YouTube Studio y dice qué retiene más en tu canal. Ver [Qué funciona en tu canal](../guia/publicar#resultados) |
| `mcp-server` | Morfeo como herramientas para tu agente (Claude Code, Codex, Antigravity): buscar piezas, revisar guiones, ver láminas y hojas, renderizar escenas |
| `revisar [id...]` | Revisa la estructura (gancho, ritmo, preguntas, rótulos, cierre), la voz, la zona segura, el riesgo de "diapositiva" y, si ya está el MP4, cuadros negros, tapados, lisos o quietos. `--sin-cuadros` salta lo último. Ver [Estructura](../guia/estudio#revisar-la-estructura) |
| `hoja <id>` | Hoja de contacto PNG para revisar un video de un vistazo. `--desde 8 --hasta 11`, `--cols 5 --filas 3`, `--zona` (zonas que tapan las apps) |
| `guion "tema"` | Claude escribe un video. `--formula serie` sigue una fórmula; `--investigar` busca cada dato con su fuente. Ver [Guiones](../guia/ia#guiones) |
| `guion --desde f.txt` | Convierte tu guion en escenas (`--sin-ia`: una escena por frase) |
| `estilos` | Lista los estilos visuales |
| `recursos temas` | Diccionario de objetos 2D/3D por temática |
| `recursos buscar "x"` | Busca un objeto: `--3d`, `--realista`, `--2d --variante clay` |
| `ayuda`, `-v` | Ayuda y versión |

Todos aceptan `--proyecto <carpeta>` para trabajar con un proyecto que no está en la carpeta actual.

## Qué se genera

```
salida/
├─ cafe.mp4        el video (1080×1920 a 60 fps, o 1920×1080 a 30 fps; H.264)
├─ cafe.jpg        la miniatura
└─ resumen.json    título, archivo y duración de cada video
.morfeo/           trabajo interno (voz, mezcla, caché): no lo subas a git
```

---
description: 'Historial de versiones de Morfeo: qué trae cada versión publicada en npm.'
outline: [2, 2]
---

# Historial de versiones

Todas las versiones publicadas en npm, de la más nueva a la primera. Para actualizar un proyecto:

```bash
npm install morfeo@latest
```

<div class="historial-lista">
<Versiones enlaces="misma" />
</div>

## 7.4.0 {#v7-4-0}

<p class="fecha-version">23 de diciembre de 2026</p>

Revisión de todos los lugares 3D y los rótulos, uno por uno:

- **Partidos que se ven de cerca:** en un partido en vivo la cámara persigue a quien lleva la jugada (fútbol, básquet, béisbol, tenis, americano, carreras, skate, natación y el estadio universal). Antes las tomas eran fijas y lejanas: jugadores chiquitos y mucho pasto. `plano: 'partido'`, `'general'` y las tomas del lugar dan tres vistas distintas. [Ver cómo](/guia/en-accion#como-se-graba-un-partido).
- **Estadios con color:** cielo de noche azul y morado en vez de negro, gradas de color, sombras definidas y público también detrás de los aros. Las luces de cine (`dramatica`, `contraluz`…) ya no apagan todo el estadio.
- **Lugares más limpios:** sin el velo gris que oscurecía la parte de arriba, con muros y pisos lisos, colores más vivos y noches azules. Los haces de luz se desvanecen (parecían triángulos) y la fogata tiene llamas y chispas, sin humo de piedra.
- **La persona, más grande:** cuando un lugar se enseña en `general` sin pedirlo, la cámara se acerca hasta que la persona se vea bien.
- **Rótulos que siempre se leen:** la letra y la palabra resaltada cambian de color según su fondo, también en estilos claros. Los subtítulos hacen lo mismo sobre fondos claros (`cultural`, `maqueta`). `cine` en vertical ya no pone franjas negras.
- **Personajes de muñeco:** `estilo: 'muneco'` en la persona da figuras tipo plastilina, con cabeza grande y ojos de muñeco. También hay expresión `llorando`.
- **La casa de la abuela:** cuatro lugares que son la misma casa (`casa-abuela`, `-recamara`, `-pasillo`, `-fachada`).
- **Pantalla en vivo:** el celular o la videocámara en la mano enseña lo que ve su lente de verdad (normal, nocturna o VHS), y una figura con
  `soloCamara` solo aparece en esa pantalla.
- **`revisar` conoce el encuadre:** avisa de letreros sobre el sujeto, demasiado texto a la vez, lugares sin nadie, canchas sin `partido` ni `jugada`, marcadores a mano, luces oscuras apiladas y demasiados looks.
- **El render avisa de textos encimados:** mide lo que hay en pantalla en cada escena y dice qué se tapa, con cuántos píxeles separarlo.
- **Guías para la IA:** `morfeo-3d` empieza con la receta que funciona y cómo pedir deportes.
- **Arreglos:** el bateador ya no regresa a home a media carrera y los tenistas no brincan de lado a lado; una plantilla de la biblioteca ya no
  rompe el proyecto por no encontrar `react`; el nombre de quien habla y la marca del canal ya no se enciman con la hora del HUD, y `capitulo`
  lleva fondo propio.

## 7.3.2 {#v7-3-2}

<p class="fecha-version">23 de diciembre de 2026</p>

Revisión a fondo de lo que trajeron las versiones 7.1 a 7.3, corriendo los comandos de verdad:

- **Opciones que se ignoraban:** `--modo`, `--perfil`, `--fps`, `--limite` y `--calidad` ya funcionan separadas por un espacio (`--modo cantidad`). Antes solo servían con `=`: `render mi-video --modo cantidad` contestaba que no existía el video «cantidad», y `lote` y `nuevo-video` no hacían caso.
- **`--modo cantidad` entrega Full HD (1080×1920).** Salía en 720×1280 sin avisar. Para la prueba rápida en 720p sigue `--nivel rapido`.
- **`--modo` y `--perfil` mandan en esa corrida** sobre lo escrito en el video. `balanceado` y `cine` respetan los fps del proyecto. El estilo que le toca a cada video en un perfil depende de su nombre: agregar un video ya no les cambia el look a los demás.
- **`morfeo lote` lee `calendario.md` por columnas** (creaba videos llamados «jueves» o de temas ya hechos). Cada escena lleva un lugar, el desarrollo se parte en una idea por escena, y lo que falte queda entre paréntesis para escribirlo: ya no inventa un texto de relleno igual para todos, y `--render` se salta los incompletos.
- **Servidor MCP:** `ver_lamina` y `hoja_contacto` entregan la imagen (y `capacidades ver` ya no falla en un proyecto con el estilo inicial), `render_escena` ya no mezcla su avance con los mensajes del protocolo, y los renders van de uno en uno.
- **Catálogo:** los ejemplos se pueden pegar tal cual, la búsqueda entiende intenciones («ver algo por dentro», «casa embrujada») y las tarjetas del estudio ya no se cortan.
- **Coreografías:** en el debate hay sillas; el juez se sienta tras un estrado hueco y golpea con el mazo en la mano sobre su base; quien habla mueve las manos; las personas ya no salen idénticas. Hay herramienta nueva, `sostiene: 'mazo'`, y el martillo se empuña hacia adelante en vez de quedar metido en el antebrazo.
- **Sistemas del cuerpo:** el cuerpo de vidrio se distingue también sobre fondos claros, y en horizontal las etiquetas ya no tapan el nombre del canal.
- **Contraste en `morfeo revisar`:** mide el renglón donde de verdad va el subtítulo, según el estilo y el formato. La versión de 7.3.0 miraba otra zona y casi nunca avisaba.
- **Fondo de video:** `desde` respeta los segundos también a 30 fps.
- **Guiones con Claude:** el modelo por defecto es `claude-opus-5-6` (se cambia con `MORFEO_MODELO_GUION`). Si el modelo no existe o falta la dependencia opcional, el mensaje dice qué hacer, también en `calendario --ia` y `serie --ia`.

## 7.3.1 {#v7-3-1}

<p class="fecha-version">23 de diciembre de 2026</p>

Correcciones tras pruebas en vivo de 7.3.0:

- **Rotación de estilos (`--estilo rapidos` / `rotar` y `morfeo lote`):** excluye automáticamente el estilo clásico `datos-curiosos` para que todos los guiones generados con `mundo` o `capas` validen siempre a la primera.
- **`revisar_guion` por `id` en `morfeo mcp-server`:** evita avisos falsos sobre campos internos normalizados (como `gradoAuto`) al revisar videos ya cargados del proyecto.

## 7.3.0 {#v7-3-0}

<p class="fecha-version">23 de diciembre de 2026</p>

Ecosistema agéntico nativo (servidor MCP), Explorador Visual en Morfeo Studio 2.0 y auditoría automática de contraste:

- **Servidor MCP oficial de Morfeo (`npx morfeo mcp-server`):** servidor JSON-RPC 2.0 sobre stdio sin dependencias externas listo para conectarse directo a Antigravity, Claude Code y Codex. Expone 8 herramientas nativas:
  - `buscar_piezas` (busca piezas 3D, lugares, sistemas, estilos, coreografías y capas con snippets listos)
  - `listar_sistemas` (los 62 sistemas por dentro con sus partes, flujos y procesos)
  - `listar_estilos` (los 36 estilos con insignia de velocidad y filtro `solo_rapidos`)
  - `revisar_guion` (validación estructural, de zona segura y de campos)
  - `estimar_costo` (cálculo exacto de caracteres de voz descontando la caché)
  - `ver_lamina` (ficha y PNG base64 de la pieza/lugar/sistema directo para el agente)
  - `hoja_contacto` (entrega la hoja de contacto PNG del MP4 para inspección visual)
  - `render_escena` (render rápido de un rango puntual de escenas)
- **Morfeo Studio 2.0 — Explorador Visual Interactivo:** nueva pestaña **Catálogo** dentro de `morfeo studio` conectada a `GET /api/catalogo`, con búsqueda en tiempo real y filtros por categoría (`Estilos`, `Sistemas`, `Piezas`, `Lugares`, `Coreos`, `Capas`), insignias de velocidad (`⚡ 2D turbo`, `◆ 3D`, `★ 3D cine`) y botón **Copiar** para llevar cualquier snippet al guion en 1 clic.
- **Auditoría visual automática de contraste (`morfeo revisar`):** `revisarCuadros` ahora inspecciona la zona de subtítulos sobre los cuadros reales del MP4 (corregida en 7.3.2).

## 7.2.0 {#v7-2-0}

<p class="fecha-version">23 de diciembre de 2026</p>

Motor de lotes masivos con rotación anti-repetición, aceleración por hardware en FFmpeg, flujo híbrido de B-roll IA, Shorts 2.0 en bucle y escenas coreografiadas 3D:

- **Motor de lotes de alto volumen (`npx morfeo lote <archivo>`):** lee listas de temas desde `.txt`, `.csv`, `.json` o `calendario.md` y crea todos los guiones listos para renderizar rotando automáticamente estilos (priorizando los 2D turbo en `--modo cantidad`), grados de color, estilos de rótulo y voces gratis (`--rotar-voces`) para producir a escala sin repetir plantillas. Con `--render` los renderiza en cadena y guarda un manifiesto en `.morfeo/lote-resumen.json`.
- **Hardware encoding automático en FFmpeg + Frame-Skipping:** el motor propio ahora detecta automáticamente `h264_videotoolbox` (Apple Silicon), `h264_nvenc` (NVIDIA), `h264_amf` (AMD) o `h264_qsv` (Intel), con fallback transparente a `libx264` CPU (controlable con `MORFEO_CODIFICADOR=cpu|auto`). Además, en modo `cantidad` y escenas 2D estáticas/tarjetas de capítulo reutiliza los cuadros idénticos sin volver a capturarlos en Chrome.
- **Benchmark integrado (`npx morfeo doctor --rendimiento`):** muestra el codificador acelerado disponible y ejecuta una prueba de 60 cuadros `1080×1920` reportando fps reales y tiempo estimado por minuto.
- **Flujo híbrido con B-roll / clips generativos IA:** la capa y fondo `{tipo: 'video'}` ahora soportan igualación de color (`grado`), movimiento cinematográfico (`kenBurns`, `zoom`), velo oscuro (`oscurecer`), recorte inteligente (`posicion`, `pantallaCompleta`), modo de mezcla (`mezcla`), espejo y etiqueta superior (`etiqueta`) para combinar clips de Veo, Kling, Runway o stock con los datos y subtítulos exactos de Morfeo.
- **Shorts derivados 2.0 (`bucle` + gancho sugerido):** `morfeo shorts <id> --proponer --bucle` sugiere un gancho de 2–3 s y un cierre en bucle viral (`bucle: true` o frase puente propia) manteniendo en cero el costo de la voz ya generada del video largo.
- **6 escenas coreografiadas 3D en `morfeo/kit`:** `CoreoPersecucion`, `CoreoCaida`, `CoreoDebateMesa`, `CoreoEntrevista`, `CoreoJuicio` y `CoreoRecorridoMapa` con movimiento físico real de personajes y objetos.
- **Instalación más ligera:** `@anthropic-ai/sdk` y `xatlas-web` pasan a `optionalDependencies`.

## 7.1.0 {#v7-1-0}

<p class="fecha-version">23 de diciembre de 2026</p>

Perfiles de producción (calidad vs. cantidad), portadas 16:9 nativas, mejoras 2D/3D y foley mecánico automático:

- **Modos de producción (`--modo cantidad | balanceado | cine`):** ahora puedes decidir si priorizas volumen rápido o máximo acabado desde `morfeo.config.mjs` (`render.modo`), por video (`modo: 'cantidad'`), o directo en la CLI (`npx morfeo render <id> --modo cantidad`). El modo `cantidad` (`rapido`) usa 30 fps, nivel rápido y compresión ligera; `cine` (`estudio`) activa detalle máximo y alta calidad; sin pedir nada se mantienen los valores de siempre (60 fps vertical / 30 fps horizontal).
- **Perfiles reutilizables y rotación de estilos (`perfiles`):** define configuraciones completas en `morfeo.config.mjs` (como `volumen`, `documental` o `diario`) con modo, formato, voz y una lista de `estilos: [...]` que rota automáticamente entre videos para no repetir el mismo look.
- **Nuevas opciones en `morfeo nuevo-video` y `morfeo estilos`:**
  - `npx morfeo nuevo-video <id> --tipo noticia --modo cantidad --estilo rapidos --voz gratis --fps 30` (11 tipos preconfigurados: `short`, `largo`, `explica`, `historia`, `terror`, `top`, `versus`, `noticia`, `deportes`, `plataformas`, `tutorial`).
  - `npx morfeo estilos --rapidos` filtra los estilos 2D sin WebGL más veloces para producción en volumen, y `morfeo estilos` muestra insignias de velocidad (`⚡ 2D turbo`, `◆ 3D`, `★ 3D cine`).
- **Portadas 16:9 nativas para YouTube:** dos nuevos estilos (`documental-16x9` y `explica-16x9`) con composición lateral asimétrica que dejan limpio al sujeto 3D o sistema a la derecha y se eligen automáticamente en videos horizontales.
- **Salto visual en 3D y 2D:**
  - Silueta anatómica de vidrio translúcido en sistemas del cuerpo humano (`Tronco`, `Circulacion`, `Digestion`) para que los órganos destaquen con limpieza.
  - Pose de reposo 3D más natural con separación cómoda de brazos y respiración vertical sutil.
  - Nueva silueta `cuerpo: 'organico'` en 2D y 3D con contornos editoriales suaves.
- **Foley mecánico automático + auto-ducking broadcast:** las capas `sistema` ahora disparan efectos mecánicos discretos al abrirse en despiece/corte, recorrer pasos o entrar en falla (desactivable con `foley: false`), y la mezcla de música usa una envolvente suavizada tipo broadcast que baja 65 % al hablar y regresa sin escalones en las pausas.

## 7.0.1 {#v7-0-1}

<p class="fecha-version">23 de diciembre de 2026</p>

Correcciones tras el lanzamiento de 7.0.0:

- **`morfeo miniatura` / `portada` respeta `portadaFondo`:** al regenerar la miniatura o portada rápida ahora se usa la escena configurada en `portadaFondo` igual que en el render completo (salvo que indiques `--en` o `--escena`).
- **Marca legible en videos horizontales oscuros:** el nombre del canal en la esquina ahora detecta ambientes globales (`mundo` y `lugares`) y se pinta en blanco con sombra fuerte en lugar de negro.
- **Esquemas 2D más limpios (`sistema`):** las flechas y partículas de flujo ahora pasan por detrás de los rótulos y los textos llevan un halo oscuro sutil para que ninguna línea corte las letras.
- **Subtítulos más cómodos en 16:9:** los subtítulos `pop` en horizontal usan un tamaño más proporcional, mayor margen útil para caber en un solo renglón y mejor contraste en palabras pendientes (lo vertical no cambia).
- **Modelo por defecto en `morfeo guion`:** corregido el identificador de modelo de Anthropic (`claude-sonnet-4-6`, personalizable con `MORFEO_MODELO_GUION`).

## 7.0.0 {#v7-0-0}

<p class="fecha-version">23 de diciembre de 2026</p>

Videos horizontales y largos, cosas que se ven por dentro y personajes rehechos. Lo vertical y corto sigue siendo lo normal:

<figure><img src="/img/v7-horizontal.jpg" alt="Cuadros de videos horizontales hechos con Morfeo 7" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Videos horizontales de 1920×1080</figcaption></figure>

- **[Horizontales y largos](/guia/largos):** `formato: 'horizontal'`, capítulos, 11 fórmulas para historias largas y subtítulos `.srt` y `.vtt`. Todos los estilos funcionan en los dos formatos.
- **Shorts del mismo video:** `npx morfeo shorts <id>` los saca en vertical y la voz ya hecha no se vuelve a pagar. `npx morfeo unir a b c` hace lo contrario.
- **2K y 4K:** `--2k`, `--4k` o `render.resolucion`. Lo normal sigue siendo Full HD.
- **30 o 60 fps** en cualquier video: 60 en vertical y 30 en horizontal si no dices nada.
- **[62 cosas por dentro](/guia/como-funciona):** cómputo, aparatos, videojuegos, mecánica y cuerpo humano, con partes, flujos, corte, rayos X, despiece y esquema.
- **[Personas nuevas](/guia/personajes):** proporciones naturales, 24 plantillas, 8 juegos de facciones, más ojos, cejas, barbas, cuerpos, peinados y tatuajes, 84 atuendos y 54 animales. En 2D, con volumen y sin contorno negro.
- **[251 piezas a tamaño real](/guia/recursos#_251-piezas-a-tamano-real):** los objetos se apoyan en el piso o la mesa y ya no giran solos.
- **Nadie flota ni atraviesa:** quien se sienta tiene asiento y quien está de pie tiene piso, en todos los lugares con gente.
- **Cinco estilos nuevos:** `grabado`, `archivo`, `acuarela`, `manual` y `radiografia`. Ya son 36.
- **Dos skills nuevas** para tu IA, `morfeo-explica` y `morfeo-largo`, y `capacidades ver` para que mire las piezas antes de elegir.
- **[Diseños propios revisados](/guia/elementos-propios):** `plantilla revisar` dibuja tu pieza y dice qué arreglar.
- **Arreglado:** el rótulo `cinta` mostraba los asteriscos.

**Al actualizar:** los videos se ven distintos porque cambió el personaje normal. Para seguir una serie con el de antes usa
`persona: {estilo: 'redondo'}` en 3D y `trazo: 'tinta'` en la capa `caricatura`.

## 6.2.0 {#v6-2-0}

<p class="fecha-version">17 de diciembre de 2026</p>

Historias de videojuegos, héroes y monstruos, en 3D y en 2D:

<figure><img src="/img/v62-niveles-poderes.jpg" alt="Niveles de plataformas en 3D y 2D, un hombre lobo gigante, monstruos dibujados y una transformación de ángel" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Niveles, poderes, transformaciones y monstruos 2D</figcaption></figure>

- **Niveles de plataformas:** ambiente `mundo-plataformas` en 3D y capa `plataformas` en 2D. Hay 8 temas, 14 plataformas, 8 trampas, 12 objetos y enemigos. Se arman solos o con tus `piezas`, y el personaje llega a la meta o se cae.
- **14 poderes:** `poder: 'rayo'` en la escena (3D) o capa `poder` (2D). En 3D arrancan cuando la voz los dice, suenan solos y eligen una toma de cuerpo entero.
- **11 transformaciones:** `transformacion: 'gigante'` en la escena o capa `transformacion`. En 3D siguen en las escenas siguientes de esa misma persona.
- **Los 23 monstruos en 2D:** capa `monstruo2d`.
- **Objetos de juego en cualquier lugar 3D:** cofres, banderas o trampas con `piezas` en el ambiente.
- **Para tu IA:** todo está en `morfeo ideas` y `morfeo capacidades`, con una guía nueva dentro de las skills.

Ejemplos para copiar: [Niveles, poderes y transformaciones](/guia/niveles-y-poderes).

## 6.1.0 {#v6-1-0}

<p class="fecha-version">16 de diciembre de 2026</p>

Salto de calidad visual, fluidez y coreografía real en 3D desde el primer intento:

- **Texturas PBR procedurales reales** (`map` + `roughnessMap` + `bumpMap`): papel tapiz húmedo de los Backrooms con patrón geométrico y manchas, alfombra mojada con charcos reflectantes, plafón acústico con cuadrícula y goteras, concreto agrietado, tapiz oscuro envejecido, tela plisada sucia y haces de luz volumétricos suaves.
- **Monstruos 3D más orgánicos y animados:** `entidadBackrooms` con columna/costillas de cables, rodillas invertidas, garras y marcha acechante; `espectro` con 8 tiras de sudario ondulantes, brazos esqueléticos y cráneo encapuchado; `sonrisaOscura` humanoide encorvada con garras y 15 dientes afilados; `llorona` y `parca` con tela PBR en capas y sombra de contacto real.
- **Linterna siempre orientada al frente y materiales mejorados:** `Persona3D` compensa automáticamente la muñeca de `linterna` para apuntar hacia donde mira el personaje en cualquier acción (caminar, correr, parado o alumbrar) con haz en doble cono aditivo y luz puntual; casco `hazmat` sellado con visor reflectante; polvo vivo, sombras reales y balanceo orgánico de cámara en mano (`mano`).
- **Piezas cinematográficas listas en `morfeo/kit` + movimiento real en `figuras`:** nuevas piezas exportadas para escenas multi-acto (`PuertaSalida3D` con letrero luminoso `EXIT`, `PuertaSeguridad3D` con cierre, cerrojo metálico deslizante y mirilla, `MonitorApagon3D` con colapso CRT en línea blanca a pantalla negra, `TunelCaida3D` de caída libre vertical, además de `Monstruo3D` y `Animal3D`); y trayectorias/comportamientos en `figuras` (`hastaPos`, `comportamiento: 'acechar' | 'perseguir' | 'abalanzar' | 'parpadeo-acerca' | 'cruzar'`).
- **Sincronía exacta con la voz y revisión más inteligente:** todos los componentes personalizados reciben ahora `progreso` (`0..1` exacto de la escena) junto a `dur` y `cuando('palabra')`; `morfeo revisar` avisa si una `mirilla` fija en `en: 0` taparía acciones previas o posteriores narradas en la escena; y las skills (`morfeo-3d`, `morfeo-animacion`, `morfeo-video`) guían a la IA desde el principio en orientación 3D, persecuciones, caídas y escenas multi-acto.

## 6.0.0 {#v6-0-0}

<p class="fecha-version">16 de diciembre de 2026</p>

Lanzamiento mayor dedicado a **Terror, Leyendas Urbanas y Suspenso** para Shorts, TikTok y Reels:

<figure><img src="/img/v60-terror.jpg" alt="Morfeo 6.0.0: Backrooms con traje hazmat y VHS, La Llorona y el Charro Negro en el puente del río con Bodycam, Panteón con Doctor Peste y Parca en visión nocturna, y Pasillo Oscuro con Payaso Siniestro visto desde una mirilla" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Novedades 6.0.0: escenarios de terror (Backrooms, Puente del Río, Panteón, Pasillo Oscuro), nuevos monstruos 3D, máscaras/trajes de horror y cámaras virales (VHS, Bodycam, Visión Nocturna y Mirilla)</figcaption></figure>

- **23 monstruos 3D (+13 nuevos) y 8 acciones de terror:**
  - Leyendas latinoamericanas: `llorona`, `charroNegro`, `silbon`, `duende` y `brujaFuego`.
  - Entidades virales y clásicas: `sonrisaOscura`, `entidadBackrooms`, `munecaPoseida`, `payasoSiniestro`, `doctorPeste`, `espectro`, `parca` y `aranaGigante`.
  - Acciones corporales de suspenso: `acechar`, `susto`, `cabeza-torcida`, `temblar`, `alumbrar`, `flotar`, `mirar-atras` y `esconderse`.
- **Vestuario, máscaras, rasgos y utilería de horror:**
  - 9 máscaras y tocados: `mascara-peste`, `mascara-hockey`, `mascara-calavera`, `mascara-gas`, `mascara-sonrisa`, `mascara-payaso`, `capucha-oscura`, `velo-rasgado` y `cuernos`.
  - 6 torsos (`hazmat`, `bata-hospital`, `tunica-culto`, `ropa-rasgada`, `camisa-fuerza`, `vestido-antiguo`) y 9 atuendos listos (`hazmat`, `cultista`, `paciente`, `slasher`, `exorcista`, `sobreviviente`, `noviafantasma`, `doctorpeste`, `medium`).
  - Ojos de terror (`huecos`, `blancos`, `sangre`), tonos de piel (`cadaver`, `ceniza`) y 12 objetos en mano: `linterna` (con haz de luz 3D), `vela`, `farol`, `crucifijo`, `hacha`, `guadana`, `globo-rojo`, `craneo`, `cinta-vhs`, `camara-mano`, `radio` y `muneca`.
- **6 escenarios 3D de terror y suspenso** (con detección automática por voz y camas de audio dedicadas): `backrooms`, `pasillo-oscuro`, `panteon`, `casa-abandonada`, `sotano` y `puente-rio`.
- **4 capas de cámara viral en pantalla completa:** `bodycam` (HUD táctico policial Axon), `vhs-cam` (videocámara 1998 con tracking y scanlines), `vision-nocturna` (visor infrarrojo verde NVG) y `mirilla` (máscara circular de puerta).
- **9 efectos de sonido de terror sintetizados** listos sin descargas externas: `riser`, `stinger`, `estatica-vhs`, `golpe-puerta`, `crujido`, `silbido-siniestro`, `campana-funebre`, `zumbido-fluorescente` y `viento-nocturno`.
- **Nuevo motor de miniaturas y portadas (8 estilos + comando rápido):**
  - 8 diseños profesionales que se adaptan automáticamente al estilo del video (o con `portada: {texto, estilo, etiqueta, pie, acento, posicion, zoom, marca}` / `portadaEstilo`): `viral`, `terror`, `cine`, `versus`, `roblox`, `expediente`, `editorial` y `limpia`.
  - Tipografía en el tercio inferior dentro del recorte 3:4 de TikTok/Shorts/Reels (sin tapar caras ni monstruos), renglones balanceados sin palabras huérfanas, zoom inteligente que nunca corta overlays de cámara y respeto a `tema: {marca: 'ninguna'}`.
  - Nuevo comando rápido **`npx morfeo miniatura <id>`** (alias `portada`) para regenerar solo la miniatura y portada en ~3 segundos sin volver a renderizar el video ni gastar voz (`--estilo`, `--texto`, `--etiqueta`, `--pie`, `--en`, `--escena`, `--salida`).

<figure><img src="/img/v60-portadas.jpg" alt="Morfeo 6.0.0: 4 estilos del nuevo motor de portadas (terror, expediente, cine y viral) con etiquetas, pies y sujeto despejado arriba" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Nuevo motor de portadas 6.0.0: estilos terror, expediente, cine y viral generados en segundos con morfeo portada</figcaption></figure>

## 5.9.0 {#v5-9-0}

<p class="fecha-version">15 de diciembre de 2026</p>

Tu IA conoce todo lo que trae Morfeo, crea lo que falta y los videos salen más pulidos.

- **Ideas para cada historia:** `npx morfeo ideas "tema"` (o `ideas <id>` con el guion hecho) propone, escena por escena,
  qué herramientas le sirven a lo que dice la voz. Da prioridad a lo que no has usado en tus últimos videos y siempre
  sugiere una escena a la medida.
- **Catálogo por intención:** `npx morfeo capacidades` responde a "mostrar una cifra" o "ver algo por dentro"; con una familia
  (`capacidades lugar`) o `capacidades buscar "…"` da el detalle con ejemplos listos para pegar.
- **Piezas propias que ya funcionan:** `npx morfeo plantilla nueva escena MiEscena` deja una escena registrada y animada. También
  hay bases de lugar, pieza, escenario, pantalla, rótulo y prenda, y un
  [kit de acabado](/guia/elementos-propios#empezar-una-pieza-con-plantilla-nueva).
- **Música famosa sin copyright:** piezas como *Can-can*, *En la gruta del rey de la montaña* o *The Entertainer* con
  `music: 'famosa:can-can'`. Las que piden crédito vienen apagadas. Ver [Música famosa](/guia/voces-musica#musica-famosa).
- **Muchos menos choques:** quien camina rodea a los demás, dos personas ya no comparten asiento y los adornos le dejan su
  lugar al objeto de la escena.
- **`revisar` ayuda más:** avisa de campos mal escritos ("¿quisiste decir…?"), de lo que repites entre videos, de arranques
  oscuros o quietos y de escenas propias con zonas lisas o letra muy chica.
- **Guías al día:** `npx morfeo skills` también actualiza la parte de Morfeo en tu `AGENTS.md`, sin borrar lo que escribiste.
- **Arreglos:** varios lugares salían quemados por exceso de luz, la gorra de policía y la de piloto quedaban dentro de la
  cabeza, y las escenas a la medida aparecían en miniatura por un instante en algunos cortes.

Al volver a renderizar un video anterior, algunas personas o adornos pueden salir en otro lugar. En un proyecto
que ya tienes, corre `npx morfeo skills --agentes` después de instalar: cambia tu `AGENTS.md` por la guía nueva y guarda una
copia del anterior.

## 5.8.1 {#v5-8-1}

<p class="fecha-version">15 de diciembre de 2026</p>

Rediseño completo de **Morfeo Estudio** (`npx morfeo studio`) para igualar la identidad editorial de la documentación:

- **Paleta y marca oficial:** negro tinta (`#0b0b0f`), panel grafito (`#141418`), lima eléctrico (`#c6f432`), logo luna + play en cabecera y favicon, e insignia `STUDIO`.
- **Tipografía y jerarquía:** `Bricolage Grotesque` en títulos, `Instrument Sans` en interfaz y `JetBrains Mono` en encabezados técnicos, reloj tabular y etiquetas de pistas (`ESCENAS`, `VOZ`, `MÚSICA`).
- **Tema oscuro y claro:** botón en la cabecera para alternar entre oscuro (`#0b0b0f` + lima) y claro (`#f7f7f4` + negro tinta/lima), sincronizando también las formas de onda del timeline.
- **Pulido de interfaz:** escenario con rejilla sutil de estudio, pestañas segmentadas con iconos y radios concéntricos, controles de posición alineados al píxel y bloque musical con asas y cabezal en lima eléctrico.

## 5.8.0 {#v5-8-0}

<p class="fecha-version">15 de diciembre de 2026</p>

Vuelve `morfeo studio`, ahora como editor: los últimos retoques se hacen en el navegador. Ver [la guía](/guia/editor).

<figure><img src="/img/v58-estudio-textos.jpg" alt="Morfeo estudio 5.8.0: video al centro, opciones a la derecha y línea de tiempo con escenas, voz y música" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Novedades 5.8.0: Morfeo estudio</figcaption></figure>

- **Música:** elige una generada, agrega tu canción o quítala; muévela y recórtala en la línea de tiempo, y ajusta su
  volumen en todo el video o desde una escena.
- **Textos:** arrastra rótulos, capas, títulos y subtítulos sobre el video, y reescribe rótulos y capas de texto.
- **Audio y render:** genera la voz (final o de borrador) y renderiza con avance y botón de cancelar. Una voz de pago
  siempre espera tu confirmación con los caracteres exactos.
- **Tu guion no se toca:** los cambios quedan en `ajustes/<id>.json` y también los usan `render`, `animatica` y `revisar`.
- **Arreglo:** la placa dorada (`rotuloEstilo: 'placa'` y la capa `fecha`) cortaba la última letra de los textos largos;
  ahora se achica hasta que caben.

## 5.7.0 {#v5-7-0}

<p class="fecha-version">15 de diciembre de 2026</p>

Salto visual en personajes 3D (caras, peinados y ropa) y en la energía de las jugadas y festejos deportivos:

<figure><img src="/img/v57-personajes-deportes.jpg" alt="Morfeo 5.7.0: caras esculpidas, peinados en capas, sudadera con doble capucha, armadura con ribete dorado y festejos deportivos con confeti 3D" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Novedades 5.7.0: iris en triple capa, peinados en capas de 3 tonos, detalles de ropa (sudadera, uniforme con escudo, armadura) y jugadas con impacto luminoso y confeti 3D</figcaption></figure>

- **Caras más expresivas y variadas (`CaraRasgos` y `CaraBloque`):**
  - Iris en **triple capa** (anillo limbal oscuro, iris base y halo cálido interno) con **doble brillo corneal** que desaparece limpiamente al parpadear.
  - **9 formas de ojos** (`+ felinos, caidos, anime`), **12 colores de iris** (`+ ambar, turquesa, violeta, dorado, rojo`), **8 cejas** (`+ cortadas, rectas`), **5 estilos de labios** (`+ corazon, sonrisa-ladina`), nariz esculpida, rubor natural en pómulos y **9 barbas / 6 bigotes** (`+ perilla, degradada, dali`).
- **37 peinados en capas y 3 tonos armónicos (redondos y bloques):**
  - Paleta satinada de 3 tonos suaves, mechones anchos traslapados, patillas integradas y ligas de color.
  - **12 cortes nuevos:** `fade`, `mullet`, `wolf-cut`, `cortina`, `samurai`, `coletas`, `trenza-francesa`, `dreadlocks-altos`, `pompadour`, `undercut`, `rizos-altos` y `media-cola`.
- **Más variedad de ropas y atuendos (26 torsos, 11 piernas, 10 calzados y 65 recetas):**
  - **8 torsos nuevos:** `varsity`, `bomber`, `gabardina`, `kimono`, `tactico`, `crop-top`, `jersey-basket` y `poncho`; más mejoras en `uniforme` (escudo en pecho despejado del dorsal), `sudadera` (doble capucha y canguro) y `armadura` (ribete dorado y gema).
  - **Nuevas piernas y calzado:** `cargo`, `jogger`, `bermuda`, `sneakers` y `botas-tacticas`, más **8 recetas nuevas** (`urbano`, `detective`, `samurai`, `tactico`, `universitario`, `ajedrecista`, `streamer`, `retro`) y mayor diversidad automática en `lookAlAzar`.
- **84 jugadas deportivas reales (+24 nuevas) y 28 festejos comunes e icónicos:**
  - **Nuevas jugadas:** fútbol (`panenka`, `vaselina`, `rabona`, `taconazo`, `tiro-esquina`, `olimpico`, `barrida`), básquet (`alley-oop`, `step-back`, `buzzer-beater`, `fadeaway`, `eurostep`), voleibol (`plancha`, `finta-voleibol`, `saque-salto`), tenis (`dejada`, `smash`, `passing`), béisbol (`grand-slam`, `doble-play`), box (`gancho`, `combinacion`) y americano (`hail-mary`, `intercepcion`).
  - **28 festejos (`persona.accion` / `jugada.festejo`):** `siuuu` y `calma` (Cristiano), `pose-suelo`, `arquero` y `banderilla` (Cuauhtémoc Blanco), `palmas-cielo` y `oreja` (Messi), `brazos-cruzados` (Mbappé), `encoger-hombros` (Jordan), `silenciador` y `corona` (LeBron), `a-dormir` (Curry), `hielo`, `salto-pecho` (voleibol), `puno-tenis` y `reverencia` (tenis/ajedrez), `bate-aire` (béisbol), `guantes-arriba` (box), `rayo` (Usain Bolt), `jaque-mate` (ajedrez/esports), `rodillas`, `voltereta`, `puno-cielo`, `baile-gol`, `silencio`, `corazon`, `trofeo` y `derrota`.
  - **Detección automática desde la voz + espectáculo 3D:** si la narración nombra el festejo o al jugador, `jugada.festejo` se asigna solo; `JugadaEnSet` hace correr a los **compañeros a celebrar**, pone a los **rivales en `derrota`** y suma **onda de impacto luminoso, chispas doradas y lluvia de confeti 3D**.

## 5.6.2 {#v5-6-2}

<p class="fecha-version">15 de diciembre de 2026</p>

Rediseño completo de las ciudades 3D con tráfico en vivo, vegetación y 6 estilos arquitectónicos distintos (ya son **102 mundos 3D**):

<figure><img src="/img/v562-ciudades.jpg" alt="Morfeo 5.6.2: 6 ciudades 3D (moderna, Tokio, Europa, latina, cyberpunk y costera)" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Familia de 6 ciudades 3D: moderna, Tokio neón, Europa con techos inclinados, latina colorida, cyberpunk y costera con palmeras</figcaption></figure>

- **Avenida viva y detalles urbanos:** calzada asfaltada con líneas de carril y paso peatonal, banquetas elevadas, farolas encendibles, árboles o palmeras urbanas y coches 3D circulando en ambos sentidos.
- **6 arquitecturas distintas (`FAMILIAS_AMBIENTE.ciudad`):**
  - `ciudad` (moderna con torres escalonadas y antenas), `ciudad-tokio` (letreros verticales neón), `ciudad-europa` (techos mansarda en pizarra y terracota), `ciudad-latina` (fachadas vibrantes y toldos), `ciudad-cyberpunk` (megatorres oscuras con franjas LED) y `ciudad-costera` (torres blancas con balcones, palmeras y horizonte de mar).
  - Variación automática por proyecto y detección directa desde la voz (`Tokio`, `París`, `CDMX`, `cyberpunk`, `Miami`…).

## 5.6.1 {#v5-6-1}

<p class="fecha-version">15 de diciembre de 2026</p>

Ajustes de pulido visual sobre 5.6.0 para primeros planos, ojos y efectos de texto:

- **Parpadeo limpio (sin pupilas encima del párpado):** en personajes estilizados (`CaraRasgos`) y de bloques (`CaraBloque`), el párpado ahora envuelve por delante del iris y comprime/oculta pupila y brillos al cerrarse.
- **Encuadre `rostro` y rótulos sin tapar caras:** `planosRostro()` centra la cabeza en el tercio medio del encuadre vertical y los rótulos suben automáticamente a la zona superior despejada en planos de primer plano (`rostro`, `terror-zoom`, `primer-plano`).
- **Efectos `pip`, `cinetico`, `fondo-gigante` y `avatar-esquina`:** `pip` ahora acepta `texto`, `acento` y `esquina` (`arriba-izq`, `arriba-der`, `abajo-izq`, `abajo-der`); `cinetico` resalta frases de varias palabras entre `*...*`; `fondo-gigante` auto-ajusta su tamaño al ancho del cuadro para no cortarse por los lados; y `avatar-esquina` soporta `esquina` y etiqueta `nombre`.

## 5.6.0 {#v5-6-0}

<p class="fecha-version">15 de diciembre de 2026</p>

Salto completo en narrativa, realismo visual y dinamismo viral: personajes que gesticulan cada palabra, teles y monitores con programas 2D animados, modo historias/terror, capas virales y una capa de IA abierta que crea nuevas herramientas dentro del proyecto.

<figure><img src="/img/v56-narrativa-pantallas.jpg" alt="Morfeo 5.6: zoom al rostro con lip-sync, pantallas 2D animadas y estilos terror, papel y sombra" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Novedades 5.6: primer plano con lip-sync, pantallas 2D vivas (noticiero, CCTV, stream, show), <code>terror</code>, <code>papel</code> y <code>sombra</code></figcaption></figure>

- **Lip-sync real por visemas + zoom automático al rostro:**
  - Los personajes 3D (redondo, estilizado, bloques/Roblox, chibi) y 2D ahora mueven la boca sincronizada palabra por palabra con Whisper (`A/E/O/M/F/L`, dientes, labios redondeados, énfasis de cejas, cabeza y gestos de manos).
  - Nuevos planos automáticos en todos los 97 ambientes: `plano: 'rostro'` (alias `'cara'`, `'primer-plano'`), `'terror-zoom'` (acercamiento lento de suspenso) y `'rostro-rapido'`.
- **Pantallas 2D animadas a 384 px en teles, monitores y laptops 3D:**
  - Quien aparece en la tele ahora es un **personaje 2D animado hablando y parpadeando** (`noticias` con presentador 2D + titular editable, `show` talk show con 2 conductores, `stream` gamer con facecam 2D + juego + chat, `videollamada` con 4 rostros 2D).
  - Nuevas pantallas de trabajo y suspenso: `codigo` con scroll continuo y terminal, `edicion` (timeline NLE con cabezal y barras VU), `cctv` (cámara nocturna con sombra), `terror` (estática + silueta 2D + `03:33`) y `alerta` (emergencia EAS).
  - **Pantallas propias (`pantallas` en `morfeo.config.mjs`):** crea tus propios renderers Canvas 2D para cualquier tele o monitor 3D.
- **Modo Historias y Terror (`estilo: 'terror'`, `formula: 'terror'`, `mundoHistoria`, `reparto` visual):**
  - Diseña primero las reglas y atmósfera del mundo (`mundoHistoria: {reglas, atmosfera: 'terror', hora: 2}`) y los personajes fijos en `reparto` (voz + ropa/rasgos 3D) para mantener 100 % consistencia entre escenas.
  - Nueva fórmula `terror` (28 fórmulas en total) con gancho *In Medias Res*, Regla de Tres, rehook a media historia y cierre en bucle.
- **Dinamismo viral y variedad real de textos (31 estilos, 35 rótulos, 17 subtítulos):**
  - Dos estilos virales nuevos: **`papel`** (collage táctil punteado con stickers recortados) y **`sombra`** (claroscuro obsidiana/neón de alto contraste).
  - Propiedad `energia: 'calma' | 'normal' | 'viral' | 'extrema'` (cortes automáticos cada 1.3–1.7 s + punch-in con rebote y micro-giro en palabras clave) y 3 transiciones rápidas (`latigazo`, `zoom-golpe`, `glitch-corte`).
  - Capas virales nuevas: `hotspot` (punto radar pulsante + línea guía), `pip` (mini-tarjeta inclinada en esquina) y `avatar-esquina` (avatar 2D con lip-sync reaccionando).
  - 8 rótulos nuevos (`terror`, `susurro`, `chat`, `expediente`, `cinta-vhs`, `cinetico`, `burbuja`, `fondo-gigante`, además de `rotuloEstilo: 'auto'`) y 5 subtítulos nuevos (`terror`, `cinetico`, `historia`, `vhs`, `sticker`). `morfeo revisar` avisa si repites el mismo estilo de rótulo en 4+ escenas.
- **IA sin límites (`npx morfeo capacidades [--json]`):**
  - Nuevo comando que expone a personas y agentes de IA (Antigravity, Claude Code, Codex) el catálogo completo, los 12 puntos de extensión (`ambientes`, `piezas`, `pantallas`, `rotulos`, `componentes`, `prendas`, `herramientas/`…) y las herramientas propias ya creadas en el proyecto.

## 5.5.1 {#v5-5-1}

<p class="fecha-version">14 de diciembre de 2026</p>

- **ElevenLabs por API, CLI (OAuth) y MCP:**
  - Nuevo comando `npx morfeo mcp elevenlabs` (alias `morfeo conectar elevenlabs`, `--solo antigravity|claude|codex`): configura automáticamente `https://api.elevenlabs.io/v1/mcp` en **Antigravity**, **Claude Code** y **Codex** sin tocar tus otros servidores MCP, y muestra las instrucciones para **Claude Desktop**, **ChatGPT** y **Grok Build**.
  - Soporte nativo para **ElevenLabs CLI** (`@elevenlabs/cli` + `elevenlabs auth login`, sin copiar API keys en `.env`): usa `modo: 'cli'` o `proveedor: 'elevenlabs-cli'` (o se usa automáticamente si no hay `ELEVENLABS_API_KEY`). [Voces y música](/guia/voces-musica)

## 5.5.0 {#v5-5-0}

<p class="fecha-version">14 de diciembre de 2026</p>

Partidos en vivo para cualquier deporte, siete estilos nuevos, personajes más expresivos y voces gratuitas virales.

<figure><img src="/img/v55-partidos.jpg" alt="Partidos en vivo 5.5: fútbol, básquet, F1 y esports con marcador TV" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Partidos en vivo con <code>partido</code> y marcador TV: fútbol, básquet, F1 y esports</figcaption></figure>

<figure><img src="/img/v55-estilos-nuevos.jpg" alt="Nuevos estilos 5.5: deportivo, esports, cultural y roblox" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Nuevos estilos 5.5: <code>deportivo</code>, <code>esports</code>, <code>cultural</code> y <code>roblox</code></figcaption></figure>

<figure><img src="/img/v55-expresiones-ropa.jpg" alt="Expresiones faciales y ropa 3D 5.5: feliz, enojado, sospecha y bloques" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Parpadeo suave, cejas articuladas, dientes apretados y ropa con cierres, costuras y bolsillos</figcaption></figure>

<figure><img src="/img/v55-deportes-cultura.jpg" alt="Escenarios 5.5: ring-box, skatepark, museo y concierto" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Nuevos escenarios 3D: <code>ring-box</code>, <code>skatepark</code>, <code>museo</code> y <code>concierto</code></figcaption></figure>

- **Partidos en vivo en cualquier deporte (`partido`):** narra un partido completo con acción continua, defensores, uniformes por equipo, sombras de contacto y marcador de transmisión TV en vivo (`marcador-partido`) con reloj y avisos animados (`¡GOL!`, `¡TRIPLE! +3`, `¡CLUTCH!`, `¡NOCAUT! KO`…).
  - **7 escenarios deportivos nuevos (12 en total):** `ring-box` (boxeo, MMA, UFC), `cancha-americano` (NFL, rugby), `pista-carreras` (F1 y automovilismo con autos 3D), `skatepark` (skate, BMX y deportes extremos con patineta 3D), `arena-esports` (cabinas RGB, pantalla gigante y trofeo), `alberca-olimpica` (natación y clavados en 6 carriles) y `estadio-arena` (respaldo automático para cualquier otro deporte).
  - **60 jugadas** con cámara dedicada y sonidos sincronizados al momento exacto de la palabra. [Que se vea pasar](/guia/en-accion)
- **7 estilos nuevos (28 en total):** `deportivo`, `esports`, `cultural`, `roblox` (personajes de bloques automáticos, `Fredoka`, subtítulos `pop` blanco/amarillo y sticker rojo), `viral`, `noir` y `blueprint`, más el rótulo `editorial` con barra vertical y subtítulo `rotuloPie`. [Estilos](/guia/estilos)
- **3 escenarios culturales 3D (97 lugares en total):** `museo` (galería con cuadros y esculturas), `concierto` (escenario de festival con ecualizador LED, luces y público) y `templo` (pirámide escalonada con columnata y antorchas), además de paredes y pisos PBR en interiores. [Ambientes](/guia/ambientes)
- **Expresiones faciales y ropa 3D con detalle:**
  - Parpadeo suave con doble parpadeo ocasional, micro-movimientos oculares (sacadas), doble brillo en los ojos, pliegue del párpado, **cejas arqueadas articuladas en 2 segmentos** con asimetría (`sospecha`, `pensativo`), ceño fruncido, puente nasal y boca animada al hablar (incluidos dientes apretados en `enojado`), tanto en personajes redondos como en `bloques`/Roblox.
  - Textura de tela con pliegues y pespuntes, costuras de hombro y costados, cierre metálico con jalador y bolsillos en chamarras, bolsillo al pecho y tapeta en camisas/polos, pañuelo en saco, cordones con remate en sudaderas, franjas deportivas en uniformes, pespuntes dorados en jeans y calcetas deportivas con franjas al usar `short`.
  - Cambia la cara o la ropa en una sola escena escribiendo `expresion: 'enojado'` o `persona: {...}` sin repetir `ambiente`. [Personajes](/guia/personajes)
- **Voces gratuitas virales sin API key (`edge` y `tiktok`):**
  - **Edge Neural TTS (`npx morfeo voces --edge`):** 14 alias listos sin clave ni cuenta, incluidos `roblox` (`es-MX-JorgeNeural`), `edge-andrew` / `edge-brian` (voces multilingües ultra-naturales hablando español), `edge-dalia`, `edge-alvaro`, `edge-tomas`, `edge-gonzalo`… Instalado automáticamente por `npx morfeo instalar`.
  - **TikTok TTS (`npx morfeo voces --tiktok`):** 15 voces virales reales de TikTok sin clave, incluidas `tiktok` / `tiktok-mx` (`es_mx_002`), `tiktok-julio` (`es_male_m3`), `tiktok-mujer` (`es_female_f6`), `tiktok-es`, `tiktok-jessie` y `tiktok-ghostface`. [Voces y música](/guia/voces-musica)

## 5.4.0 {#v5-4-0}

<p class="fecha-version">14 de diciembre de 2026</p>

<figure><img src="/img/v54-holograma.jpg" alt="Look 3D holograma 5.4 en vitrina, cuarto gamer y laboratorio" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Look 3D <code>holograma</code>: proyección en rejilla azul con aristas cian emisivas</figcaption></figure>

- **Soporte nativo para Antigravity (y cualquier IDE compatible):** `npx morfeo nuevo` y `npx morfeo skills` instalan las 5 guías en `.claude/skills/` y `.agents/skills/` con `.agents/skills.json` y `AGENTS.md`, funcionando igual en Antigravity, Claude Code y Codex. [Skills](/guia/skills)
- **Nuevo look 3D `holograma` (10 looks):** mundo en rejilla azul 3D con aristas cian encendidas (`look: 'holograma'`). [Looks de render](/guia/looks)
- **Catálogo visual y variedad:** nuevo comando `npx morfeo catalogo` y aviso automático en `revisar` cuando un video largo se queda en un solo set estático sin variar registros.

## 5.3.0 {#v5-3-0}

<p class="fecha-version">10 de diciembre de 2026</p>

<figure><img src="/img/v53-lugares.jpg" alt="Nuevos lugares 5.3: biblioteca, laboratorio de física, cueva de cristales y tienda de electrónica" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Nuevos lugares 5.3: <code>biblioteca</code>, <code>laboratorio-fisica</code>, <code>cueva-cristales</code> y <code>tienda-electronica</code></figcaption></figure>

- Cada lugar sale en varias versiones: el mismo set cambia de paleta, de muro del fondo y de detalles de un video a
  otro. Los paisajes cambian de tono, de forma del terreno y de vegetación (la montaña, en cinco formas).
- `opciones.version` (o `variante`) fija una versión. El mismo set en dos sitios distintos del video sale en dos
  versiones; de día y de noche sigue siendo el mismo.
- Lugares nuevos: `biblioteca`, `biblioteca-moderna`, `libreria`, `laboratorio-biologia`, `laboratorio-fisica`,
  `laboratorio-robotica`, `cueva-cristales`, `cueva-hielo`, `mina`, `cueva-lava`, `gruta`, `tienda-abarrotes` y
  `tienda-electronica`, con sus planos, su sonido de fondo y su ropa.
- Familias nuevas `biblioteca`, `cueva` y `tienda`; `laboratorio` suma tres. `ambiente: 'auto'` los reconoce por la voz.
- La cueva ya no sale con la persona de espaldas en su plano.

## 5.1.2 {#v5-1-2}

<p class="fecha-version">10 de diciembre de 2026</p>

- Opción `tempo` en las voces de ElevenLabs (de 0.5 a 2): acelera o frena la grabación sin cambiar el tono. Eleven v4,
  el modelo más expresivo de ElevenLabs, no acepta `speed`; con `tempo: 1.15` suena al ritmo de siempre.
- Cambiar el `tempo` no vuelve a cobrar la voz: la grabación original se queda en caché y el tempo se aplica encima.

## 5.1.1 {#v5-1-1}

<p class="fecha-version">10 de diciembre de 2026</p>

- En los nueve interiores de la 5.1 (oficinas, laboratorios, centro de datos y estudios) el plano de la persona
  quedaba a menos de dos metros y la cara llenaba el cuadro. Ahora la cámara se aleja y se ve de medio cuerpo.
- Las sillas de los cubículos y del laboratorio de electrónica daban la espalda a la cámara; ahora miran hacia ella.

## 5.1.0 {#v5-1-0}

<p class="fecha-version">10 de diciembre de 2026</p>

Todas las escenas de un video se ven distintas.

<figure><img src="/img/v51-interiores.jpg" alt="Nueve interiores nuevos 5.1: oficina startup, centro de datos, estudio podcast y estudio TV" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Interiores 5.1: <code>oficina-startup</code>, <code>centro-datos</code>, <code>estudio-podcast</code> y <code>estudio-tv</code></figcaption></figure>

- **Ninguna toma repetida**: cada escena toma un ángulo que su lugar no ha usado en el video, y los cortes dentro
  de la escena también. Antes cada escena que cambiaba de lugar volvía al plano general y sin cortes. Si se acaban los
  planos, sale un ángulo nuevo derivado de uno existente. [Cámara](/guia/ambientes#camara)
- **Nueve interiores nuevos**: oficina ejecutiva, startup y de cubículos; laboratorio de química y de electrónica;
  centro de datos; estudio de grabación, de podcast y set de noticias. Cada uno con 7 ángulos.
  [Ambientes](/guia/ambientes)
- **Oficinas y laboratorios que cambian**: `oficina` y `laboratorio` toman una versión distinta en cada lugar del
  video y en cada video.
- **Ventanas tranquilas**: un incendio o una explosión por la ventana solo sale si la frase dice dónde pasa ("el juego
  explotó en ventas" ya no prende nada) y vuelve a la calma en la escena siguiente.
- **`revisar` avisa tomas repetidas**: el mismo `plano` del mismo lugar en dos escenas.

## 5.0.0 {#v5-0-0}

<p class="fecha-version">9 de diciembre de 2026</p>

Cuando el guion habla de una consola, todo lo que la rodea es de esa consola y de su época.

<figure><img src="/img/v50-consolas.jpg" alt="Consolas 3D reales 5.0: PS5, N64 con tele de bulbo y Switch" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Consolas reales 3D con sus controles y su época: PS5, N64 y Switch</figcaption></figure>

- **Cada consola con su forma**: 20 de sobremesa (PS1, PS2, PS3, PS4, PS5, Xbox, Xbox 360, Xbox One, Xbox Series,
  NES, Super Nintendo, Nintendo 64, GameCube, Wii, Wii U, Switch, Switch 2, Mega Drive, Atari y Dreamcast) y 9
  portátiles (Game Boy, Game Boy Advance, DS, 3DS, PSP, Vita, Switch Lite, Steam Deck y la Switch en mano). Antes
  todas salían como la misma caja blanca.
- **Su control**: el control cuadrado del NES, el de tres brazos del N64, el morado del GameCube, el Wiimote, los
  Joy-Con, los DualShock, el DualSense blanco, los de Xbox con las palancas cruzadas… Sale junto a la consola y con
  `objeto: 'control'` (o `objeto: 'control de N64'`).
- **Cartuchos y discos con la portada**: con `juego: 'Ocarina of Time'` en la escena, `objeto: 'cartucho'` es el
  cartucho de esa consola con la portada en la etiqueta, y `objeto: 'disco'` la caja (azul de PS4, verde de Xbox,
  roja de Switch…) con la portada y el disco impreso enfrente.
- **La portada en las pantallas**: la tele, el monitor y la laptop muestran la portada del juego de la escena.
- **La tele de su época**: con una consola retro sale una tele de bulbo (de madera o gris); con PS2, GameCube o Xbox,
  una de bulbo plateada o una plana gruesa; con las modernas, una delgada. Los monitores también (de bulbo beige en lo
  retro).
- **Muebles que cambian**: la silla (de madera en lo retro, de oficina o gamer de colores), el escritorio, el sillón,
  la mesa de centro (de madera o de vidrio) y los audífonos (de espuma, gamer con micrófono, blancos o de estudio)
  cambian de un video a otro y con la época. En un cuarto retro no hay tiras LED.
- **Se ve la que nombra la voz**: si el guion dice "la PS2", esa consola y su mundo siguen en las escenas siguientes
  hasta que se nombre otra. `consola: 'n64'` en la escena la fija a mano; `consola: false` vuelve a lo genérico.

## 4.9.4 {#v4-9-4}

<p class="fecha-version">9 de diciembre de 2026</p>

- **Portadas que llaman la atención**: `<título> (portada).jpg` ahora pone pocas palabras enormes al centro, con
  contorno grueso, y la palabra clave en una etiqueta de tu color. El fondo sale con zoom (el personaje se ve más
  grande) y con más color y contraste. El texto queda dentro del recorte de la cuadrícula de TikTok.
- **El fondo tiene que ver con el título**: la portada ya no sale siempre de la primera escena; toma la que muestra lo
  que dice el texto (el juego, la cifra, el objeto). Puedes fijarla con `portadaEscena: 3` o, si ninguna sirve, crear
  una escena solo para la portada con `portadaFondo: {ambiente: 'arcade', juego: 'Tetris'}` (no sale en el video).
- Escribe un texto corto para la portada en el guion: `portada: 'GTA 6 vs un juego de *1998*'`. Sin él, se usa el
  título.

## 4.9.3 {#v4-9-3}

<p class="fecha-version">9 de diciembre de 2026</p>

- **Nadie atraviesa su asiento**: quien está sentado se apoya en la silla, el sillón o la banca que tiene abajo, sea
  niño o adulto (antes el asiento le cruzaba el cuerpo, sobre todo a los niños).
- **Apagón que se ve**: con el lugar puesto por escena, `luz: 'apagon'` ya no deja todo en negro; la tele sigue
  prendida y alumbrando, y por la ventana se ve la ciudad apagada.
- **El juego correcto en la tele**: frases como "el nivel 157" o "transmitía en vivo" ya no cambian el juego que se
  estaba mostrando.

## 4.9.2 {#v4-9-2}

<p class="fecha-version">9 de diciembre de 2026</p>

- **Ventanas distintas**: la ciudad que se ve por la ventana cambia en cada video y en cada ventana, con luces que se
  prenden, nubes y aviones; y muestra lo que cuenta la voz (incendio, apagón, fuegos artificiales, tormenta…).
- **Pantallas con su programa**: teles, monitores, laptops y maquinitas ya no muestran todas lo mismo; si la voz habla
  de un juego, se ve ese juego.

## 4.9.1 {#v4-9-1}

<p class="fecha-version">9 de diciembre de 2026</p>

- **La mano entra en el hoyo**: al atravesar la pared, la criatura estira el brazo y sus garras pasan por el hoyo.
- **Del lado correcto**: "una mano atravesó la pared" o "desde afuera" = la criatura está afuera y solo entra su brazo;
  si ya estaba adentro, rompe la pared para salir y los pedazos caen hacia afuera.
- El hoyo ya no cae detrás de una ventana o un cuadro.

## 4.9.0 {#v4-9-0}

<p class="fecha-version">9 de diciembre de 2026</p>

<figure><img src="/img/criaturas-luces.jpg" alt="Criaturas erguidas y luces 3D por escena en 4.9" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Criaturas de pie, colisiones y luces 3D reales por escena</figcaption></figure>

- **Criaturas de pie**: `hombreLobo`, `chupacabras` (ahora de pie) y `nahual` con su propia complexión: cabeza de animal,
  cuerpo jorobado con músculo, garras y patas de animal. `{erguido: 'cabra'}` hace lo mismo con cualquier especie
  ([figuras](/guia/primera-persona#figuras-en-el-set)).
- **Nada se atraviesa**: figuras y actores se apartan de muebles, de la persona y de quien está sentado.
- **Coherencia con la voz**: "movió la mesa" la desliza, "aventó la mesa" la parte y la avienta, "atravesó la pared"
  deja un hoyo del tamaño de la criatura ([figuras](/guia/primera-persona#figuras-en-el-set)).
- **Luces de verdad por escena**: `luz` (apagón, parpadeo, linterna, relámpago, emergencia) ya mueve las luces 3D en vez
  de oscurecer el cuadro, e `iluminacion` (terror, dramática, contraluz, noir, cálida, suave) arma luz principal,
  relleno y borde según la toma ([suspenso](/guia/primera-persona#suspenso)).

## 4.8.0 {#v4-8-0}

<p class="fecha-version">8 de diciembre de 2026</p>

- **`morfeo clonar`**: mide un video que te gusta (ritmo, color, subtítulos, voz, lugar, hora y protagonista) y lo
  vuelve un estilo y un guion borrador con su lugar y sus tomas. Solo guarda medidas
  ([clonar](/guia/estilos#clonar-el-estilo-de-un-video)).
- **Luz de cada hora**: sol en su lugar real y cielo de esa hora (amanecer rosado, atardecer naranja, noche con luna).
  Adentro, la luz entra por la ventana con su color. `hora: {de: 17, a: 20.5}` atardece mientras hablas
  ([hora](/guia/ambientes#la-luz-de-cada-hora-4-8)).
- **Actores**: carros que arrancan, frenan y derrapan, niños que cruzan, perros que pasan, en la palabra que dice la voz
  ([actores](/guia/ambientes#actores-lo-que-se-mueve-cuando-lo-dice-la-voz-4-8)).
- **El estilo aprende con cada video**: al terminar dice qué tanto se parece a su estilo y guarda el grado de color
  que lo acerca para el siguiente; `aprobar` y `rechazar` lo deciden tú
  ([aprender](/guia/estilos#que-el-estilo-aprenda-con-cada-video)).
- **`ultra` con eliminador de ruido**: 16 muestras se ven como 32, en la mitad del tiempo ([ultra](/guia/looks#ultra-trazado-de-rayos)).
- **Nivel `rebote`**: luz que rebota entre superficies y sombra de contacto con WebGPU, casi tan rápido como `normal` ([rebote](/guia/looks#rebote-luz-que-rebota-rapido)).
- `--escenas` ya no empieza con un cuadro de la escena anterior.
- Lugar nuevo **`linde`** (orilla del bosque con pinos, edificios o montes) y animales **furiosos** que rugen.
- Lugares **`rancho`** y **`cocina-rancho`** para historias de pueblo, y **`estadio-capas`**: un estadio en corte que se
  arma por capas mientras explicas ([rancho y estadio](/guia/ambientes#rancho-y-su-cocina-4-8)).
- **Roles**: `personaje: 'abuela'`, `'abuelo'`, `'niño'`… ya salen con su edad y su pelo; atuendos `ranchero` y
  `ranchera` (sombrero de palma, rebozo) ([roles](/guia/personajes#roles-el-abuelo-la-abuela-el-nino-4-8)).
- **Cabra** (`chiva`) con cuernos curvos y ojos que brillan en la oscuridad (`ojos` en la figura).
- **`plano: 'quien'` sobre el hombro** en lugares sin primera persona: plano y contraplano en las pláticas
  ([sobre el hombro](/guia/primera-persona#sobre-el-hombro-4-8)).
- Arreglo: las `etiquetas` de varias escenas en el mismo lugar ya no se pierden (solo quedaban las de la primera).
- `grado` con números y `cadaCorte` (segundos entre cortes) en el video.
- Por dentro, la carpeta del motor se llama `animacion/` (ya no queda el nombre de Remotion). Los componentes viejos
  que importan de `'remotion'` siguen funcionando.
- Arreglo: un animal ya no sale con la corbata o la bufanda del look al azar de las personas.

## 4.7.0 {#v4-7-0}

<p class="fecha-version">8 de diciembre de 2026</p>

<figure><img src="/img/acciones-objeto.jpg" alt="Acciones del objeto 3D sincronizadas con la voz en 4.7" loading="lazy" style="width:100%;border-radius:12px"><figcaption>El objeto 3D se avienta, cae, aprieta o vibra justo en la palabra que dice la voz</figcaption></figure>

- **El objeto hace lo que dice la voz**: "lo avientas" lo lanza girando, "se cae" lo deja caer y rebotar, "aprietas"
  lo aprieta, "vibra" lo hace vibrar… 11 acciones, en su palabra y con sonido
  ([acciones](/guia/ambientes#lo-que-hace-el-objeto-4-7)).
- **Escena sin el lugar 3D**: `ambiente: false` en una escena la deja en 2D con su fondo, aunque el video tenga lugar.
- **`revisar` avisa tomas casi vacías** donde lo importante se ve chico.
- Arreglo: `romper`, `adentro` y las jugadas buscaban su palabra en todo el video; ahora la buscan en su escena (un
  "cae" de la escena 4 ya no se dispara con el de la escena 1), y sus segundos cuentan desde su escena.

## 4.6.0 {#v4-6-0}

<p class="fecha-version">8 de diciembre de 2026</p>

<figure><img src="/img/infografia-46.jpg" alt="Infografía de documental 4.6 con cotas, cronómetro y etiquetas" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Infografía de documental: cotas en arco, cronómetro con decimales y etiquetas técnicas</figcaption></figure>

- **Infografía de documental**: cotas finas con la trayectoria punteada en arco, cronómetro que cuenta con
  decimales (0,004 s) y datos en etiqueta negra chica (`estilo: 'tecnico'` / `'etiqueta'`)
  ([anotaciones](/guia/mundo#infografia-de-documental-4-6)).
- **Etiqueta pegada al objeto 3D**: `objeto: {buscar: 'control', etiqueta: '280 g'}`.
- **Cabecera**: título-gancho fijo arriba con la palabra clave en caja de color.
- **Cierre «GUÁRDALO»**: `{type: 'cta', pide: 'guarda'}`, con el marcador que se llena; la IA del guion ya lo puede elegir.

## 4.5.0 {#v4-5-0}

<p class="fecha-version">8 de diciembre de 2026</p>

<figure><img src="/img/estilo-juego.jpg" alt="Estilo juego y capas de retos en 4.5" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Estilo <code>juego</code>, capas de retos, modo <code>esquema</code> y tarjetas de stats</figcaption></figure>

- **Estilo `juego`** para retos y juegos de celular: rayos de sol que giran, letra gorda con contorno, colores de
  dulce y todo rebota ([estilos](/guia/estilos)).
- **Retos para jugar con el video en pausa**: capas `reto` ("encuentra la Q", "¿cuántas hay?", con cuenta atrás y
  respuesta), `ronda` (cortinilla), `versus` (TÚ contra RIVAL) y `stats` (tarjeta con barras), todas con su sonido
  ([retos](/guia/en-accion#retos-de-juego-de-celular)).
- **Modo `esquema`**: diagrama azul plano con partículas amarillas que fluyen, para explicar un proceso en cualquier
  estilo ([modos](/guia/mundo#rayos-x-plano-y-holograma)).
- **Fórmulas `rondas` y `tipo`** ("¿qué tipo de gamer eres?").
- Los estilos `tech`, `leyenda` y `estante` ya cargan su letra (antes salían con la de respaldo), y las letras con
  número en el nombre, como Baloo 2, ya no caen a una con serifas.

## 4.4.0 {#v4-4-0}

<p class="fecha-version">8 de diciembre de 2026</p>

<figure><img src="/img/realista.jpg" alt="Acabado pulido y apariencia realista en 4.4" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Acabado pulido por defecto y apariencia <code>realista</code></figcaption></figure>

- **Acabado pulido por defecto**:
  - un cambio de plano cada 2–3 s y acercamientos rápidos en las palabras clave;
  - en 3D, cámara que se mueve un poco, como en mano;
  - subtítulos más grandes, que no cortan la frase en un artículo;
  - color sin sepia y sin tilt-shift;
  - whoosh en cada corte y volumen parejo a −14 LUFS;
  - menos bandas en los degradados.

  `pulido: false` lo apaga ([acabado pulido](/guia/looks#acabado-pulido-4-4)).
- **El nivel `normal` se ve mejor**: sombras suaves, desenfoque de fondo, contraste y viñeta. El de antes se llama `clasico`.
- **Apariencia realista**: los objetos protagonistas salen fotorrealistas, sobre una mesa real, con la luz de un lugar
  real y el fondo con bokeh. Todo viene de Poly Haven (CC0). Un objeto que no está en Poly Haven se queda en el estudio
  estilizado. Se controla con `apariencia` y `fondoRealista` ([apariencia realista](/guia/ambientes#apariencia-realista-4-4)).

## 4.3.7 {#v4-3-7}

<p class="fecha-version">2 de diciembre de 2026</p>

- `npx morfeo doctor` aprueba los scripts de instalación de Morfeo y esbuild en los proyectos creados antes de la 4.3.6: npm 11 ya no avisa en cada `npm install`. Si tú pusiste alguno en `false`, lo respeta.
- `doctor` dice qué parche de seguridad tiene el proyecto (antes nombraba unos que ya no existen).

## 4.3.6 {#v4-3-6}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Windows probado a fondo**: instalar, los ejemplos, 3D, caché por escena, animática, revisión y todos los niveles funcionan igual que en Mac.
- **Sin tarjeta gráfica, mucho más rápido**: el modo por procesador ya no pasa toda la página por gráficos emulados; un video 2D sale en menos de un minuto (antes más de 10).
- La prueba de la tarjeta gráfica ya no confunde el dibujo por software de Windows con la tarjeta.
- Whisper se instala bien desde Git Bash (lo que usa Claude Code en Windows).
- Ya no aparece un archivo `CONOUT$` en el proyecto al instalar desde Git Bash o un editor.
- `npm audit` vuelve a dar 0 avisos, y los proyectos nuevos no muestran el aviso de `allowScripts` de npm 11.
- `npx morfeo doctor` sugiere cómo instalar ffmpeg según tu sistema (winget, brew o apt).

## 4.3.5 {#v4-3-5}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Portadas de juegos de celular** ([guía](/guia/en-accion#portada-del-juego)): `juego: 'Pokémon GO'`, `'Flappy Bird'` o `'Clash Royale'` ya traen su imagen correcta (antes «Pokémon GO» traía la de *Pokémon: Let's Go, Pikachu!*). Como su imagen suele ser el logo, horizontal, entra plano en vez de como caja.

## 4.3.4 {#v4-3-4}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Carretera de noche con cielo**: luna, estrellas, nubes y cerros; niebla que se ve, pinos y casas a los lados.
- Se quita `morfeo studio` (la vista previa en el navegador). Para revisar un video usa `animatica` o `previa`.
- Arreglo: algunos videos 3D con letreros salían en negro.

## 4.3.3 {#v4-3-3}

<p class="fecha-version">2 de diciembre de 2026</p>

- Al volante, la mano izquierda agarra el aro y el teléfono va delante: ya no atraviesan el volante.

## 4.3.2 {#v4-3-2}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Volante a la vista al manejar**: rayos, centro y columna, que de noche reflejan la luz del tablero.
- **Puerta de atrás que se abre** (`puertaEscena`) y toma `puerta` para ver quién está afuera.

## 4.3.1 {#v4-3-1}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Lugar `carretera`** ([guía](/guia/primera-persona#la-carretera-de-noche)): manejas de noche solo con tus faros, con niebla, fantasmas reflejantes, un letrero de kilómetro que pasa una vez y asiento de atrás. Tomas `pov`, `camino`, `atras`, `puerta`.
- **Pantalla de GPS o app de viajes** (`navegacion`): instrucción con flecha, ruta normal, fuera del camino o recalculando, pasajero, solicitud de viaje y aviso. Toda pantalla del teléfono acepta `bateria` (roja en 10 % o menos).
- **Gente que se sube a media historia**: `desde`, `hasta` o `escenas` en cada persona sentada.
- `volante` con modo noche de verdad.
- Arreglo: lo casi negro ya no sale blanco en los niveles `detallado` y `cine`.
- El botón de cierre dice «SÍGUEME PARA LA PARTE 2».

## 4.3.0 {#v4-3-0}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Pósters de películas y series** ([guía](/guia/en-accion#poster-de-pelicula-o-serie)): `pelicula: 'Titanic'` o `serie: 'Stranger Things'` en la escena, igual que `juego`. El póster entra plano cuando la voz lo nombra; de una serie se toma el de su primera temporada. Acepta el nombre en español ('El viaje de Chihiro', 'Los Simpson'). Viene de Wikipedia sin clave; con una clave gratis de TMDB, en alta resolución.

## 4.2.0 {#v4-2-0}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Portadas de videojuegos** ([guía](/guia/en-accion#portada-del-juego)): pon `juego: 'Halo 2'` en la escena y la caja del juego entra cuando la voz lo nombra: gira, se mece y le cruza un brillo. Morfeo la busca sola (en Wikipedia, sin clave; con una clave gratis de Twitch, en IGDB y en alta resolución) y la guarda para la próxima vez. También como capa `{tipo: 'portada', juego}`, con franja de consola, pie con título y año, o plana.

## 4.1.0 {#v4-1-0}

<p class="fecha-version">2 de diciembre de 2026</p>

- **Caché por escena:** cada escena terminada se guarda; al volver a renderizar solo se dibujan las que cambiaron y se unen al cuadro exacto. Sin cambios, un video de 52 s pasa de 95 s a 2 s; cambiando un rótulo, a 35 s. Empaquetar solo se repite si cambió el código. `MORFEO_SIN_CACHE=1` lo apaga.
- **Captura más rápida** (12–15 % menos tiempo, misma imagen) y **cambio de lugar al cuadro exacto**: ya no se cuela ningún cuadro del lugar anterior.
- **Nivel `ultra`: trazado de rayos** como en Blender: luz, sombras suaves, reflejos y rebotes de luz reales. Cada cuadro acumula 32 muestras (`--muestras 8` para probar rápido, más para menos grano). Es lento: ~3–11 s por cuadro en una Mac M4. [Ver la guía](/guia/looks#ultra-trazado-de-rayos).
- **Dentro de un transporte** ([guía](/guia/en-accion#dentro-de-un-transporte)): cabina de avión con pasajeros y nubes que pasan, vagón de metro con el túnel que corre por las ventanas y vista del conductor al volante con la carretera, el tablero y la aguja. Salen solos con «avión», «metro» o «manejando».
- **Mapa en relieve**: con `relieve: true`, cada país o estado de México sube a la altura de su dato (antes solo columnas).
- **Capas `ruleta`** (gira y para en la rebanada que digas, con tic-tic) y **`cancha2d`** (tiros que aparecen uno por uno sobre la cancha de básquet o futbol, zonas que se encienden y el porcentaje).
- `three` 0.186.

## 4.0.0 {#v4-0-0}

<p class="fecha-version">1 de diciembre de 2026</p>

- **Motor de render propio, sin Remotion.** Cada cuadro lo dibuja Chrome (oficial, versión fija), esbuild empaqueta la animación y FFmpeg codifica.
  - **0 avisos de `npm audit`** desde el primer `npm install`, y menos de 100 paquetes (antes 281).
  - **Sin licencia de Remotion:** ya no hace falta, también para empresas.
- **Más rápido:** hasta 21 % menos tiempo en 2D y 11 % en videos largos; en 3D igual. Empaquetar baja de 3–10 s a menos de medio segundo. El nivel rápido sale en 24 s donde antes tardaba 37.
- **Mismas imágenes** que antes en todo lo probado (render, previa, animática, `--escenas`, niveles, cine, comparativo, miniatura, portada y clips de video). Al cambiar de lugar ya no se ven un par de cuadros del lugar anterior.
- **Tu tarjeta gráfica, la que mejor funcione:** `instalar` prueba Metal, D3D11, Vulkan u OpenGL y se queda con la más rápida que dibuje bien; sin GPU usable, el procesador. Cuántas cosas dibuja a la vez depende de la memoria libre.
- **Whisper** se instala sin Remotion (se compila en Mac y Linux; en Windows viene listo) y da los mismos tiempos por palabra.
- **Requisito:** Node.js 22 o más nuevo. Al actualizar, `npx morfeo instalar` agrega ffmpeg al entorno de Python y baja el navegador nuevo.
- `render.motor` desaparece: solo hay un motor.

## 3.3.1 {#v3-3-1}

<p class="fecha-version">1 de diciembre de 2026</p>

- **Sin avisos de `npm audit`**: tres dependencias de Remotion (`ws`, `cross-spawn` y `terser`) venían en versiones con avisos de seguridad. `npx morfeo instalar` y `npx morfeo doctor` ponen las versiones parchadas en tu proyecto y reinstalan; los proyectos nuevos ya nacen así.
- **Bienvenida animada** al instalar, y al terminar cada video o instalación una leyenda: Morfeo es gratis y puedes [apoyarlo](https://buymeacoffee.com/ureck).
- **Créditos**: `npx morfeo creditos` y la [página de créditos](/creditos) con el software y los recursos libres que usa, cada uno con su licencia.

## 3.3.0 {#v3-3-0}

<p class="fecha-version">1 de diciembre de 2026</p>

- **Que se vea pasar** ([guía](/guia/en-accion)): cuando la voz dice «gol», «canasta», «triple» o «jonrón», sale la jugada completa y el balón llega en esa palabra (red que se infla, aro que vibra, portera que se lanza, celebración, toma de la jugada y su sonido). 11 jugadas en 5 canchas y las tuyas en el config.
- **Lugares de trabajo con gente trabajando**: restaurante, supermercado, obra, hospital, fábrica, barbería y gimnasio. El verbo de la voz («prepara», «cobra», «revisa», «empaca»…) pone a la persona a hacerlo y lleva la cámara a ese puesto. 21 oficios con su herramienta.
- **Piezas de los ejemplos**: calles vistas desde arriba con semáforos y glorieta, mapa del mundo en relieve con columnas por dato (países, estados de México y ciudades) y rutas, edificio o ciudad subterránea en corte, set de programa de TV, pila de dinero que se duplica y mano con rayos X.
- **Personajes**: estilo `comic` (cabeza enorme, ojos grandes, rubor), ropa como otra capa (tela, dobladillo, cuello, cinturón, tenis con volumen) y animales con pelo, cuerpo de una pieza, patas con rodilla y garras, y una ballena propia. Un animal protagonista se encuadra según su tamaño.
- **Rápido o detallado**: niveles de render `rapido` (720p, para probar), `normal`, `detallado` (más contraste, color, reflejos y sombras suaves) y `cine` (además, desenfoque de movimiento real). `--niveles` saca los cuatro y un comparativo en columnas con lo que tardó cada uno. [Ver la guía](/guia/looks#rapido-o-detallado).
- **Estilos** `halo`, `tech`, `leyenda` y `estante` (con sus lugares: vitrina y estante con placa y mascota), rótulos `kicker` y `onomatopeya`, capas `app` (menú, pago, chat, notificación…), `puntos`, `numero3d` y `casillas`, y fórmulas `estante`, `puntaje`, `producto` y `leyenda`.
- **Sonido por lo que pasa**: pasos, patada, red, ovación, silbato, un objeto que aparece o se abre, el toque en una app y el golpe de cada rótulo, con tono que varía y bajo la voz. Tus sonidos y a qué suena cada cosa en el config.

## 3.0.4 {#v3-0-4}

<p class="fecha-version">27 de noviembre de 2026</p>

- **Por dentro**: cuando la voz dice qué hay dentro de algo, el objeto se abre (o queda en rayos X, o se despieza) y la pieza que se nombra brilla, se acerca y lleva su etiqueta. Con interior hecho: cartucho, consola, control, celular, tableta, tele, monitor, carro y casa (cimientos, castillos con varillas, ladrillos, losa, tubería y cableado). Cualquier otro objeto se despieza o arma su interior con `adentro.piezas`. [Ver la guía](/guia/textos#por-dentro).
- Pieza nueva: carro.

## 3.0.3 {#v3-0-3}

<p class="fecha-version">26 de noviembre de 2026</p>

- **Objetos con estado y daño**: cualquier objeto puede estar nuevo, usado, gastado, sucio, oxidado, quemado, maltratado, roto (con grietas) o destrozado, y romperse en una palabra (`romper: {en: 'cayó', tipo: 'estrellar' | 'choque' | 'explotar' | 'aplastar'…}`) con pedazos, chispas, humo, sacudida y sonido. En 3D y en imágenes 2D; también para tus mundos (`Desgaste` en el kit).
- Piezas nuevas: celular, tele, monitor y tableta.
- Balones especiales: de fuego, de hielo, de rayo y de energía, en la mano o en las acciones.
- El cielo de los paisajes sigue la hora: de noche con luna y estrellas, al atardecer naranja (antes salía el sol siempre). La persona de los paisajes mira a la cámara.
- Partidos por rama: femenil (solo mujeres), varonil o mixto; Morfeo la detecta del guion.
- Lugar nuevo: sala de cómputo (laboratorio de computación, de IA o de videojuegos), distinto del laboratorio de química.

## 3.0.2 {#v3-0-2}

<p class="fecha-version">26 de noviembre de 2026</p>

- **Nada limitado por el catálogo** ([guía](/guia/personajes#lo-que-no-existe-se-agrega)): prendas y partes del cuerpo propias en cualquier ranura (casco, tenis, tatuaje, cuernos, cola, piercing, peinado…) o como `extras` sin límite, en 3D y 2D; reemplazan a las de fábrica con el mismo nombre.
- **Especies propias**: con datos sobre una de fábrica o con un archivo propio.
- Todo se guarda y se reusa desde la biblioteca, igual que lugares, objetos, oficios, acciones y rótulos.

## 3.0.1 {#v3-0-1}

<p class="fecha-version">26 de noviembre de 2026</p>

- **Cuerpos diversos** ([guía](/guia/personajes#cuerpos-diversos-y-rasgos-de-la-piel)): acné, ojeras, manchas (vitíligo), cicatrices en mejilla, ojo, frente, labio o ceja, parche; partes que faltan (brazo, antebrazo, mano, pierna, ojo, oreja), prótesis (pierna, hoja de carrera, gancho, mano) y apoyos (bastón, muletas, silla de ruedas, andadera). En 3D y en 2D.
- Los peces nadan con aletas laterales y ya no se les ponen alas; a las aves tampoco (ya traen las suyas).

## 3.0.0 {#v3-0-0}

<p class="fecha-version">26 de noviembre de 2026</p>

Los videos de un canal ya no se parecen entre sí (salvo las series).

<figure><img src="/img/personajes-3.jpg" alt="Personajes por piezas en 4 estilos y 56 oficios en 3.0" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Personajes por piezas en varios estilos, oficios, acciones animadas y animales</figcaption></figure>

- **Personajes por piezas** ([guía](/guia/personajes)): cuatro estilos de cuerpo (redondo, bloques, chibi, estilizado), 25 peinados, 24 gorras y sombreros, lentes, aretes, collares, corbatas, 18 prendas, calzado (tenis, botas, tacones…), reloj, pulsera, mochila, capa y alas. 56 oficios como recetas que se cambian pieza por pieza; los tuyos en `atuendos`.
- **Sin decir cómo va vestida**, cada video tiene otra persona, vestida según el lugar; la gente de fondo también cambia.
- **Piel, cara, barba y bigote**: tonos con nombre, ojos, cejas, nariz, labios, orejas, lunar, cicatriz, 7 barbas y 5 bigotes.
- **Acciones animadas**: correr, patear a gol, festejo, tiro a la canasta, clavada, remate, cabezazo, batear, lanzar, saque, bailar y más, con su balón. Se cambian o se crean en `animaciones`.
- **Modelos animados** (Kenney y KayKit) y **33 animales** con accesorios; un animal puede ser el protagonista.
- **Textos** ([guía](/guia/textos)): unas 50 tipografías que se bajan solas (`rotuloFuente`, `fuente` en cualquier capa), 15 rótulos nuevos, rótulos propios y 5 subtítulos nuevos.
- **Dirección de arte por video**: grado de color y tono del set distintos en cada video; `revisar` avisa cuando un video se parece a los anteriores.
- **Paisajes**: relieve, roca, nieve, cielo, agua y vegetación mucho más detallados; nuevos cañón, volcán, río, pradera, selva y cascada.
- **2D**: luz, viñeta, papel o grano según el estilo, y caricaturas con las mismas piezas y sombreado.
- Para volver al personaje de antes: `persona: {estilo: 'clasico'}`. Para quitar el color automático: `direccion: false`.

## 2.0.2 {#v2-0-2}

<p class="fecha-version">25 de noviembre de 2026</p>

- Videos con varios lugares 3D: al cambiar de lugar, el lienzo ya no se queda congelado en la imagen del lugar anterior (pasaba con ciertas secuencias, como montaña → oficina → nevado → montaña).
- Si un render se atora al codificar el video, ahora se corta y se reintenta solo en lugar de quedarse esperando.

## 2.0.1 {#v2-0-1}

<p class="fecha-version">25 de noviembre de 2026</p>

- **`look` por escena**: un momento en pixel art o cómic y el resto normal (`{say: '…', look: 'pixel'}`). Los looks de baja resolución se ven mejor así que en todo el video.
- Estudio: el pedestal ya no queda enterrado en el fondo y los objetos se ven completos (antes se cortaban en diagonal por abajo).
- El plano del objeto se acerca menos: los objetos altos ya no se salen del cuadro.
- Plastilina y juguete: un objeto que cambia de color entre escenas ya no se queda con el color del primero.
- Cierre `comparte`: si el texto ocupa dos renglones, ya no choca con tu avatar. La capa `balanza` trae un panel oscuro y letras más grandes para leerse sobre cualquier fondo.

## 2.0.0 {#v2-0-0}

<p class="fecha-version">24 de noviembre de 2026</p>

Morfeo deja de estar limitado a lo que trae: tu IA crea lo que el tema pide y lo guarda para siempre.

<figure><img src="/img/looks.jpg" alt="Looks de render 3D presentados en 2.0" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Looks de render 3D (cómic, pixel, PS2, neón, tinta, papel, boceto, plastilina y juguete) y biblioteca de plantillas</figcaption></figure>

- **[Elementos a la medida y biblioteca](/guia/elementos-propios)**: lugares 3D (`defineAmbiente`, que crecen con la
  historia), piezas 3D, fondos 2D y personajes propios en `morfeo.config.mjs`, elegidos solos por sus palabras.
  Biblioteca en `~/.morfeo/plantillas` que sirve en todos tus proyectos: `npx morfeo plantillas`, `plantilla guardar`,
  `usar`, `editar` (con `deshacer`) y `variante`. Guía nueva para tu IA: `morfeo-plantillas`.
- **[Looks de render](/guia/looks)**: el mismo video 3D en cómic, pixel, PS2, neón, tinta, papel, boceto, plastilina o
  juguete. `look` en el guion o `--looks comic,pixel` para sacar variantes.
- **Vista desde arriba** en todos los lugares: `plano: 'cenital'`.
- **7 fórmulas nuevas** ([Historias](/guia/historias#formulas)): `elige`, `despiertas`, `pausa`, `imagina`, `ranking`,
  `balanza` y `rant`.
- **8 capas nuevas** ([Capas](/guia/capas#recursos-de-guion)): `opciones`, `balanza`, `panel-led`, `pausa`,
  `rebobinar`, `pie`, `comparte` y `parte2`.
- Videos a **60 cuadros por segundo** (más fluidos; el render tarda más). Postproceso `realista`. Uniformes con
  `ropa2`, `patron` (rayas, mitades, banda) y número en la espalda; gradas más llenas.
- El render se reintenta solo si una pestaña se queda atorada (y da un error claro en vez de quedarse colgado).
- Nuevas piezas en `morfeo/kit` para armar lugares: `Gradas`, `TorreLuz`, `Porteria`, `Pasto3D`, `Marcador3D`,
  `Fila3D`, `Letrero3D`, `Fuego`.

**Para pasar de 1.x a 2.0:** `npm install morfeo@latest` y `npx morfeo skills` (trae la guía nueva para tu IA). Los
guiones de 1.x funcionan igual. Dos cambios que se notan: los videos salen a 60 cuadros (el render tarda ~70 % más) y
la capa `video` usa ese mismo reloj. Si tenías un ambiente con un nombre que ahora usa un elemento de tu biblioteca,
manda el de la biblioteca.

## 1.7.3 {#v1-7-3}

<p class="fecha-version">19 de noviembre de 2026</p>

- Sala de juntas: la luz de la pantalla ya no quema la cara de quien está sentado enfrente.
- La revisión de voz ya no da avisos falsos cuando la transcripción parte una palabra en pedazos.

## 1.7.2 {#v1-7-2}

<p class="fecha-version">19 de noviembre de 2026</p>

- La capa `video` empieza con su escena (antes seguía el reloj del video completo y en escenas tardías mostraba el final del clip). Nuevas opciones para collages: `desde` (segundo del clip), `velocidad`, `recortar`, `sombra` y `borde`.
- La plantilla de proyecto nuevo lista los 16 estilos.

## 1.7.1 {#v1-7-1}

<p class="fecha-version">19 de noviembre de 2026</p>

- `npx morfeo estilos` describe los 16 estilos (faltaban caricatura, linea, corporativo, pizarra y datos) y el README de npm explica los estilos de empresa, las capas de negocio, los 35 lugares, la gente de fondo y los uniformes.

## 1.7.0 {#v1-7-0}

<p class="fecha-version">19 de noviembre de 2026</p>

- **[Negocios, deportes e historias de vida](/guia/temas-serios)**: estilo `linea` (blanco sobre negro) con `pictograma`, `icono-linea` (36 íconos que se dibujan solos) y `leyenda`.
- **Lugares nuevos**: canchas de futbol, básquet, voleibol, béisbol y tenis con gradas llenas; `auditorio`, `teatro`, `conferencia`, `sala-juntas` y `vlog`. `ambiente: 'auto'` los elige solos.
- **Historias de vida**: `etapa` en una escena hace crecer a la persona (de niño a adulto) y le cambia la ropa (escolar, futbolista, sudadera, graduado, traje…).
- Fondos 2D nuevos: estadio, cancha de básquet, teatro, auditorio, sala de juntas, ciudad de noche, campo, calle, oficina y mar.
- **Estilos de empresa**: `corporativo`, `pizarra` y `datos`, con capas `grafica` (barras, columnas, línea, área, dona), `kpi` y `proceso`.
- **Gente de fondo**: ningún lugar 3D se ve solo; `publico: 'vacio' | 'poco' | 'normal' | 'lleno'` (o lo detecta del guion).
- **Uniformes y equipo** en 3D y 2D: deportes con camiseta, short, medias y tachones; 20 oficios; `sostiene` pone balones, bate, raqueta, micrófono, laptop o trofeo en la mano.
- Caricatura 2D con 8 peinados; 5 fondos 2D más (aula, oficina abierta, conferencia, vlog, tienda) y `fondos: 'auto'`.
- Nueva página: [Galería](/guia/galeria) con todos los estilos, lugares, fondos, uniformes, tipos de video y formatos.

## 1.6.0 {#v1-6-0}

<p class="fecha-version">18 de noviembre de 2026</p>

- **Lugares para historias**: `campamento` (fogata con amigos que miran al fuego) y `recamara` (solo en tu cama: puerta, clóset, ventana). Plano `correr` en la calle y el barrio (la cámara rebota al paso).
- **Día y noche en todos los lugares**: `hora` ilumina de día un lugar de noche y oscurece uno de día; los relámpagos alumbran los interiores.
- `plano: 'quien'` también en la sala y el campamento, y con la gente del lugar donde pasa la escena. El teléfono baja en la elección aunque la historia cambie de lugar.
- El aviso de voz faltante dice qué escena no tiene `quien`. «Son las tres…» cuenta como gancho.

## 1.5.0 {#v1-5-0}

<p class="fecha-version">18 de noviembre de 2026</p>

- **[Historias en primera persona](/guia/primera-persona)**: la `combi` por dentro, gente sentada con nombre y cambios por escena, tu teléfono con pantallas (chat, llamada, galería, foto, ubicación y cámara de seguridad) y `acercar`.
- 22 personajes, 19 atuendos, caras expresivas y gestos (`shh`, `saludar`, `señalar`, `cubrirse`).
- Monstruos y animales en el set (`figuras`), luces de suspenso por escena, música `suspenso` y `terror` y `sonidos` por escena.
- Voces: ElevenLabs v3 con emoción por línea, búsqueda de voces por tono, edad y uso, y `morfeo costo` con `--tope`.

## 1.4.0 {#v1-4-0}

<p class="fecha-version">18 de noviembre de 2026</p>

- **Reparto**: una voz por personaje (final y de borrador), con nombre y color; la escena dice `quien` habla.
- **Series interactivas**: `morfeo serie iniciar / estado / voto / terminar`; la parte con elección espera el voto antes de la siguiente.
- `morfeo perfil` hace la foto de perfil de la cuenta con IA.

## 1.3.0 {#v1-3-0}

<p class="fecha-version">18 de noviembre de 2026</p>

- **[El objeto, dentro de la escena](/guia/ambientes#el-objeto-del-que-se-habla-dentro-de-la-escena)**: `objeto: 'consola'` lo pone en el set (en el escritorio, el mostrador o el pedestal) con la cámara encima, en vez de un 3D encimado. Con `ambiente: 'auto'` aparece solo cuando se nombra.
- **Ambientes `estudio` y `cueva`**: pedestal de exhibición para el objeto protagonista, y una cueva con antorchas y cristales. `auto` reconoce cueva, caverna, mina, calle y esquina.
- **[Calendario](/guia/publicar#calendario-de-temas)**: `npx morfeo calendario --dias 30`, un tema por día sin repetir lo hecho.
- **[Series](/guia/publicar#series-de-varias-partes)**: `npx morfeo serie "tema" --partes 4`, videos encadenados.
- **[Carrusel e hilo](/guia/publicar#un-video-varias-publicaciones)**: `npx morfeo carrusel <id>` saca las imágenes de los momentos clave y el hilo para X/Threads.

## 1.2.1 {#v1-2-1}

<p class="fecha-version">17 de noviembre de 2026</p>

- **[Plano técnico](/guia/ambientes#plano-tecnico-plano)**: ambiente `plano` con fondo azul y cuadrícula, un rascacielos de alambre que se arma piso por piso (`armado`), grúa torre, anotaciones naranjas de CAD y barra "Comando: _LINE_". En el kit: `Alambre`, `Cuadricula`, `BarraCAD` y `post: 'plano'`.
- **[Placa de fecha dorada](/guia/mundo#estilos-de-rotulo)**: `rotuloEstilo: 'placa'` (con `rotuloPie`) y `fecha` con `estilo: 'placa'`, para fechas de documental: "1898", "13 DE AGOSTO / DE 1971".

## 1.2.0 {#v1-2-0}

<p class="fecha-version">17 de noviembre de 2026</p>

- **[Ambientes de día](/guia/ambientes)**: `laboratorio`, `salon`, `parque` y `barrio`, con su luz de sol y su sonido de fondo (pájaros, fuente, burbujeo, coches).
- **[Cambiar de lugar en un video](/guia/ambientes#cambiar-de-lugar-dentro-de-un-video)**: `ambiente` en una escena lleva la historia a otro set, que abre con su plano general.
- **[Paisajes generados](/guia/ambientes)**: `isla`, `montana`, `playa`, `desierto`, `bosque`, `nevado`, `oceano` y `ciudad`, con agua que ondea y cámara de dron.
- **[`ambiente: 'auto'`](/guia/ambientes#que-el-lugar-siga-a-la-historia-ambiente-auto)**: cada escena va al lugar del que habla.
- **[Clima, estaciones y desastres](/guia/ambientes#clima-estaciones-y-desastres)**: lluvia, nieve, tormenta, niebla, viento; primavera, otoño, invierno; inundación, incendio, sismo, tornado, volcán, meteorito y calor, con su sonido.
- **[Filas y letreros](/guia/ambientes#filas-y-letreros)**: una fila de personas distintas y el nombre de la tienda o marca.
- **[Juegos, documentos y banderas](/guia/capas#juegos-documentos-y-banderas)**: la pantalla del juego en movimiento (tetris, comecocos, invasores, pong, snake…), hojas con texto, firma y sello, y banderas de 27 países que ondean.
- **[Figuras de videojuegos](/guia/recursos)**: comecocos, fantasmas, tetrominós, invasores, hongo, bloque, tubo… y `buscar: 'bandera de japón'`.
- **[Varias copias](/guia/capas#varias-copias)**: `cantidad: 4` repite un objeto acomodado (fila, cuadrícula, pila, círculo o regados).
- **Persona con nombre**: `persona: {nombre: 'Satoru Iwata', sub: 'presidente de Nintendo'}`.
- **[Varios personajes](/guia/ambientes#persona)**: 10 personas con distinta piel, peinado, ropa, lentes o barba; cada video toma una distinta, o eliges con `persona: 'ana'`. `Persona3D` suma `peinado`, `lentes`, `barba` y `bata`.

## 1.1.0 {#v1-1-0}

<p class="fecha-version">17 de noviembre de 2026</p>

- **[Voz de borrador](/guia/estudio#aprobar-sin-gastar-tu-voz-de-pago)**: `previa` y `animatica` usan una voz gratis aunque el video lleve ElevenLabs u OpenAI, así no gastas créditos mientras apruebas. `--voz-final` y `render --borrador`.
- `npx morfeo voces --elevenlabs`: las voces más usadas en español con su ID, por acento y género, con muestras opcionales.
- `npx morfeo estilo --desde https://tusitio.com`: colores y letra de tu web en `estilo.json`.
- `revisar` también avisa de franjas vacías en los bordes y de destellos blancos en los cortes.

## 1.0.0 {#v1-0-0}

<p class="fecha-version">17 de noviembre de 2026</p>

La primera versión estable: todo lo de las 0.x junto, probado de punta a punta (un video por estilo, un lote
completo y un proyecto nuevo instalado desde el paquete).

- **Música sin estática.** Los platillos y aplausos de la música generada eran ruido blanco hasta 22 kHz y la lluvia de
  fondo de los ambientes sonaba casi tan fuerte como la música. Ahora van filtrados y la lluvia va mucho más baja: el
  siseo bajó de 2.7 % a 0.03 % de la potencia en `chillpop`.
- **Estilo `caricatura`**: personajes 2D de cabeza grande (capa `caricatura`, con expresiones, poses y boca que habla)
  y subtítulos en mayúsculas.
- **Primera persona**: `ambiente: {nombre, pov: {sostiene: 'movil', manos: 'ambas'}}` pone tus manos en cámara.
- **Capa `fila`**: personas de la mano que van entrando, para retos colectivos.
- **[Tu esencia: gustos y configuración](/guia/esencia)**: cómo hacer que tus videos suenen y se vean como tú, y un
  `gustos.md` más completo en los proyectos nuevos.
- **Arreglo:** los proyectos guardados tras un enlace simbólico (como las carpetas temporales de macOS) no encontraban
  los archivos de Morfeo al renderizar con componentes propios.
- La portada muestra las descargas de npm y las estrellas de GitHub en vivo.

## 0.9.0 {#v0-9-0}

<p class="fecha-version">17 de noviembre de 2026</p>

- [Efectos de sonido grabados](/guia/capas#sonido): 44 de Kenney (CC0), que se bajan solos. Suenan en sellos, contadores, monedas, objetos de videojuegos, cada `enfasis` y el cierre; se pide uno con `sonido: 'moneda'`, `'error'`, `'victoria'`…
- Cierre «¿ya lo sabías?»: `{type: 'cta', pide: 'sabias', si: 'PINZA', no: 'CABLE'}`.
- Capas `marcador` (el chiste que va sumando) y `hora` (reloj con lugar para series), y `habla` en la escena para poner el nombre de quien habla sobre el subtítulo.
- Pieza `cuerpo`: cuerpo humano en rayos X que resalta un órgano y puede correr. Ya son 158.
- Fórmulas `dia` ("Un día en la vida de…") y `reto` (meta colectiva con los seguidores).
- El `.txt` de cada video trae un texto listo para TikTok, YouTube Shorts e Instagram Reels.

## 0.8.0 {#v0-8-0}

<p class="fecha-version">15 de noviembre de 2026</p>

- [Salidas](/guia/animacion#entrada-y-salida) con los mismos tipos que las entradas (`rebote`, `caer`, `girar`, `enfocar`, `bajar`, deslizar hacia arriba o abajo). Ahora salen acelerando, como algo que se va, y aceptan `duracionSalida` y `curvaSalida`.
- `enfasis`: golpes puntuales en una palabra sin mover la capa de su sitio (`pop`, `sacudir`, `saltar`, `girar`).
- `anticipar`: antes de `mover` o `escalar`, la capa toma impulso en sentido contrario.
- `mover` y `escalar` aceptan `curva: 'resorte'` (sobrepasa y asienta) y `'seca'`.
- [`escalonar`](/guia/animacion#escalonado) en la escena (o en el estilo): las capas que entran a la vez lo hacen una tras otra.

## 0.7.2 {#v0-7-2}

<p class="fecha-version">15 de noviembre de 2026</p>

- Buscar "control" ya da un control de videojuegos y no una canasta de arcade. La búsqueda de modelos dejó de tomar palabras que solo empiezan igual ("gamepad" no es "game"); también se corrigieron mariposa, béisbol, cartera, maleta y otros.
- 12 [piezas en código](/guia/recursos#piezas-de-ingenieria) más: control, consola, cartucho, audífonos, cronómetro, termómetro, pincel, cartera, caja fuerte, pastilla, fuegos artificiales y etiqueta. Ya son 157.

## 0.7.1 {#v0-7-1}

<p class="fecha-version">14 de noviembre de 2026</p>

- Los videos con [ambiente](/guia/ambientes) y postproceso `'cine'` ya renderizan en Windows: el desenfoque de fondo agotaba la tarjeta de video a los ~30 segundos.
- `tamano` muy grande en una capa `modelo` o `recurso` ahora es un error con explicación: es la escala del objeto (1 = normal); el tamaño en pantalla se pone con `ancho`.

## 0.7.0 {#v0-7-0}

<p class="fecha-version">14 de noviembre de 2026</p>

- [Skills para tu IA](/guia/skills) dentro del paquete: `morfeo-guion` (ganchos, historia por retención, cierre), `morfeo-animacion` (tiempos, curvas, escalonado, cámara), `morfeo-3d` (luz, materiales, encuadre) y `morfeo-video` (la ruta completa).
- Comando `npx morfeo skills` para instalarlas o ponerlas al día; `npx morfeo nuevo` ya las trae.
- `AGENTS.md` de la plantilla dice qué guía abrir en cada paso, para Claude Code, Codex u otra IA.
- `revisar` mira los ganchos de reserva: sugiere dejar tres y avisa si repiten el arranque del principal. También reconoce ganchos de hallazgo y de experimento ("Dentro de tu…", "Probé…").
- `guion` con IA escribe los ganchos de reserva de arquetipos distintos.

## 0.6.7 {#v0-6-7}

<p class="fecha-version">14 de noviembre de 2026</p>

- Nueve [piezas en código](/guia/recursos#piezas-de-ingenieria) más, las que seguían sin modelo: lago, burbuja, código, músculo, doctor, bicicleta estática, confeti, registro sanitario y cable submarino. Ya son 145.

## 0.6.6 {#v0-6-6}

<p class="fecha-version">14 de noviembre de 2026</p>

- 51 [piezas en código](/guia/recursos#piezas-de-ingenieria) más, para lo que ninguna biblioteca traía: música (guitarra, piano, tambor, trompeta), animales (pulpo, medusa, tortuga, pájaro, búho), moto, deporte, oficina y escuela (tijeras, mapa, calculadora, diploma, birrete), industria (planta de tratamiento, refinería, pozo petrolero, subestación) y espacio (galaxia, cometa). Con las anteriores ya son 136.
- El cerebro y la presa se rehicieron: se reconocen mejor.

## 0.6.5 {#v0-6-5}

<p class="fecha-version">14 de noviembre de 2026</p>

- 35 [piezas de ingeniería](/guia/recursos#piezas-de-ingenieria) hechas en código, para explicar cómo funciona una casa, una ciudad o una consola: válvula, llave de agua, tinaco, boiler, interruptor, enchufe, tablero, transformador, chip, placa madre, tarjeta gráfica, engranes, motor… `recurso` las encuentra por su nombre en español.
- Otras 50 piezas en código para ciencia y cuerpo (átomo, ADN, célula, virus, cerebro, pulmones), consola (disco, USB, cable HDMI, visor VR), casa y ciudad (tanque de gas, cámara de seguridad, antena celular, presa, ascensor) y transporte (autobús, helicóptero, submarino, bicicleta).
- Kenney pasa de 12 a 49 kits (unos 3.100 modelos más): fábrica con bandas y brazos robot, ciudad industrial y comercial, edificios modulares, trenes, estación espacial.
- Dos bibliotecas nuevas para [`recurso`](/guia/recursos) en estilo `3d`, las dos CC0: Quaternius (unos 1.500 modelos: animales, dinosaurios, peces, naves, robots, objetos de rol, interiores) y KayKit (unos 900: personajes, calabozo, ciudad, muebles, restaurante, base espacial).
- Buscar por tema trae el paquete completo: `dinosaurio` devuelve los seis del paquete aunque el archivo se llame "Trex".
- Los modelos con esqueleto (animales, personajes) ya se centran y escalan como los demás; antes podían salir enormes y recortados.
- El diccionario suma animales, fantasía, espacio y barcos: `rana`, `venado`, `caballero`, `esqueleto`, `torreta`, `velero`, `panel solar`…

## 0.6.4 {#v0-6-4}

<p class="fecha-version">14 de noviembre de 2026</p>

- `render` borra al terminar el empaquetado temporal que deja Remotion (unos 350 MB por render, que antes se quedaban en la carpeta temporal del sistema) y, al empezar, los que tengan más de un día.
- Conserva solo los dos cachés de empaquetado más recientes en `node_modules/.cache`; antes se acumulaba uno de unos 300 MB por cada actualización de Morfeo.

## 0.6.3 {#v0-6-3}

<p class="fecha-version">14 de noviembre de 2026</p>

- Dos [ambientes](/guia/ambientes) nuevos: `tienda` (tienda de videojuegos con pared de juegos, mostrador, tele de demostración y neón) y `calle` (calle de noche con lluvia, un local con vitrina, farola y un coche), cada uno con su sonido de fondo.
- `render --revisar`: al terminar cada video saca su hoja y lo revisa, en un solo paso.
- `render --cambiados`: rehace solo los videos cuyo guion o componentes cambiaron desde su último render.
- Los videos con postproceso (ambientes, `post: 'cine'`) se renderizan alrededor de 14 % más rápido, sin cambio visible.
- Con ambiente, los titulares de las plantillas llevan contorno oscuro: se leen sobre cualquier fondo del set.
- El cierre "Escribe PALABRA" de dos renglones ya no se encima con el texto de abajo.
- `MORFEO_TIEMPOS=1` muestra cuánto tardó cada fase del render (audio, empaquetado, video, miniatura).

## 0.6.2 {#v0-6-2}

<p class="fecha-version">14 de noviembre de 2026</p>

- Los estilos de texto oscuro (como `explicativo`) se pueden usar con un [ambiente](/guia/ambientes): el texto pasa solo a claro. Tus ajustes de `tema` siguen mandando.
- Con ambiente, una sombra suave arriba (subtítulos y titular) y el cierre oscurecido: el texto blanco se lee aunque el set sea claro, como la oficina.
- El `titular` de dos renglones ya no tapa su etiqueta: mide el texto con la fuente real y la sube lo necesario.
- En el arcade, las escenas con un ícono al centro usan planos sin la persona detrás.
- `sello` acepta `fondo` para ponerle una caja detrás sobre fondos claros.
- `revisar` ya no marca como "tapado" una escena de día con cielo pastel.

## 0.6.1 {#v0-6-1}

<p class="fecha-version">13 de noviembre de 2026</p>

- Dos [ambientes](/guia/ambientes) nuevos: `taller` (mesa de reparación con un control abierto, cautín, lupa y herramientas) y `oficina` (escritorios con monitor, ventanal al atardecer y pizarrón), cada uno con su sonido de fondo.
- Entre escenas la cámara del ambiente corta en seco: el viaje de un plano a otro podía cruzar paredes y muebles.
- Cada corte de cámara suena con un whoosh suave.
- Planos mejor encuadrados: la tele del cuarto con el jugador de espaldas, la cara a más distancia y nada de respaldos tapando la toma.

## 0.6.0 {#v0-6-0}

<p class="fecha-version">13 de noviembre de 2026</p>

**Fondo vivo** (ver [Ambientes 3D](/guia/ambientes))
- `ambiente: 'cuarto-gamer' | 'sala' | 'arcade'`: sets 3D completos como fondo de cualquier video, con vida propia (tele que alumbra, LED, lluvia, polvo, un gato) y sonido de fondo.
- Persona en el set que reacciona a lo que se dice (pregunta, sorpresa, festejo).
- Postproceso 3D (`post: 'cine' | 'miniatura' | 'suave'`): fondo desenfocado, brillo y viñeta.

**Cámara con ritmo**
- Un ángulo distinto en cada escena y corte en seco en la palabra clave de las escenas largas (`plano`, `cortes`).
- Golpe de cámara cuando cae un rótulo `sello` o `pixel` (`golpe`).
- Lente despejado: la cámara avanza si algo le tapa el lente. `tomaA()` calcula una toma donde el objeto cabe completo.
- Etiquetas 3D con `en: 'palabra'`: salen junto con su objeto.

**Revisar sin rehacer todo**
- `npx morfeo animatica <id>`: todo el video a 1/3 de tamaño y su hoja. `render --escenas 5-7`: solo esas escenas.
- `revisar` avisa el riesgo de "diapositiva" y, en el MP4, cuadros negros, tapados, lisos o quietos.
- Plantilla con `gustos.md`: tus reglas de estilo, que la IA sigue en cada video.
- Piezas nuevas del kit: `Tele3D`, `Gato3D`, `Chip`, `Ventilador`, `Escritorio`, `Puerta`, `Audifonos`, `Nube3D`.

**Arreglos**
- Un objeto 3D que no existe ahora busca su versión 2D antes que una realista (no más estatuas fotorrealistas en un video plano).
- La sugerencia de rayos X en "demuéstralo" solo aparece si el guion habla de lo de adentro.

## 0.5.1 {#v0-5-1}

<p class="fecha-version">13 de noviembre de 2026</p>

**Arreglos**
- Videos 3D sin textos fantasma: con la tarjeta de video, los videos que usan 3D renderizan como máximo 3 cuadros a la vez (con más, algunos cuadros salían con rótulos o subtítulos de cuadros anteriores). Casi igual de rápido; `render.concurrencia` o `MORFEO_CONCURRENCIA` lo siguen cambiando.
- `morfeo revisar` ya reconoce "tú" y otras formas en segunda persona con acento.
- Los consejos de duración de formato largo nombran la fórmula y su rango (por ejemplo, biografía 90–180 s).
- La página del paquete en npm apunta a la documentación en morfeo.ureck.dev.

## 0.5.0 {#v0-5-0}

<p class="fecha-version">13 de noviembre de 2026</p>

**Del tema al reel terminado** (ver [la guía](/guia/estudio))
- Cada proyecto trae instrucciones para Claude Code y Codex: «Configúrame» y «Hazme un video sobre…».
- `npx morfeo estilo`: página para crear tu estilo (nombre, siglas, colores, letra, voz, ritmo y cierre) con vista previa.
- `npx morfeo guion "tema" --investigar`: cada dato con su fuente, buscado en la web.
- `npx morfeo previa <id>`: solo el gancho, para aprobarlo antes del render completo.
- `revisar` comprueba que la voz dijo el guion y que nada quede bajo los botones de las apps; `hoja --zona` las pinta.
- Portada con tu marca (`<título> (portada).jpg`) y texto del post con fuentes y 3 ganchos de reserva.
- Capa `linea` (línea de tiempo), `tierra` que vuela al lugar y 8 efectos de sonido nuevos.

## 0.4.0 {#v0-4-0}

<p class="fecha-version">12 de noviembre de 2026</p>

**Todas las fórmulas de historia, con su base lista** (ver [Historias, series y fórmulas](/guia/historias))
- 11 fórmulas medidas en videos de referencia: `construiste`, `recomendable`, `escalada`, `supervivencia`, `experimento`, `misterio`, `demuestralo`, `mito`, `roast`, `serie` y `biografia`. `npx morfeo formulas` las lista.
- `npx morfeo guion "tema" --formula serie`: la IA sigue el esqueleto de la fórmula (y ya usa sellos, pasos, pixel y rayos X). Sin `--formula`, elige la que mejor le quede.
- `formula: 'serie'` en el guion: `morfeo revisar` da consejos propios de cada fórmula.
- `npx morfeo nuevo-video mi-video --look serie` (o `mito`, `escalada`, `biografia`, `construiste`): bases que ya renderizan.

**Series interactivas y documental**
- Capas nuevas: `bloqueo` (pantalla de bloqueo con salto de año y notificaciones), `llamada`, `recuento` (lo que votaron), `capitulo` (fin de capítulo con A/B y horario), `vigilancia`, `cintillo`, `fecha`, `calendario`, `dividida` (pantalla A | B) y `tierra` (globo que gira y clava un pin).
- `lugares`: varios mundos en un video; cada escena elige el suyo con `lugar` y la cámara corta o usa la transición al cambiar.

**Kit para armar** (`morfeo/kit`)
- `Aparece` (piezas que caen con rebote o crecen en su palabra), `Multitud3D` (cientos de figuras en una sola pieza), `Mano3D` (mano en primera persona que aprieta un control), y `Rueda`, `Motor`, `Asiento`.

**Arreglos**
- Los rótulos `paso` y `pixel` ya no se enciman con los subtítulos de arriba, y el `sello` se aparta del subtítulo a media altura.

## 0.3.4 {#v0-3-4}

<p class="fecha-version">12 de noviembre de 2026</p>

**Sellos y modos de imagen** (ver [Rayos X, plano y holograma](/guia/mundo#rayos-x-plano-y-holograma))
- Rótulos nuevos: `sello` (sello de goma inclinado que cae de golpe, con su sonido), `paso` (titular arriba a la izquierda con insignia numerada, `rotuloPaso`) y `pixel` (letra de videojuego en caja de color). `rotuloColor` y `rotuloY` para todos.
- Modos de imagen por escena: `modo: 'rayosx' | 'plano' | 'holograma'`, con `modoEn` y `modoHasta` por palabra y un barrido de entrada. Funcionan en 2D, 3D y componentes propios.
- Subtítulos `palabra` y `pop`: `coloresClave` rota colores entre las palabras clave.
- Validación: estilos de rótulo y modos que no existen, `rotuloPaso` sin `paso` y `modoEn` sin `modo` se avisan antes de renderizar.

## 0.3.3 {#v0-3-3}

<p class="fecha-version">11 de noviembre de 2026 · incluye los cambios de 0.3.2, que no se publicó por separado</p>

**Videos listos para subir**
- Los videos terminados se llaman como su título: `salida/El cachalote, el gigante del océano.mp4` (con su `.jpg` y `.txt`). YouTube y TikTok toman el nombre del archivo como título al subirlo. `render.nombreArchivo: 'id'` vuelve al nombre por id.
- Los videos que ya tenías con el id, o con un título que cambiaste, se renombran solos sin volver a renderizar. Dos títulos iguales llevan " (2)".
- El nombre se limpia para que sirva en Windows, Mac y Linux (conserva acentos y emojis).

**Render limpio**
- Un render a la vez por computadora: si corres dos, el segundo espera su turno. Dos renders usando la tarjeta de video a la vez dejaban pedazos de texto de otros cuadros (rótulos o subtítulos fantasma).
- Los reflejos 3D se aplican desde el primer cuadro (antes el inicio de algunos tramos salía más oscuro).
- Tus componentes pueden importar `three` y `react` aunque tu proyecto no los tenga instalados.
- `morfeo revisar` reconoce más frases en segunda persona ("¿sabías…?", "crees", "pagarías").

## 0.3.1 {#v0-3-1}

<p class="fecha-version">11 de noviembre de 2026</p>

**Producción en serie**
- `npx morfeo nuevo-video <id> --look 2d|3d`: crea el guion y su mundo desde una base que ya renderiza y registra el componente en `morfeo.config.mjs`. `morfeo nuevo` ya trae `ejemplo-2d` y `ejemplo-3d`.
- Lote que no se detiene: si un video falla, los demás siguen; al final ves cuáles fallaron y `render --solo-fallidos` reintenta solo esos.
- Aviso antes de renderizar cuando un momento por palabra (`en`, `rotuloEn`, `hasta`…) no está en lo que dice la voz o en el `show`.
- Validación más clara: componentes no registrados, `toma` sin `mundo`, `medida`, `trazo`, `cta pide`, `calidad`, `tags`.
- Calidad por video: `calidad: 'alta' | 'media' | 'ligera'` (o `render.calidad`); los videos con `mundo` usan `media` por defecto y pesan menos.
- `salida/<id>.txt` con título, `descripcion`, `tags` y créditos listos para publicar.
- Sonidos automáticos según cómo entra cada capa (`sonido: false` lo apaga); efecto nuevo `golpe`.
- Más rápido: si la voz ya está en caché, el audio se prepara en una sola pasada (unas 40 % menos de espera al volver a renderizar).
- El texto de una capa que no cabe se achica solo (palabra más larga o más de `maxLineas` renglones); `ajustar: false` lo apaga.

**Kit para cualquier tema, en 2D o 3D** (ver [Mundo, anotaciones y estructura](/guia/mundo#kit-para-escenas-a-medida))
- Personajes 2D: `Persona2D` con 8 expresiones (feliz, triste, enojado, sorpresa, miedo, dormido, pensativo, neutral), 7 poses, boca que se mueve mientras habla y cambios por palabra; `Multitud` y `Globo` de diálogo (con `en` y `hasta`).
- Escenarios 2D listos: `CiudadNoche`, `Cuarto`, `Campo`, `Calle`, `Oficina` y `Mar` (superficie o fondo marino).
- 3D: `Persona3D` con cara y las mismas expresiones y poses, `Ciudad` (de día o de noche), `Camino` y `Cuarto3D`.
- Gráficas que se dibujan solas: `GraficaBarras`, `GraficaLinea`, `Comparacion` y `Lupa`.
- Los nombres `Persona` y `Coche` siguen siendo los del diorama (0.3.0).

**Arreglos**
- Windows: Whisper ya funciona (Remotion dejaba sus binarios en otra carpeta y el render se caía); el progreso de su descarga va en una sola línea.
- Una instalación desde npm ya no pide `npx morfeo instalar` otra vez por diferencias de saltos de línea (CRLF/LF).
- Los efectos de sonido caen en su momento con `en: 'palabra+0.3'`, `'voz'` o `'fin'`, y con palabras con acento.
- `hoja` acepta rutas relativas.

## 0.3.0 {#v0-3-0}

<p class="fecha-version">11 de noviembre de 2026</p>

**Maqueta 3D: explicadores en un diorama low-poly**
- Estilo nuevo **`maqueta`**: una palabra a la vez al centro (Primera Letra, sombra suave), rótulos blancos con contorno o en pastilla oscura inclinada (`rotuloEstilo: 'pastilla'`), cortes rápidos. Ver [Maqueta 3D](/guia/maqueta).
- Kit diorama (`morfeo/kit`): `Maqueta` (isla flotante con estratos, pasto y flores), `Modelo` (cualquier `.glb` o recurso de la biblioteca, con sus animaciones), `Persona`, `Coche`, `Trafico` (coches que hacen fila en una pluma o un rojo), `Pluma`, `Corte` (rayos X), `Gotas`, `Confeti3D` y `Linterna`.
- `Lienzo3D` con `hora` (día → atardecer → noche) y `etiquetas`: pastillas con flecha pegadas a puntos 3D que siguen al objeto cuando la cámara se mueve. `proyectar()` dice dónde cae un punto 3D en la pantalla.
- Tarjetas de datos nuevas: `reloj`, `cronometro`, `termometro`, `recipientes`, `ficha` (credencial), `checklist` y `mapa`.
- `morfeo revisar` entiende el formato largo: en `maqueta` (o `formato: 'largo'`) 90–130 s está bien y pide un corte de cámara cada 2–3 s.
- Rótulos: `tema.rotulo` (`estilo`, `inclinar`, `y`, `tam`) y, por escena, `rotuloEstilo` y `rotuloInclinar`. Subtítulos con `mayusculas: 'inicial'`, y `contorno: 0` usa sombra suave.

## 0.2.1 {#v0-2-1}

<p class="fecha-version">11 de noviembre de 2026</p>

**Whisper se instala a la primera**
- `npx morfeo instalar --whisper` revisa antes que estén `git`, `make` y `cmake`. En Mac con Homebrew, si falta `cmake`, pregunta y lo instala.
- Si la compilación falla, ya no deja la carpeta a medias: el siguiente intento empieza limpio (antes había que borrar `~/.morfeo/whisper` a mano).

## 0.2.0 {#v0-2-0}

<p class="fecha-version">10 de noviembre de 2026</p>

**Videos que se ven producidos**
- **Mundo por video**: `mundo: [...]` y `toma` en cada escena; la cámara viaja entre planos en vez de cambiar de fondo. Ver [Mundo, anotaciones y estructura](/guia/mundo).
- **Kit** (`morfeo/kit`) para armar escenas a medida: 2D ilustrado con paralaje y 3D (`Lienzo3D`, terreno, tubos con agua, casas, mesa, pilas).
- **Anotaciones**: `dato`, `medida`, `trazo`, `contorno`, `fuente`, `seccion`, `insignia`, `sello`, `nombre`, `accion`, `cursor` y `terminal`; `sigue` pega una capa a otra.
- **Texto en dos niveles**: subtítulo `seleccion` (chico, arriba) con `claves`, y `rotulo` grande por escena. `serie` pone una pastilla fija arriba.
- **Cierre que pide algo**: `{type: 'cta', pide: 'comenta', palabra: '…'}` o `pide: 'comparte'`.
- Transiciones `barrido`, `empuje`, `mascara` y `destello`; curvas `resorte` y `seca`; acabado `post` (tinte, luz, bordes).

**Estructura y revisión**
- `npx morfeo revisar`: consejos de gancho, ritmo, preguntas y cierre medidos en videos virales (también al renderizar; `render.consejos: false` los apaga).
- `npx morfeo hoja <id>`: hoja de contacto PNG del video.
- El guion con IA apunta a ~45 s, agrega rótulos, claves y un cierre que pide algo.

**Más rápido en Windows**
- La tarjeta de video (`angle`) es el modo por defecto también en Windows (~4× más rápido) y se renderizan más cuadros en paralelo. `MORFEO_CONCURRENCIA=n` la fuerza.

**Cambia el aspecto**
- Los subtítulos por defecto de documental, ilustrado, historia y mesa ahora son chicos y arriba (`seleccion`). Para el aspecto anterior: `tema: {subtitulos: {tipo: 'karaoke', y: 330, tam: 54}}`.
- El estilo `3d` usa subtítulos `pop` de hasta 3 palabras (antes, una palabra a la vez).

## 0.1.3 {#v0-1-3}

<p class="fecha-version">10 de noviembre de 2026</p>

**Recursos más difíciles de romper**
- Si un recurso no está en la variante 2D pedida, prueba las otras variantes 2D antes de usar un modelo 3D.
- Nueva variante 2D `plano`: ilustración plana con muchísimos animales y objetos.
- Un recurso que no está en ninguna biblioteca ya no detiene el render: se avisa y se omite la capa.
- Diccionario: televisión, tele, tv, monitor, pantalla, cd, disco, dvd, tablet, consola portátil, cartucho, joystick, arcade, vida, nivel, bloque, hongo y más.
- Modelos externos planos (un control acostado) se levantan hacia la cámara, y el encuadre ignora cables y partes sueltas largas.

**Arreglos**
- Subtítulo `pop`: las palabras ya no se pegan cuando la palabra activa crece.

## 0.1.2 {#v0-1-2}

<p class="fecha-version">10 de noviembre de 2026</p>

**Objetos 2D y 3D sin dibujar nada**
- Biblioteca de recursos con diccionario temático en español (19 temas): `{tipo: 'recurso', buscar: 'tubería', estilo: '3d'}`.
- 3D low-poly de Kenney (~1.400 modelos), 3D realista de Poly Haven (~500 con texturas), 2D de Iconify (200 mil+, en 17 estilos visuales) y Poly Pizza opcional.
- Caché compartida en `~/.morfeo/biblioteca` y créditos automáticos en `salida/creditos.md`.
- `npx morfeo recursos temas` y `npx morfeo recursos buscar "pizza" --3d`.
- 20 objetos 3D hechos en código (trofeo, cohete, corazón…) y piezas de construcción: tubería con agua que fluye, muro de ladrillos, viga, columna, escalera, losa, tanque y corte de suelo.
- El guion con IA elige objetos del diccionario según la temática; los emojis quedan como último recurso.

**Escenarios ilustrados**
- Bosque, cuarto, departamento, túnel y pasillo, animados, como fondo (`{tipo: 'escenario'}`) o como capa.
- `serie`, `ilustrado` e `historia` los usan por defecto.

**Arreglos**
- Una escena con solo `say` (sin capas) ya es válida.
- Personaje, pose, escenario u objeto 3D inexistentes se avisan antes de renderizar.
- Chat más legible y metales 3D menos oscuros.

## 0.1.1 {#v0-1-1}

<p class="fecha-version">10 de noviembre de 2026</p>

**Render más rápido y estable**
- En Mac con Apple Silicon usa la GPU por defecto (unas 4 veces más rápido); si falla, reintenta con CPU.
- Concurrencia segura y reintento automático si el navegador truena.
- Progreso visible también sin terminal interactiva.
- Miniatura cuando la primera escena ya está completa y sin subtítulos (`miniaturaEn`).

**Errores antes de renderizar**
- Voces que no existen, con sugerencias ("¿quisiste decir em_alex?").
- Archivos de `assets/` que no existen.

**Arreglos visuales**
- `escribir` ya no muestra los `**` del resaltado.
- Estilo `3d` legible sobre cielo claro.
- Los botones de `eleccion` ya no se enciman con los subtítulos de `serie`.
- Teléfono sin imagen con pantalla de app; textura de papel fija (el estilo `explicativo` pesaba 10 veces más).
- Cambiar solo parte de un tema (por ejemplo `tema: {subtitulos: {tipo: 'bloque'}}`) ya no borra el resto.

**Nuevo:** capa `ventana`, una escotilla circular con borde metálico.

## 0.1.0 {#v0-1-0}

<p class="fecha-version">9 de noviembre de 2026</p>

Primera versión: 10 estilos, motor de capas, voces Kokoro/ElevenLabs/OpenAI, música, subtítulos, guiones con IA,
personajes, HUD, 3D y componentes propios.

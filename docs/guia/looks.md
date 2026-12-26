---
description: 'El mismo video 3D en otro estilo visual: cómic, pixel art, PS2, neón, holograma, tinta china, papel recortado, boceto a lápiz, plastilina y juguete. Una línea en el guion o una variante por look desde la terminal.'
---

# Looks y calidad de render

<Pide guia="looks" />

Todo lo 3D de un video (ambientes, lugares propios, escenas 3D y tus componentes con `Lienzo3D`) puede salir en otro
estilo visual, sin tocar el guion ni los sets:

```js
export default {
	look: 'comic',
	ambiente: 'auto',
	scenes: [/* … */],
};
```

O saca el mismo video en varios looks de una vez, sin pisar el original:

```bash
npx morfeo render mi-video --looks comic,pixel,neon        # "<título> (look comic).mp4", …
npx morfeo animatica mi-video --looks plastilina,juguete   # rápido, para elegir
```

<figure><img src="/img/looks.jpg" alt="El mismo video en los 9 looks" loading="lazy" style="width:100%;border-radius:12px"><figcaption>El mismo video en los 9 looks clásicos (de izquierda a derecha): comic, pixel, ps2, neon, tinta, papel, boceto, plastilina y juguete</figcaption></figure>

<figure><img src="/img/v54-holograma.jpg" alt="Look 3D holograma: control en vitrina, cuarto gamer y laboratorio" loading="lazy" style="width:100%;border-radius:12px"><figcaption><code>look: 'holograma'</code>: proyección azul en rejilla 3D con aristas cian emisivas</figcaption></figure>

| `look` | Cómo se ve |
|---|---|
| `comic` | Tintas planas, más color, línea negra y trama de puntos en las sombras |
| `pixel` | Pixel art: resolución baja y paleta corta |
| `ps2` | Consola vieja: pixel fino, sombreado plano y tramado |
| `neon` | Todo oscuro y solo las aristas encendidas con el color de cada pieza |
| `holograma` | Proyección holográfica en rejilla azul 3D con aristas cian emisivas (ideal para explicaciones técnicas y ciencia) |
| `tinta` | Tinta china: tres aguadas sobre papel y trazo negro |
| `papel` | Papel recortado: colores planos con fibra y contorno café |
| `boceto` | Lápiz: papel blanco, contorno de grafito y achurado en las sombras |
| `plastilina` | Mate, colores suaves, contacto oscuro y foco corto |
| `juguete` | Plástico brillante y efecto maqueta (desenfoque arriba y abajo) |

- Las tramas, el papel y el tramado están fijos en pantalla: no cambian en cada cuadro, así que el MP4 no pesa más.
- Los textos, subtítulos y capas 2D no cambian: el look es solo del mundo 3D.
- **Por escena**: `{say: '…', look: 'pixel'}` cambia el look solo en esa escena (un arranque retro, un recuerdo).
  Los de baja resolución (`pixel`, `ps2`) se ven mejor así, en momentos puntuales, que en todo el video.
- `Lienzo3D look="pixel"` lo fija en un componente propio.

## Rápido o detallado

<figure><img src="/img/niveles-3.jpg" alt="El mismo cuadro en los cuatro niveles" loading="lazy" style="width:60%;border-radius:12px"><figcaption>El mismo video en los cuatro niveles, con lo que tardó cada uno (un video de 9 s en una Mac M4)</figcaption></figure>

El mismo guion se puede renderizar más rápido o con más detalle:

| Nivel | Qué hace | Tiempo (medido, 9 s de video) |
|---|---|---|
| `rapido` | 720×1280, sin sombras ni postproceso. Sale como "<título> (rápido).mp4" | 20 s |
| `normal` | Sombras suaves, desenfoque de fondo, contraste y color de celular, viñeta | 34 s |
| `detallado` | Sombras de contacto (oclusión ambiental), sombras más definidas, bordes más suaves y desenfoque de fondo más fino | 89 s |
| `cine` | Lo de detallado + desenfoque de movimiento real (4 pasadas desfasadas un cuarto de cuadro, mezcladas) | 7 min 39 s |
| `ultra` | Trazado de rayos (como Blender Cycles): luz, sombras suaves, reflejos y rebotes de luz salen de seguir rayos. 16 muestras por cuadro y eliminador de ruido | ~2–6 s por cuadro |
| `rebote` | La luz rebota entre superficies (una pared de color tiñe el piso) y sombra de contacto, calculadas en pantalla con WebGPU. Bordes limpios. Casi tan rápido como `normal` | ~0,1 s por cuadro |

```bash
npx morfeo render mi-video --nivel detallado
npx morfeo render mi-video --niveles        # los cuatro + un video comparativo en columnas
```

En el video: `nivel: 'detallado'`. Para todos: `render: {nivel: 'detallado'}` en el config. Lo que cambia es el mundo
3D; los textos y capas 2D salen igual (en `rapido`, a menor tamaño).

### Acabado pulido {#acabado-pulido-4-4}

Todos los videos salen con un acabado más cuidado, sin que pidas nada:

- Un cambio de plano cada 2 o 3 segundos y un acercamiento rápido en las palabras clave y en las cifras.
- En 3D, la cámara se mueve un poco, como en mano.
- Subtítulos más grandes, de hasta 4 palabras, que no cortan la frase en "el", "de" o "con".
- Color sin tonos sepia y sin el desenfoque de bordes (tilt-shift).
- Un whoosh en cada corte, y el volumen parejo a −14 LUFS, el que usan TikTok y YouTube.
- Menos bandas en los degradados.

Para volver al look de antes, pon `pulido: false` en el video, o `render: {pulido: false}` en el config para todos.

### Ultra: trazado de rayos

`ultra` cambia el dibujo normal de WebGL por un trazador de rayos en la tarjeta gráfica
([three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer), MIT). Cada cuadro se acumula hasta tener
sus muestras antes de pasar al video: más muestras, menos grano y más tiempo.

```bash
npx morfeo render mi-video --nivel ultra --muestras 8     # para ver cómo queda (~2 s por cuadro en una M4)
npx morfeo render mi-video --nivel ultra                  # 16 muestras (~2–6 s por cuadro)
```

Trae **eliminador de ruido**: quita los puntos sueltos muy brillantes y suaviza el grano sin borrar las
orillas. Con él, 16 muestras se ven como 32 sin él, en la mitad del tiempo. Lo transparente (vidrio, rayos X) es lo
que más grano conserva: ahí sube las muestras. `limpiar: 5` en el video filtra más fuerte; `limpiar: false` lo apaga.

También `muestras` en el video o `render: {muestras: 64}` en el config. Conviene en videos cortos o en una escena
(`--escenas 3`): un minuto de video a 30 c/s son 1 800 cuadros. Lo que no entra en el trazado: niebla, partículas y
líneas sueltas; las etiquetas, textos y capas 2D salen igual que en los otros niveles.

### Rebote: luz que rebota, rápido

`rebote` dibuja el mundo 3D con el renderizador nuevo de three.js (WebGPU) y le suma luz rebotada en pantalla
(SSGI): las paredes y el piso se tiñen con el color de lo que tienen al lado y los rincones y el contacto con el piso
se oscurecen. No es tan exacto como `ultra` (solo sabe de lo que se ve en el cuadro), pero tarda una fracción de
segundo por cuadro, no varios segundos.

```bash
npx morfeo render mi-video --nivel rebote
```

Lo que no entra en `rebote`: los looks (`look`), el desenfoque de fondo y el trazado de rayos. El cielo es el mismo
cielo físico de los otros niveles. Probado en Mac (Metal); en Windows y Linux aún sin probar.

### Volver a renderizar es casi gratis

Cada escena terminada se guarda en `.morfeo/cache-escenas/`. Si cambias el texto, el rótulo, la toma o un clip de una escena,
el siguiente render solo vuelve a dibujar esa escena y sus vecinas, y las une al cuadro exacto con las demás. Sin
cambios, el video sale en segundos. Se apaga con `MORFEO_SIN_CACHE=1`.

## 2D con acabado

Los estilos 2D llevan luz suave y viñeta, y algunos papel o grano (`acabado: 'luz' | 'papel' | 'grano' | 'ninguno'`).
Las caricaturas tienen sombra y brillo como en animación.

## Rayos X, plano y holograma

Para "abrir" algo y mostrar lo de adentro, una escena cambia la imagen con un barrido justo en una palabra:

```js
{say: 'Si lo vieras por dentro, su corazón no para.', modo: 'rayosx', modoEn: 'dentro', modoHasta: 'para+0.4'}
{say: 'Así que dibujamos el plano de la cueva.', modo: 'plano', modoEn: 'plano'}
{say: 'Imagina la ciudad entera conectada.', modo: 'holograma'}
{say: 'Tus ojos mandan la imagen al cerebro.', modo: 'esquema', modoEn: 'imagen'}
```

- `rayosx`: cian brillante sobre negro. `plano`: azul de plano con líneas blancas y rejilla. `holograma`: azul
  translúcido con rejilla y escaneo. `esquema`: diagrama azul plano con partículas amarillas que fluyen, para
  explicar un proceso (cómo viaja la luz, la sangre o una señal) en medio de cualquier estilo.
- Cambia el mundo, el fondo y las capas; el rótulo y los subtítulos se quedan igual. Funciona en 2D, en 3D y con tus componentes.
- Si la escena siguiente tiene el mismo `modo`, sigue sin volver a barrer. `modoHasta` vuelve a la imagen normal.
- En los estilos claros (`3d`, `maqueta`, `explicativo`, `infografia`, `minimal`) la imagen se invierte para que el
  fondo quede oscuro; `modoInvertir: true | false` lo fuerza.
- Se luce más en tomas con objetos que en un primer plano liso.

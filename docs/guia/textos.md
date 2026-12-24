---
description: 'Textos en Morfeo: rótulos, subtítulos, 50 tipografías que se bajan solas, grado de color y cómo hacer que cada video se vea distinto.'
---

# Textos y color

<Pide guia="textos" />

## Texto en dos niveles

- **Subtítulo** chico arriba (tipo `seleccion` en documental, ilustrado, historia y mesa). `claves: ['palabra']` en la
  escena elige la palabra resaltada.
- **Rótulo**: 2–4 palabras grandes que resumen el momento: `rotulo: '¿CUÁNTO *SUBIÓ*?'`, `rotuloEn: 'palabra'`.
- **Serie**: `serie: 'MI SERIE · PARTE 5'` en el video pone una pastilla fija arriba.
- **Cabecera**: `cabecera: 'El control *más vendido* de la historia'` en el video deja el título-gancho fijo
  arriba todo el video, con la palabra entre asteriscos en caja de color (`{texto, color, tam, y}` para ajustarla;
  `cabecera: false` en una escena la quita ahí; no sale en el cierre).

### Estilos de rótulo

| `rotuloEstilo` | Cómo se ve | Opciones |
|---|---|---|
| `normal` / `contorno` | Grande al centro; con contorno, blanco con borde oscuro | `rotuloInclinar` |
| `pastilla` | Caja oscura inclinada: "¡CUIDADO!" | `rotuloInclinar` |
| `sello` | Sello de goma inclinado con tinta gastada que cae de golpe (y suena): "¡SIN LUZ!" | `rotuloColor` (rojo por defecto), `rotuloInclinar`, `rotuloY` |
| `paso` | Titular arriba a la izquierda con la clave en color e insignia numerada | `rotuloPaso: 3`, `rotuloColor` |
| `pixel` | Letra de videojuego en una caja de color; las letras salen una por una | `rotuloColor: 'verde'` (bien) o `'rojo'` (mal) |
| `placa` | Placa de fecha de documental: marco dorado, fondo oscuro y letras de oro con un brillo que las cruza al entrar. `' / '` parte renglones: `'13 DE AGOSTO / DE 1971'` | `rotuloPie` (texto chico abajo), `rotuloColor` (el dorado), `rotuloY` |

`rotuloColor` acepta `rojo`, `verde`, `azul`, `amarillo`, `naranja`, `gris`, `negro`, `morado` o cualquier color CSS.

```js
{say: 'Y el portón se fue rodando por la calle.', rotulo: '¡SE FUE RODANDO!', rotuloEstilo: 'sello', rotuloEn: 'rodando'}
{say: 'Primero, un sensor bajo el pavimento.', rotulo: 'UN *SENSOR* BAJO TIERRA', rotuloEstilo: 'paso', rotuloPaso: 1}
{say: 'Diez años después, duerme mejor.', rotulo: 'RESULTADO', rotuloEstilo: 'pixel', rotuloColor: 'verde'}
{say: 'Todo empezó en mil ochocientos noventa y ocho.', show: 'Todo empezó en 1898.', rotulo: '1898', rotuloEstilo: 'placa', rotuloPie: 'LA HABANA'}
```

Con subtítulo `palabra` o `pop`, `tema: {subtitulos: {coloresClave: ['#FF3B30', '#FF9F0A', '#FFD60A', '#34C759']}}`
pinta cada palabra clave del siguiente color de la lista.

## Tipografías

Unas 50 letras libres (OFL/Apache) del repositorio de Google Fonts. Escribe su nombre y Morfeo la baja la primera vez,
con todos sus pesos:

```js
// en el estilo del canal
estilos: {mio: {base: 'documental', fuentes: {titulo: 'Bebas Neue', texto: 'Nunito'}}}
// en un rótulo
{say: '…', rotulo: 'Años después', rotuloEstilo: 'cine', rotuloFuente: 'DM Serif Display'}
// en cualquier capa con texto
{tipo: 'kpi', valor: 38e9, fuente: 'Oswald'}
```

| Tipo | Letras |
|---|---|
| Condensadas | Bebas Neue, Oswald, League Gothic, Big Shoulders Display, Barlow Condensed, Fjalla One, Teko, Staatliches |
| Redondeadas | Nunito, Fredoka, Baloo 2, Quicksand, Varela Round |
| Serif | Playfair Display, DM Serif Display, Abril Fatface, Lora, Alfa Slab One |
| Sans | Poppins, Rubik, Space Grotesk, Sora, Unbounded, Syne, Kanit |
| Display | Archivo Black, Luckiest Guy, Bangers, Lilita One, Russo One, Titan One, Black Ops One, Rubik Mono One, Passion One, Bungee, Righteous, Shrikhand, Monoton, Orbitron, Audiowide, Press Start 2P, Chakra Petch |
| Manuscritas | Pacifico, Caveat, Permanent Marker, Patrick Hand, Dancing Script, Lobster, Gloria Hallelujah |
| Máquina | Space Mono, Courier Prime |

Una letra tuya: `fuentes: {'MiLetra': './fuentes/MiLetra.ttf'}` en el config.

## Más rótulos {#rotulos-nuevos}

<figure><img src="/img/rotulos-3.jpg" alt="15 estilos de rótulo" loading="lazy" style="width:100%;border-radius:12px"><figcaption>15 de los rótulos, cada uno con otra tipografía</figcaption></figure>

`rotuloEstilo`: `tarjeta` (cifra grande con subtítulo), `etiqueta` (pastilla de color), `cinta` (de precaución),
`neon`, `sticker`, `marcador` (resaltador), `periodico` (primera plana), `cine` (franjas negras), `maquina` (letra por
letra), `glitch`, `comic`, `precio`, `recuadro`, `degradado` y `subrayado`. Todos aceptan `rotuloColor`,
`rotuloColor2`, `rotuloY`, `rotuloTam` y `rotuloFuente`; `tarjeta`, `etiqueta`, `periodico` y `cine` llevan segunda
línea con `rotuloPie`.

También: `kicker` (etiqueta chica «• ASÍ» con `rotuloPie` y título grande arriba a la izquierda, como en
las reseñas de tecnología) y `onomatopeya` («¡PLAF!», «¡POP!»: letras que caen una tras otra, líneas de acción, golpe
de cámara y sonido). Cada rótulo trae su sonido (un sello golpea, una máquina teclea).

**Rótulos propios**: un componente de React que recibe `{texto, t, pie, color, color2, fuente, fuenteTexto, tam, y,
mayusculas, claro}`:

```js
// morfeo.config.mjs
rotulos: {grafiti: './rotulos/Grafiti.tsx'},
// guion
{say: '…', rotulo: 'Barrio', rotuloEstilo: 'grafiti'}
```

## Más subtítulos {#subtitulos-nuevos}

En el `tema` del estilo (`subtitulos: {tipo}`): `cine` (abajo, en franja oscura), `llenado` (cada palabra se llena de
color al decirla), `resaltador` (un marcador pasa detrás), `neon` y `maquina`.

## Que cada video se vea distinto

<figure><img src="/img/variedad-3.jpg" alt="El mismo lugar en tres videos" loading="lazy" style="width:100%;border-radius:12px"><figcaption>La misma oficina en tres videos: otra persona, otro tono de muros y piso, otro color</figcaption></figure>

- **Persona y gente de fondo** cambian con cada video (en una serie se quedan iguales).
- **Variante del set**: los muros, el piso y los muebles toman otro tono por video. `ambiente: {nombre, variante: false}` lo apaga.
- **Grado de color**: `grado: 'calido' | 'frio' | 'vivo' | 'pastel' | 'dramatico' | 'sepia' | 'noche' | 'desaturado'`
  en el video o en una escena. Sin decir, Morfeo elige uno por video; `direccion: false` lo apaga.
- **Aviso**: `npx morfeo revisar <id>` (y `render`) te dice si un video se parece demasiado a los últimos que hiciste
  (mismo lugar, estilo de personaje, rótulos y color) y qué cambiar.

---
description: 'Un mundo por video en Morfeo: cámara que viaja, kit para escenas a la medida y anotaciones pegadas a los objetos.'
---

# Un mundo y su cámara

<Pide guia="mundo" />

Lo que hace que un video se vea "producido" y no como objetos sueltos al centro de un fondo.

## Un mundo por video

En vez de cambiar de fondo en cada escena, el video vive en **un mundo** (normalmente un componente tuyo, más grande
que el cuadro) y la cámara viaja entre **tomas**: general → detalle → primer plano.

```js
export default {
	estilo: 'ilustrado',
	mundo: [{tipo: 'componente', nombre: 'MiBosque', x: 540, y: 960, entrada: 'ninguna'}],
	scenes: [
		{say: 'En lo profundo del bosque…', toma: {x: 1080, y: 960, zoom: 0.6}},
		{say: 'vivía un oso.', toma: {x: 700, y: 1100, zoom: 1.2, duracion: 1.2}},
		{say: 'que no podía dormir.', toma: {a: {zoom: 1.5}}},
	],
};
```

- `toma`: punto del mundo que queda al centro (`x`, `y`), `zoom`, `giro`. La cámara viaja desde la toma anterior en
  `duracion` segundos (`corte: true` salta) y luego deriva despacio (`deriva`) o se mueve hasta `a`.
- El componente del mundo recibe `t`, `cuando('palabra')`, `escena` (1, 2, 3…), `tEscena`, `inicios` y `camara`.
- Una capa con `enMundo: true` vive en coordenadas del mundo y se mueve con la cámara.

## Kit para escenas a medida

La forma más rápida de empezar es con una base que ya renderiza:

```bash
npx morfeo nuevo-video mi-video --look 2d     # o --look 3d
```

Crea `guiones/mi-video.mjs` y `escenas/MundoMiVideo.tsx` (ya registrado en `componentes`) con la estructura completa:
gancho, etiquetas, pregunta, revelación y cierre. Cambia el texto y el mundo a partir de ahí.

```tsx
import {Persona2D, Globo, CiudadNoche, Paralaje} from 'morfeo/kit';       // 2D, dentro de un <svg>
import {Lienzo3D, Persona3D, Ciudad, Camino, Terreno, Tubo} from 'morfeo/kit';   // 3D
import {GraficaBarras, GraficaLinea, Comparacion, Lupa} from 'morfeo/kit';  // gráficas 2D
```

Cualquier tema puede ir en 2D o en 3D; el kit no ata el look al tipo de video.

- **Personajes 2D:** `Persona2D` (piel, pelo, `peinado`, ropa, `complexion`, `accesorio`), con `expresion` (feliz, triste,
  enojado, sorpresa, miedo, dormido, pensativo, neutral), `pose` (parado, caminar, señalar, brazosArriba, pensar, cruzado,
  sentado), `estados: [{en, expresion, pose}]` para cambiar con la historia y `habla: [[inicio, fin]]` para mover la boca.
  `silueta` la vuelve una figura de un solo color. `Multitud` pone varias en filas y `Globo` es un globo de diálogo
  (`en`, `hasta`, `pensar`).
- **Escenarios 2D:** `CiudadNoche`, `Cuarto`, `Campo`, `Calle`, `Oficina` y `Mar`, más anchos que el cuadro para que la
  cámara los recorra. Piezas sueltas: cielo, estrellas, luna, montañas, pinos, suelo, pasto, luciérnagas, `ConoLuz` y
  `Paralaje` (capas que se mueven distinto con la cámara).
- **3D:** `Lienzo3D` (`luz="dia"` o `luz="calida"`) con `Persona3D` (con cara y las mismas expresiones y poses),
  `Ciudad`, `Camino`, `Cuarto3D`, `Terreno`, `Tubo` (con agua), `Arbol`, `Casa`, `Agua`, `Mesa`, `Pila` y `Bloque`; para
  dioramas, las piezas de [Maqueta 3D](./maqueta). En 3D la cámara va dentro del componente: una toma por escena según
  `escena`/`tEscena`.
- **Gráficas 2D:** `GraficaBarras`, `GraficaLinea`, `Comparacion` (antes/después) y `Lupa`; se dibujan solas a partir de `en`.
- Usa un solo `Lienzo3D` por video y anima todo con `t` (nada de `useFrame`).
- Con `show`, los momentos por palabra se buscan en el subtítulo: si dice "1.560.000", usa `en: '1.560.000'`, no `'millón'`.
  Al renderizar, Morfeo avisa con `!` cuando una palabra no aparece.

## Anotaciones

Señalan y explican lo que hay en pantalla. Son capas como cualquier otra (`en`, `entrada`, `sigue: 'id'` para pegarse a otra capa):

| Capa | Para qué |
|---|---|
| `dato` | número que cuenta con su unidad (`valor`, `de`, `unidad`) |
| `medida` | cota entre dos puntos (`de`, `a`, `texto`) |
| `trazo` | línea o flecha que se dibuja (`puntos`, `flecha`, `punteado`) |
| `contorno` | rectángulo, círculo o aro alrededor de algo |
| `fuente` | cita de la fuente del dato |
| `seccion`, `insignia`, `sello` | etiquetas de sección, insignias y sellos ("ENVIADO") |
| `nombre`, `accion` | "DOÑA ROSA · la mamá", "▶ Te despiertas" |
| `cursor` | cursor que va a un punto y hace clic |
| `terminal` | ventana de terminal que escribe líneas |

### Infografía de documental {#infografia-de-documental-4-6}

<figure><img src="/img/infografia-46.jpg" alt="Etiqueta pegada al objeto, trayectoria punteada, cronómetro y GUÁRDALO" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Etiqueta pegada al objeto, trayectoria en arco, cronómetro con decimales y el cierre GUÁRDALO</figcaption></figure>

Etiquetas negras chicas con la cifra exacta, como en los videos de ciencia que se guardan:

```js
// cota fina punteada; con `curva`, la trayectoria en arco (un salto, un tiro) con un punto que la recorre
{tipo: 'medida', estilo: 'tecnico', de: [180, 1250], a: [900, 1250], curva: 260, texto: '2,5 m', en: 'avientas'}
// cronómetro que cuenta con decimales: 0,004 s
{tipo: 'cronometro', estilo: 'etiqueta', a: 0.004, decimales: 3, x: 540, y: 760, en: 'botón'}
// dato en etiqueta negra (cuenta si trae `de`)
{tipo: 'dato', estilo: 'etiqueta', valor: 300, de: 0, unidad: 'ms', color: '#E5484D', x: 540, y: 880}
// etiqueta pegada al objeto 3D de la escena
{say: 'Pesa apenas 280 gramos.', objeto: {buscar: 'control', etiqueta: '280 g'}}
```

- `objeto.etiqueta` acepta texto o `{texto, lado, en}`; en la apariencia realista las `etiquetas` del ambiente
  también salen negras (`estilo: 'tecnico'`).
- Ponlas lejos de los subtítulos (arriba de ~y 1000 o debajo de ~1450).

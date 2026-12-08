---
description: 'Los 20 estilos visuales de Morfeo para Shorts, TikTok y Reels: datos curiosos, documental, ilustrado, 3D, maqueta, corporativo, pizarra, datos y más.'
---

# Estilos

El estilo define el fondo, los colores, las fuentes, el tipo de subtítulos, las transiciones y el movimiento de cámara.
Se elige por video (`estilo: 'documental'`) o para todo el proyecto en `morfeo.config.mjs`. `npx morfeo estilos` los lista.

<div class="estilos">

| | Estilo | Para qué |
|---|---|---|
| ![](/img/datos-curiosos.jpg) | **`datos-curiosos`** | El clásico: fondo morado, texto grande con contorno, íconos pixel en 3D. Escenas propias: `title`, `year`, `text`, `icon`, `compare`, `card`, `dialog` |
| ![](/img/explicativo.jpg) | **`explicativo`** | Tutoriales: papel claro, titulares negro y rojo, etiquetas `// paso 1`, tarjetas y teléfonos |
| ![](/img/documental.jpg) | **`documental`** | Naturaleza y ciencia: azul profundo, rayos de luz, burbujas, chips con datos |
| ![](/img/mesa.jpg) | **`mesa`** | Dinero y crecimiento: mesa de madera con foco, objetos 3D, contadores LCD |
| ![](/img/historia.jpg) | **`historia`** | Misterio: el departamento de noche por defecto, foco de luz, siluetas, letreros "DÍA 10" |
| ![](/img/serie.jpg) | **`serie`** | Series con personaje en su cuarto: HUD (días, barras), cartas VS, "¡comenta!", subtítulos en bloque |
| ![](/img/infografia.jpg) | **`infografia`** | Infografía plana: medidores, barras, globos, rayos X, subtítulos en caja |
| ![](/img/3d.jpg) | **`3d`** | Tus escenas de Blender con recorrido de cámara, una palabra grande a la vez |
| ![](/img/ilustrado.jpg) | **`ilustrado`** | Cuentos y animales: el bosque animado por defecto, o tu escenario ilustrado |
| ![](/img/estilo-maqueta.jpg) | **`maqueta`** | Explicadores largos (90–130 s) en un diorama 3D low-poly con corte de tierra: una palabra a la vez al centro, rótulos con contorno, etiquetas con flecha pegadas a los objetos. Ver [Maqueta 3D](./maqueta) |
| ![](/img/estilo-minimal.jpg) | **`minimal`** | Oscuro y limpio, para lo que sea |
| ![](/img/estilo-caricatura.jpg) | **`caricatura`** | Historias de "¿qué harías tú?" y relatos en POV: personajes 2D de cabeza grande con contorno grueso (capa `caricatura`), subtítulos en mayúsculas con la palabra que suena en amarillo, cortes secos |
| ![](/img/estilo-linea.jpg) | **`linea`** | Explicadores serios (finanzas, negocios, hábitos): fondo negro con foco, personas pictograma con su nombre, íconos de contorno que se dibujan solos y cifras en caja. Ver [Negocios, deportes e historias de vida](/guia/temas-serios) |
| ![](/img/estilo-corporativo.jpg) | **`corporativo`** | Empresa y reportes: fondo claro con puntos, azul marino, tarjetas blancas, gráficas y KPI |
| ![](/img/estilo-pizarra.jpg) | **`pizarra`** | Clase en pizarrón blanco: tinta oscura, íconos de plumón, procesos paso a paso |
| ![](/img/estilo-datos.jpg) | **`datos`** | Tablero de métricas: azul noche con cuadrícula, cifras en verde agua (finanzas, tecnología) |
| | **`halo`** | Un objeto grande en estudio con halo de luz detrás, letra limpia |
| | **`tech`** | Reseñas de tecnología: vitrina oscura con acento lima, kicker arriba («• ETIQUETA» + título) |
| | **`leyenda`** | Historias de juegos y deportes: vitrina con acento dorado, letra Bebas Neue |
| | **`estante`** | Consejos y colecciones: el objeto en un estante de madera con placa y mascota |
| | **`juego`** | Retos y juegos de celular: rayos de sol que giran, letra gorda con contorno, colores de dulce y todo rebota. Va con las capas de [retos](/guia/en-accion#retos-de-juego-de-celular) |

</div>

## Escenarios ilustrados

![Escenarios](/img/escenarios.jpg)

Cinco escenarios animados para que un personaje nunca quede sobre un fondo vacío: `bosque` (estrellas, luna con cara que canta, luciérnagas), `cuarto` (ventana, póster, calendario y, como capa, el escritorio con teclado RGB), `departamento` (ciudad por la ventana, lámpara, tele), `tunel` (el tren llega en la palabra que digas) y `pasillo` (la puerta se sacude al tocar).

```js
fondo: {tipo: 'escenario', nombre: 'bosque', paneo: 80, luna: {cara: true, cantar: 'canta'}}
```

`serie` usa el cuarto, `ilustrado` el bosque e `historia` el departamento por defecto.

## Cambiar un estilo para un video

Con `tema` cambias lo que quieras del estilo en ese video:

```js
{
	estilo: 'documental',
	tema: {
		colores: {acento: '#FFD43B'},
		fondo: {tipo: 'imagen', src: 'oceano.jpg', oscurecer: 0.3},
		subtitulos: {tipo: 'palabra'},
		particulas: {tipo: 'estrellas', cantidad: 40},
	},
	scenes: [/* ... */],
}
```

Cada escena también acepta `tema` y `fondo` solo para ella.

## Crear tu estilo

En `morfeo.config.mjs`, a partir de uno existente:

```js
estilos: {
	'mi-marca': {
		base: 'minimal',
		colores: {acento: '#00E0A0', acento2: '#FF4D8D'},
		fondo: {tipo: 'degradado', colores: ['#0B1E2D', '#02070C']},
		subtitulos: {tipo: 'bloque', resalte: '#00E0A0'},
		fuentes: {titulo: 'Poppins'},   // fuente propia, ver referencia
		transicion: 'deslizar',
	},
},
estilo: 'mi-marca',
```

## Qué se puede ajustar

| Clave | Valores |
|---|---|
| `fondo` | `{tipo: 'color', color}` · `{tipo: 'degradado', colores, angulo}` · `{tipo: 'imagen', src, oscurecer, desenfoque}` · `{tipo: 'video', src}` · `{tipo: 'escenario', nombre}` |
| `rayos` | `{color, fuerza}`: rayos de luz desde arriba |
| `foco` | `{color, x, y, radio, fuerza}`: luz puntual |
| `vineta` | `0` a `1`: oscurece los bordes |
| `textura` | `'papel'`, `'grano'` o `'ninguna'` |
| `particulas` | `{tipo: 'burbujas' \| 'polvo' \| 'estrellas' \| 'nieve' \| 'confeti', cantidad, color}` |
| `colores` | `texto`, `acento`, `acento2`, `suave`, `tarjeta`, `tarjetaTexto`, `borde` |
| `fuentes` | `titulo`, `texto`, `mono` |
| `subtitulos` | `tipo` (`karaoke`, `bloque`, `palabra`, `pop`, `ninguno`), `y`, `tam`, `color`, `pendiente`, `resalte`, `fondo`, `maxPalabras` |
| `transicion` | `'corte'`, `'fundido'`, `'deslizar'` o `'zoom'` |
| `marca` | `'esquina'` (avatar y nombre arriba a la izquierda) o `'ninguna'` |
| `zoomLento` | Acercamiento suave de cada escena (`1` = sin movimiento) |

<style>
.estilos img { width: 120px; min-width: 120px; border-radius: 8px; }
.estilos td:first-child { width: 132px; }
</style>

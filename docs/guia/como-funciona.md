---
description: 'Explica cómo funciona algo por dentro: 62 sistemas listos en Morfeo (computadora, celular, consola, motor, casa, corazón, cerebro…) con partes, flujos, pasos que siguen la voz, rayos X, corte, despiece y fallas.'
---

# Cómo funciona por dentro

<Pide guia="como-funciona" />

Pides «cómo funciona un refrigerador» y Morfeo ya lo tiene: sus partes con nombre, lo que corre por dentro, los pasos en orden y
qué se detiene cuando algo falla. Son **62 sistemas**, en 3D y en esquema 2D, verticales y horizontales.

```js
{
	say: 'El compresor aprieta el gas. En el condensador suelta su calor, y en el evaporador le roba el calor a tu comida.',
	capas: [{tipo: 'sistema', sistema: 'refrigerador', proceso: 'enfriar'}],
}
```

Cada paso arranca **cuando la voz dice su palabra**: compresor, condensador, evaporador.

<figure><img src="/img/v7-sistemas.jpg" alt="Sistemas por dentro: corazón, motor, celular y control en varias vistas" loading="lazy" style="width:100%;border-radius:12px"><figcaption>El mismo sistema por fuera, funcionando, en rayos X, en corte, en despiece y en esquema 2D</figcaption></figure>

## Qué hay

| Tema | Sistemas |
|---|---|
| Computadora | `computadora`, `cpu`, `nucleo`, `compuerta`, `transistor`, `gpu`, `triangulos`, `ram`, `celda-ram`, `disco-duro`, `ssd`, `celda-flash`, `teclado`, `interruptor`, `mouse`, `impresora`, `internet` |
| Pantallas | `lcd`, `pixel-lcd`, `oled`, `pixel-oled`, `led`, `bulbo`, `tactil` |
| Casa | `casa`, `casa-electrica`, `casa-agua`, `casa-gas`, `refrigerador`, `aire-acondicionado`, `microondas`, `lavadora`, `licuadora` |
| Aparatos | `celular`, `camara`, `bocina`, `microfono`, `audifonos`, `reloj`, `bateria` |
| Videojuegos | `consola`, `control`, `palanca`, `cartucho`, `lector-discos`, `volante` |
| Autos | `motor-gasolina`, `caja-cambios`, `frenos`, `direccion`, `suspension`, `auto-electrico`, `formula-1` |
| Cuerpo humano | `corazon`, `circulacion`, `pulmones`, `alveolo`, `digestion`, `ojo`, `oido`, `cerebro`, `neurona` |

```bash
npx morfeo capacidades buscar "por qué mi control se mueve solo"   # el que responde a tu pregunta
npx morfeo sistemas corazon                                        # sus partes, pasos, fallas y fuentes
```

## Formas de verlo

| Para… | Usa |
|---|---|
| Presentarlo | `vista: 'fuera'` |
| Que funcione, abierto | `vista: 'abierto'` con `proceso` |
| Ver todo sin quitar la cubierta | `vista: 'rayos'` |
| Partirlo a la mitad | `vista: 'corte'` |
| Separar sus piezas | `vista: 'despiece'` |
| Construirlo pieza por pieza | `vista: 'armado'` |
| Hablar de una sola pieza | `resaltar: 'compresor'` |
| Qué pasa si se descompone | `falla: {parte: 'ventilador-cpu', en: 'falla'}` |
| De lo grande a lo microscópico | `sistema: 'computadora', entrar: ['cpu', 'nucleo', 'compuerta', 'transistor']` |
| Dos versiones | `sistema: 'lcd', comparar: 'oled'` |
| Dibujo plano | `esquema: true` |

`etiquetas: false` quita los nombres; `etiquetas: ['ram', 'cpu']` deja solo esos.

## Cambia de vista en cada escena

Un video que se entiende hace una sola pregunta y la responde en 4 a 7 escenas: el objeto por fuera, su recorrido por dentro,
la pieza que lo hace posible, qué pasa si falla y qué cambia para quien mira.

```js
scenes: [
	{say: '¿Sabías que tu corazón no es una bomba, sino dos?', capas: [{tipo: 'sistema', sistema: 'corazon', vista: 'fuera'}]},
	{say: 'En los pulmones hay millones de bolsitas llenas de aire.', capas: [{tipo: 'sistema', sistema: 'pulmones', entrar: ['alveolo']}]},
	{say: 'Si el marcapasos falla, el corazón pierde el ritmo.', capas: [{tipo: 'sistema', sistema: 'corazon', proceso: 'late', falla: {parte: 'nodo', en: 'falla'}}]},
],
```

::: tip Datos
Cada ficha dice qué se simplificó y trae sus fuentes. Ponlas en `fuentes` del video. Los sistemas del cuerpo explican cómo
funciona; no sirven para diagnosticar.
:::

## Por dentro

<figure><img src="/img/adentro-3.jpg" alt="Objetos abiertos con una pieza resaltada" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Cartucho, consola, control, celular, tele, carro, casa, un reloj con piezas propias y un cohete que se despieza</figcaption></figure>

Cuando la voz dice qué hay dentro de algo, el objeto se abre y la pieza que se nombra brilla, se acerca y lleva su
etiqueta:

```js
{say: 'Dentro de cada cartucho va una pila de reloj.', objeto: {forma: 'cartucho'}}   // se abre solo
{say: 'El motor del carro.', objeto: {forma: 'carro', adentro: {resaltar: 'motor'}}}
{say: 'La soldadura del chip.', objeto: {forma: 'consola', adentro: {modo: 'rayos', resaltar: 'soldadura'}}}
```

Si la voz dice "dentro", "adentro" o "componentes", se abre solo y resalta la pieza que nombra (`adentro: false` lo
apaga). Modos: `abrir` (la carcasa se levanta; por defecto), `rayos` (queda transparente) y `despiece` (las piezas se
separan). También: `en` (cuándo se abre), `resaltarEn` (por defecto, cuando la voz nombra la pieza), `etiqueta`
(texto o `false`) y `color`.

| Objeto | Piezas |
|---|---|
| `cartucho` | placa, juego (chip), memoria (la partida), pila, controlador, reloj, contactos, capacitor |
| `consola` | placa, procesador, grafica, soldadura, disipador, ventilador, fuente, disco, lector, memoria |
| `control` | placa, procesador, palancas, botones, vibracion, pilas, gatillos |
| `celular`, `tableta` | bateria, placa, procesador, memoria, camara, bocina, conector, vibracion |
| `tele`, `monitor` | panel, luces (LED), placa, procesador, fuente, bocinas |
| `carro` | motor, bateria, radiador, transmision, flecha, tanque, escape, frenos, amortiguadores, llantas, asientos, volante, chasis |
| `casa` | cimientos, castillos, varillas, muros (ladrillos), losa, tuberia, cables, piso |

Acepta sinónimos ("batería", "ladrillos", "cableado"). Cualquier otro objeto se despieza solo, o arma su interior con
las piezas 3D de Morfeo:

```js
objeto: {forma: 'reloj', adentro: {
	piezas: [{nombre: 'engrane', forma: 'engrane', pos: [0, 0, 0], escala: 0.35}, {nombre: 'resorte', forma: 'resorte', pos: [0.4, -0.3, 0], escala: 0.2}],
	resaltar: 'engrane',
}}
```

Funciona igual en las capas `modelo`.

## Si el tuyo no existe

```bash
npx morfeo plantilla nueva sistema presa
npx morfeo capacidades ver presa
```

Crea el 3D y una ficha con sus partes, pasos y fallas, ya funcionando con un ejemplo. Lo cambias y se usa igual que los de fábrica.

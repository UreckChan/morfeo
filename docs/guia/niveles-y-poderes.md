---
description: 'Niveles de plataformas, poderes, transformaciones y monstruos en 3D y 2D con Morfeo: temas, trampas, objetos y ejemplos para copiar.'
---

# Niveles, poderes y monstruos

<Pide guia="niveles-y-poderes" />

Para historias de videojuegos, héroes, magia o monstruos. Todo existe en 3D y en 2D.

<figure><img src="/img/v62-niveles-poderes.jpg" alt="Niveles de plataformas en 3D y 2D, un hombre lobo gigante, monstruos dibujados y una transformación de ángel" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Niveles, poderes y transformaciones de Morfeo 6.2.0 en 3D y 2D</figcaption></figure>

## Un nivel que alguien recorre

En 3D es un ambiente. Las escenas seguidas en ese ambiente son el mismo recorrido y la cámara va con el personaje:

```js
scenes: [
	{say: 'Este nivel parece fácil.', ambiente: {nombre: 'mundo-plataformas', persona: {atuendo: 'caballero'}, opciones: {tema: 'lava', final: 'cae'}}},
	{say: 'Pero nadie llega al último salto.'},
]
```

En 2D es una capa a cuadro completo, y cada escena es un nivel:

```js
{say: 'El mismo nivel, ahora dibujado.', capas: [{tipo: 'plataformas', tema: 'castillo', personaje: {color: '#E5484D'}}]}
```

| Opción | Valores |
|---|---|
| `tema` | `pradera`, `cueva`, `hielo`, `lava`, `cielo`, `castillo`, `neon`, `desierto` |
| `forma` | `recorrido` (hacia adelante), `subida` (hacia arriba) |
| `final` | `meta` (llega a la bandera), `cae`, `queda` |
| `semilla` | otro número, otro nivel |
| Quién juega | 3D: `persona` u `opciones: {monstruo: 'duende'}` · 2D: `personaje: {color}` o `{monstruo: 'duende'}` |

En 3D, `plano` elige el ángulo: `atras`, `lado`, `arriba`, `frente`, `bajo` o `persona`.

### Tu propio nivel

Pon `piezas` y Morfeo calcula el recorrido. En 3D son metros y `y` va hacia arriba; en 2D son pixeles y `y` va hacia abajo.

```js
ambiente: {nombre: 'mundo-plataformas', piezas: [
	{tipo: 'pasto', x: 0, y: 0, ancho: 4},
	{tipo: 'moneda', x: 3, y: 1.4},
	{tipo: 'madera', x: 5, y: 0.6, ancho: 2.5},
	{tipo: 'piedra', x: 9, y: 1, ancho: 4},
	{tipo: 'bandera', x: 10, y: 1},
]}
```

- **Plataformas:** `pasto`, `piedra`, `ladrillo`, `madera`, `nube`, `hielo`, `metal`, `neon`, `magma`, `arena`, `fragil`, `resorte`, `cinta`, `tubo`.
- **Trampas:** `pinchos`, `sierra`, `pendulo`, `lava`, `fuego`, `laser`, `aplastador`, `bala`.
- **Objetos:** `moneda`, `gema`, `estrella`, `corazon`, `llave`, `cofre`, `pocion`, `bandera`, `control`, `bomba`, `palanca`, `puerta`.
- **Enemigos:** `{tipo: 'enemigo', monstruo: 'duende', x, y}`.

Con `hasta: [x, y]` una pieza va y viene; `ciclo` son los segundos de ida y vuelta.

### Objetos de juego en cualquier lugar

```js
ambiente: {nombre: 'parque', piezas: [{tipo: 'cofre', x: -1.2, y: 0, z: 0.4}, {tipo: 'bandera', x: 1.4, y: 0, z: -0.8}]}
```

## Poderes

En una escena con lugar 3D basta una palabra. Arranca cuando la voz lo dice, suena y elige una toma de cuerpo entero:

```js
{say: 'Entonces lanza un rayo enorme.', poder: 'rayo'}
{say: 'Y explota.', poder: {tipo: 'explosion', en: 'explota', color: '#FF7A1A'}}
```

`aura`, `rayo`, `fuego`, `hielo`, `energia`, `escudo`, `portal`, `teletransporte`, `onda`, `telekinesis`, `sombra`, `curacion`, `velocidad`, `explosion`.

En 2D es una capa. `x`, `y` son los pies y `activa` es la palabra en que ocurre:

```js
capas: [{tipo: 'poder', poder: 'aura', personaje: {color: '#3E7BFA'}, x: 540, y: 1330, alto: 620, activa: 'aura'}]
```

Con `personaje: false` queda solo el efecto.

## Transformaciones

Cambian el cuerpo: tamaño, color, alas, cuernos. En 3D siguen en las escenas siguientes de esa misma persona.

```js
{say: 'Y se transforma.', transformacion: 'gigante'}
{say: 'Al final vuelve a ser como era.', transformacion: false}
```

`super`, `fuego`, `hielo`, `electrico`, `sombra`, `gigante`, `armadura`, `espectro`, `bestia`, `angel`, `demonio`.

- `{tipo: 'super', queda: false}` la deja solo en esa escena.
- Con varias figuras en el lugar, `figura: 1` elige cuál (se cuenta desde 0).
- En 2D: `{tipo: 'transformacion', a: 'angel', personaje: {color: '#3E7BFA'}, x: 540, y: 1330, alto: 620, activa: 'luz'}`.

## Monstruos en 2D

Los 23 monstruos de 3D también existen dibujados, con poder o transformación si quieres:

```js
capas: [{tipo: 'monstruo2d', monstruo: 'llorona', x: 540, y: 1330, alto: 700}]
```

## Para que se vea bien

- Deja ver a la persona normal al menos medio segundo antes de que cambie.
- Un poder por momento: si todo brilla, nada destaca.
- `gigante` necesita un lugar abierto.
- Los efectos claros (`super`, `aura`, `energia`) se ven mejor al atardecer o de noche; a pleno sol quedan muy amarillos.

---
description: 'Platform levels, powers, transformations and monsters in 3D and 2D with Morfeo: themes, traps, objects and examples to copy.'
---

# Levels, powers and monsters

<Pide guia="niveles-y-poderes" />

For stories about video games, heroes, magic or monsters. Everything exists in 3D and in 2D.

<figure><img src="/img/v62-niveles-poderes.jpg" alt="Platform levels in 3D and 2D, a giant werewolf, drawn monsters and an angel transformation" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Levels, powers and transformations in Morfeo 6.2.0, in 3D and 2D</figcaption></figure>

## A level someone plays through {#un-nivel-que-alguien-recorre}

In 3D it is a setting. Consecutive scenes in that setting are the same run, and the camera follows the character:

```js
scenes: [
	{say: 'Este nivel parece fácil.', ambiente: {nombre: 'mundo-plataformas', persona: {atuendo: 'caballero'}, opciones: {tema: 'lava', final: 'cae'}}},
	{say: 'Pero nadie llega al último salto.'},
]
```

In 2D it is a full-frame layer, and each scene is a level:

```js
{say: 'El mismo nivel, ahora dibujado.', capas: [{tipo: 'plataformas', tema: 'castillo', personaje: {color: '#E5484D'}}]}
```

| Option | Values |
|---|---|
| `tema` | `pradera`, `cueva`, `hielo`, `lava`, `cielo`, `castillo`, `neon`, `desierto` |
| `forma` | `recorrido` (forward), `subida` (upward) |
| `final` | `meta` (reaches the flag), `cae` (falls), `queda` (stays) |
| `semilla` | another number, another level |
| Who plays | 3D: `persona` or `opciones: {monstruo: 'duende'}` · 2D: `personaje: {color}` or `{monstruo: 'duende'}` |

In 3D, `plano` chooses the angle: `atras`, `lado`, `arriba`, `frente`, `bajo` or `persona`.

### Your own level {#tu-propio-nivel}

Provide `piezas` and Morfeo works out the run. In 3D the units are meters and `y` goes up; in 2D they are pixels and `y` goes down.

```js
ambiente: {nombre: 'mundo-plataformas', piezas: [
	{tipo: 'pasto', x: 0, y: 0, ancho: 4},
	{tipo: 'moneda', x: 3, y: 1.4},
	{tipo: 'madera', x: 5, y: 0.6, ancho: 2.5},
	{tipo: 'piedra', x: 9, y: 1, ancho: 4},
	{tipo: 'bandera', x: 10, y: 1},
]}
```

- **Platforms:** `pasto`, `piedra`, `ladrillo`, `madera`, `nube`, `hielo`, `metal`, `neon`, `magma`, `arena`, `fragil`, `resorte`, `cinta`, `tubo`.
- **Traps:** `pinchos`, `sierra`, `pendulo`, `lava`, `fuego`, `laser`, `aplastador`, `bala`.
- **Objects:** `moneda`, `gema`, `estrella`, `corazon`, `llave`, `cofre`, `pocion`, `bandera`, `control`, `bomba`, `palanca`, `puerta`.
- **Enemies:** `{tipo: 'enemigo', monstruo: 'duende', x, y}`.

With `hasta: [x, y]` a piece goes back and forth; `ciclo` is the seconds for the round trip.

### Game objects in any place {#objetos-de-juego-en-cualquier-lugar}

```js
ambiente: {nombre: 'parque', piezas: [{tipo: 'cofre', x: -1.2, y: 0, z: 0.4}, {tipo: 'bandera', x: 1.4, y: 0, z: -0.8}]}
```

## Powers {#poderes}

In a scene with a 3D place, one word is enough. It starts when the voice says it, makes its sound and picks a full-body shot:

```js
{say: 'Entonces lanza un rayo enorme.', poder: 'rayo'}
{say: 'Y explota.', poder: {tipo: 'explosion', en: 'explota', color: '#FF7A1A'}}
```

`aura`, `rayo`, `fuego`, `hielo`, `energia`, `escudo`, `portal`, `teletransporte`, `onda`, `telekinesis`, `sombra`, `curacion`, `velocidad`, `explosion`.

In 2D it is a layer. `x`, `y` are the feet and `activa` is the word on which it happens:

```js
capas: [{tipo: 'poder', poder: 'aura', personaje: {color: '#3E7BFA'}, x: 540, y: 1330, alto: 620, activa: 'aura'}]
```

With `personaje: false` only the effect remains.

## Transformations {#transformaciones}

They change the body: size, color, wings, horns. In 3D they carry on in the following scenes of that same person.

```js
{say: 'Y se transforma.', transformacion: 'gigante'}
{say: 'Al final vuelve a ser como era.', transformacion: false}
```

`super`, `fuego`, `hielo`, `electrico`, `sombra`, `gigante`, `armadura`, `espectro`, `bestia`, `angel`, `demonio`.

- `{tipo: 'super', queda: false}` keeps it to that scene only.
- With several figures in the place, `figura: 1` picks which one (counting from 0).
- In 2D: `{tipo: 'transformacion', a: 'angel', personaje: {color: '#3E7BFA'}, x: 540, y: 1330, alto: 620, activa: 'luz'}`.

## Monsters in 2D {#monstruos-en-2d}

The 23 3D monsters also exist as drawings, with a power or transformation if you want:

```js
capas: [{tipo: 'monstruo2d', monstruo: 'llorona', x: 540, y: 1330, alto: 700}]
```

## To make it look good {#para-que-se-vea-bien}

- Show the person as normal for at least half a second before they change.
- One power per moment: if everything glows, nothing stands out.
- `gigante` needs an open place.
- Bright effects (`super`, `aura`, `energia`) look better at sunset or at night; in full sun they turn very yellow.

---
description: 'Morfeo scenes: what the voice says, what appears on screen, and the scene types (headline, fact, list, compare, choice).'
---

# Scenes

<Pide guia="escenas" />

Every scene has a `say` (what the voice says). `type` picks a ready-made scene; without `type`, the scene is
just your `capas`. All scenes also accept:

| Key | What for |
|---|---|
| `show` | A subtitle different from `say` (with digits, for example) |
| `capas` | Extra layers on top, see [Layers](./capas) |
| `fondo` | Background for this scene only |
| `camara` | Zoom, pan and shake, see [Animation and camera](./animacion#camara) |
| `transicion` | `'corte'`, `'fundido'`, `'deslizar'` or `'zoom'` on entry |
| `tema` | Style adjustments for this scene only |
| `audio` | Your own recording of this line, see [Voices](./voces-musica#tu-propia-grabacion) |

## `capas` {#capas}

Just your layers. It is the default `type` when the scene has `capas`.

```js
{say: 'Y forman un círculo para proteger a sus crías.', capas: [
	{tipo: 'grupo', repetir: 8, disposicion: 'circulo', radio: 300, orientar: 90, capa: {tipo: 'imagen', src: 'ballena.png', ancho: 200}},
]}
```

## `titular` {#titular}

A small label, a headline with the key word highlighted, and a step number.

```js
{type: 'titular', say: 'Paso dos: crea una carpeta.', etiqueta: '// paso 2', texto: 'CREA UNA *CARPETA*', numero: 2, sub: 'en tu escritorio'}
```

## `dato` {#dato}

A big number that counts up. Optionally, an image above and text below.

```js
{type: 'dato', say: 'Baja a más de dos mil metros.', show: 'Baja a más de 2.000 metros.',
	valor: 2000, sufijo: ' m', texto: 'de profundidad', formato: 'chip', imagen: 'cachalote.png'}
```

`formato`: `'grande'` (default), `'lcd'` or `'chip'`. `curva: 'exponencial'` suits things that grow enormously,
like a penny that keeps doubling.

## `lista` {#lista}

A card with rows that get ticked when the voice says their word.

```js
{type: 'lista', say: 'Necesitas harina, huevo y leche.', titulo: 'Lo *básico*',
	items: [{texto: 'Harina', check: 'harina'}, {texto: 'Huevo', check: 'huevo'}, {texto: 'Leche', check: 'leche'}]}
```

## `comparar` {#comparar}

A versus B: the second one appears on the word in `at`.

```js
{type: 'comparar', say: 'Tu guion pasa de aburrido a viral.', a: 'ABURRIDO', b: '¡VIRAL!', at: 'viral'}
```

`a` and `b` can also be `{texto, imagen, color}`.

## `telefono` {#telefono}

A phone with your image or video, or with layers inside (`capasPantalla`, with coordinates relative to the center of the screen).

```js
{type: 'telefono', say: 'Y lo publicas desde tu celular.', src: 'captura.png', texto: 'PUBLICADO'}
```

## `eleccion` {#eleccion}

An open ending for the audience to comment on: VS cards or buttons.

```js
{type: 'eleccion', say: '¿Qué cambia primero: el gimnasio o los granos?',
	opciones: [{texto: 'Gimnasio', sub: 'primero', emoji: '🏋️'}, {texto: 'Granos', sub: 'primero', emoji: '🧴'}]}

{type: 'eleccion', say: '¿Le abres la puerta?', formato: 'botones', pregunta: '¿LE ABRES A DARÍO?',
	opciones: [{texto: 'Abrir', sub: 'le abres la puerta'}, {texto: 'No abrir', sub: 'te quedas adentro'}]}
```

`comenta` changes the text of the yellow button, or removes it with `false`.

## `cta` {#cta}

The ending with your brand: avatar, name, a follow button that presses itself, and your social networks.

```js
{type: 'cta'}                                // says your brand's cta
{type: 'cta', say: 'Sígueme para la parte dos.'}
```

## An ending that asks for something {#cierre-que-pide-algo}

```js
{type: 'cta', pide: 'comenta', palabra: 'CAJA', say: 'Escribe CAJA si todavía las guardas.'}
{type: 'cta', pide: 'comparte', a: 'tu amigo gamer', say: 'Mándaselo a tu amigo gamer.'}
{type: 'cta', pide: 'sabias', si: 'PINZA', no: 'CABLE', say: '¿Ya lo sabías? Comenta tu palabra.'}   // “did you already know?”
{type: 'cta', pide: 'guarda', say: 'Guárdalo para tu próxima compra.'}   // “save it”: useful facts (`sub`, `aviso`)
```

## Classic style scenes {#escenas-del-estilo-clasico}

The `datos-curiosos` style has its own scenes:

| `type` | Fields |
|---|---|
| `title` | `rows: [[text, color, size], ...]`, `icon`, `tag` |
| `text` | `rows`, `strike` (cross out) |
| `year` | `pre`, `year`, `sub` |
| `icon` | `icon`, `label`, `color` |
| `compare` | `a: [texto, color]`, `b`, `at`, `sizes` |
| `card` | `file`, `rows: [[label, before, after], ...]`, `at`, `flash` |
| `dialog` | `q: [line1, line2]`, `click`, `result` |

The classic style also accepts all the scenes above.

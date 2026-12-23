---
description: 'Explain how something works from the inside: 62 ready-made systems in Morfeo (computer, phone, console, engine, house, heart, brain…) with parts, flows, steps that follow the voice, X-rays, cutaways, exploded views and faults.'
---

# How it works: seeing things from the inside

Ask for “how a refrigerator works” and Morfeo already has it: its named parts, what runs inside, the steps in order and
what stops when something fails. There are **62 systems**, in 3D and as 2D diagrams, vertical and horizontal.

```js
{
	say: 'El compresor aprieta el gas. En el condensador suelta su calor, y en el evaporador le roba el calor a tu comida.',
	capas: [{tipo: 'sistema', sistema: 'refrigerador', proceso: 'enfriar'}],
}
```

Each step starts **when the voice says its word**: compresor (compressor), condensador (condenser), evaporador (evaporator).

<figure><img src="/img/v7-sistemas.jpg" alt="Systems from the inside: heart, engine, phone and controller in several views" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The same system from outside, running, in X-ray, in cutaway, exploded and as a 2D diagram</figcaption></figure>

## What there is {#que-hay}

| Topic | Systems |
|---|---|
| Computer | `computadora`, `cpu`, `nucleo`, `compuerta`, `transistor`, `gpu`, `triangulos`, `ram`, `celda-ram`, `disco-duro`, `ssd`, `celda-flash`, `teclado`, `interruptor`, `mouse`, `impresora`, `internet` |
| Screens | `lcd`, `pixel-lcd`, `oled`, `pixel-oled`, `led`, `bulbo`, `tactil` |
| Home | `casa`, `casa-electrica`, `casa-agua`, `casa-gas`, `refrigerador`, `aire-acondicionado`, `microondas`, `lavadora`, `licuadora` |
| Devices | `celular`, `camara`, `bocina`, `microfono`, `audifonos`, `reloj`, `bateria` |
| Video games | `consola`, `control`, `palanca`, `cartucho`, `lector-discos`, `volante` |
| Cars | `motor-gasolina`, `caja-cambios`, `frenos`, `direccion`, `suspension`, `auto-electrico`, `formula-1` |
| Human body | `corazon`, `circulacion`, `pulmones`, `alveolo`, `digestion`, `ojo`, `oido`, `cerebro`, `neurona` |

```bash
npx morfeo capacidades buscar "por qué mi control se mueve solo"   # the one that answers your question
npx morfeo sistemas corazon                                        # its parts, steps, faults and sources
```

## Ways to see it {#formas-de-verlo}

| To… | Use |
|---|---|
| Introduce it | `vista: 'fuera'` |
| Show it working, opened | `vista: 'abierto'` with `proceso` |
| See everything without removing the cover | `vista: 'rayos'` |
| Cut it in half | `vista: 'corte'` |
| Pull its pieces apart | `vista: 'despiece'` |
| Build it piece by piece | `vista: 'armado'` |
| Talk about a single piece | `resaltar: 'compresor'` |
| Show what happens if it breaks | `falla: {parte: 'ventilador-cpu', en: 'falla'}` |
| Go from large to microscopic | `sistema: 'computadora', entrar: ['cpu', 'nucleo', 'compuerta', 'transistor']` |
| Compare two versions | `sistema: 'lcd', comparar: 'oled'` |
| Flat drawing | `esquema: true` |

`etiquetas: false` removes the names; `etiquetas: ['ram', 'cpu']` leaves only those.

## Change the view in every scene {#cambia-de-vista-en-cada-escena}

A video people understand asks a single question and answers it in 4 to 7 scenes: the object from outside, its inner path,
the piece that makes it possible, what happens if it fails, and what changes for the viewer.

```js
scenes: [
	{say: '¿Sabías que tu corazón no es una bomba, sino dos?', capas: [{tipo: 'sistema', sistema: 'corazon', vista: 'fuera'}]},
	{say: 'En los pulmones hay millones de bolsitas llenas de aire.', capas: [{tipo: 'sistema', sistema: 'pulmones', entrar: ['alveolo']}]},
	{say: 'Si el marcapasos falla, el corazón pierde el ritmo.', capas: [{tipo: 'sistema', sistema: 'corazon', proceso: 'late', falla: {parte: 'nodo', en: 'falla'}}]},
],
```

::: tip Facts
Each data sheet says what was simplified and lists its sources. Put them in the video's `fuentes`. The body systems explain how
it works; they are not for diagnosis.
:::

## If yours doesn't exist {#si-el-tuyo-no-existe}

```bash
npx morfeo plantilla nueva sistema presa
npx morfeo capacidades ver presa
```

It creates the 3D and a data sheet with its parts, steps and faults, already working with an example. You change it and use it just like the built-in ones.

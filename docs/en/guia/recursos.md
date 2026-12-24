---
description: '2D and 3D objects without drawing: type "tubería" (pipe) or "pizza" and Morfeo brings the model from Kenney, Quaternius, KayKit, Poly Haven or Iconify, with credits.'
---

# 2D and 3D objects

<Pide guia="recursos" />

You don't need to draw anything to illustrate a video. Use, in this order:

1. **Library resources**: thousands of 2D and 3D objects found by word, in Spanish.
2. **Built-in 3D objects**: a catalog made in code, with no downloads.
3. **Your images** in `assets/`, or **AI images**.
4. **Emojis**: only as a last resort.

![2D and 3D objects](/img/objetos.jpg)

## Library resources {#recursos-de-la-biblioteca}

```js
{tipo: 'recurso', buscar: 'tubería', estilo: '3d'}                       // 3D low-poly
{tipo: 'recurso', buscar: 'silla', estilo: 'realista'}                   // realistic 3D with textures
{tipo: 'recurso', buscar: 'cohete', estilo: '2d', variante: 'clay'}      // 2D illustration
```

Morfeo translates the word with its thematic dictionary, searches the libraries, downloads the file **only once**
(it stays in `~/.morfeo/biblioteca`, shared by all your projects) and places it as a model or image. It accepts the same
positions and animations as any layer. If you don't like the result, `indice: 1` picks the next one.
If there is nothing in that style, it tries the others by itself.

| Style | Source | What there is | License |
|---|---|---|---|
| `3d` | [Kenney](https://kenney.nl) | ~4,500 low-poly models: vehicles, food, furniture, nature, village, factory (belts, machines, robot arms), industrial and commercial city, modular buildings, trains, space station… | CC0 |
| `3d` | [Quaternius](https://quaternius.com) | ~1,500 low-poly models: animals, dinosaurs, fish, ships and planets, robots, weapons and role-playing items, home interiors, streets, futuristic city… | CC0 |
| `3d` | [KayKit](https://kaylousberg.com) | ~900 low-poly models: characters (knight, mage, skeletons), dungeon, city and cars, furniture, restaurant, Halloween, space base… | CC0 |
| `realista` | [Poly Haven](https://polyhaven.com) | ~500 textured models: tools, industry, pipes, furniture, plants, rocks, lighting… | CC0 |
| `2d` | [Iconify](https://iconify.design) | more than 200,000 icons and illustrations from open sets | MIT, Apache, CC0 or CC BY depending on the set |
| `3d` (optional) | [Poly Pizza](https://poly.pizza) | 10,000+ models (includes Quaternius) with `POLYPIZZA_API_KEY` in `.env` | CC0 or CC-BY |

### Engineering pieces {#piezas-de-ingenieria}

Explaining how a house, a city or a console works takes pieces no free library has.
Morfeo includes 158 made in code; `recurso` finds them first, and you can also ask for them directly with
`{tipo: 'modelo', forma: 'valvula'}`.

| Area | Pieces (`buscar` or `forma`) |
|---|---|
| Plumbing | `valvula`, `grifo` (faucet, with a drip), `tinaco`, `calentador` (boiler), `bomba` (water pump), `alcantarilla`, `codo` |
| Electricity | `interruptor` (switch), `enchufe`, `tablero` (breaker panel), `medidor`, `transformador`, `poste`, `bateria`, `turbina`, `torre_electrica`, `aire` (air conditioner) |
| Electronics | `chip` (processor), `placa` (motherboard), `resistor`, `capacitor`, `led`, `disco_duro`, `tarjeta_grafica`, `disipador`, `ram`, `router`, `servidor`, `fuente_poder` |
| Mechanics | `engrane` (`par: true` for two meshing gears), `tornillo`, `tuerca`, `motor`, `resorte`, `piston` |

And 50 more for science, technology and the city:

| Area | Pieces (`buscar` or `forma`) |
|---|---|
| Science and body | `atomo`, `molecula`, `adn`, `celula`, `virus`, `cerebro`, `neurona`, `pulmon`, `ojo`, `diente`, `hueso`, `jeringa`, `matraz`, `telescopio`, `iman`, `sol`, `tierra`, `volcan`, `tornado`, `iceberg`, `agujero_negro` |
| Console and technology | `disco` (CD or game disc), `usb`, `tarjeta_sd`, `cable_hdmi`, `microfono`, `visor_vr`, `cargador`, `dron` |
| Home and city | `tanque_gas`, `calentador_solar`, `termostato`, `detector_humo`, `camara_seguridad`, `antena_celular`, `presa`, `torre_enfriamiento` (nuclear plant), `ascensor`, `fusible`, `fibra_optica`, `buzon` |
| Transport | `autobus`, `helicoptero`, `submarino`, `bicicleta` |
| School and objects | `lapiz`, `regla`, `dado`, `ancla`, `paraguas` |

And 73 more for general use:

| Area | Pieces (`buscar` or `forma`) |
|---|---|
| Music and clothing | `guitarra`, `piano`, `tambor`, `trompeta`, `zapato` (sneaker), `camisa` (T-shirt) |
| Animals | `pulpo`, `medusa`, `tortuga`, `pajaro`, `buho` |
| Transport and sport | `moto`, `pesa`, `caminadora`, `raqueta`, `silbato`, `golf` |
| Office, school and home | `tijeras`, `mapa`, `sobre`, `tetera`, `periodico`, `pasaporte`, `ropero`, `tarjeta` (credit card), `alcancia`, `grafica` (bars; `valores: [..]`), `calculadora`, `pluma`, `diploma`, `birrete`, `estetoscopio`, `gota` (blood or water with `color`), `ramen` |
| Industry and city | `planta_tratamiento`, `refineria`, `pozo_petrolero`, `subestacion`, `fosa_septica`, `tubo_pvc`, `granero`, `parada` (bus stop), `hospital` |
| Nature and space | `galaxia`, `cometa`, `lluvia`, `fosil`, `wifi`, `huella`, `telarana`, `arbol_navidad`, `lago`, `burbuja`, `confeti` |
| Body, sport and technology | `musculo`, `doctor`, `bicicleta_estatica`, `codigo` (editor window), `registro` (sewer inspection box, in cutaway), `cable_submarino` |
| Video games and home | `control` (gamepad, joystick), `consola`, `cartucho`, `audifonos`, `cronometro`, `termometro`, `pincel`, `cartera`, `caja_fuerte`, `pastilla`, `fuegos_artificiales`, `etiqueta` |
| Video game figures | `comecocos` (pac-man), `fantasma_arcade` (in colors; `opciones: {asustado: true}`), `punto_poder`, `cereza`, `tetromino` (`opciones: {tipo: 'T'}`: I, O, T, L, J, S, Z), `invasor` (space invaders), `nave_arcade`, `hongo`, `bloque_pregunta`, `tubo_verde`, `moneda_juego`, `corazon_pixel` (lives), `espada_pixel`, `pocion`, `maquinita` (arcade), `portatil` (game boy), `joystick_arcade`, `trofeo_pixel` (achievements). Generic arcade-style shapes |
| Flags | `bandera`: waves on its pole. `buscar: 'bandera de japón'` picks the country by itself; `opciones: {pais: 'jp'}` sets it. 27 countries (see the [`bandera`](./capas#juegos-documentos-y-banderas) layer) |
| Human body | `cuerpo`: X-ray with a skeleton, a beating heart and breathing lungs. `opciones: {resaltar: 'corazon' \| 'pulmones' \| 'cerebro' \| 'huesos' \| 'estomago' \| 'musculos', correr: true, latidos: 150}` |

Several move on their own: the gear, turbine, motor shaft and fans spin; the faucet drips; the
router and server blink. `color` changes the main color and `velocidad` the pace. Specific options: `nivel` (0 to 1)
on `bateria`, `botado: true` on `tablero`, `encendido: false` on `interruptor` and `led`.

To choose a library, `fuente: 'kenney' | 'kenney-mas' | 'quaternius' | 'kaykit' | 'polyhaven' | 'morfeo'`. In the terminal: `npx morfeo recursos buscar "dinosaurio" --fuente quaternius`.

### 2D variants {#variantes-2d}

A whole graphic line for the video: `color` (default), `clay`, `glass`, `kawaii`, `retro`, `pastel`, `sticker`,
`skeuo`, `plush`, `anime`, `luxe`, `chrome`, `liquid`, `bauhaus`, `brutal`, `gothic`, `plano` (flat illustration with
a great many animals and objects) and `linea` (single-color icons, painted with `color`).

### If it can't find it {#si-no-lo-encuentra}

- First it tries the same style with another graphic line (`2d glass` → `2d color` → … → `2d plano`), and then the
  other styles (`3d`, `realista`). The terminal says what it used: `"tiburón" no está en 2d glass; uso 2d plano`.
- If it isn't in any library, it warns you and skips that layer: the video is made anyway.
- Flat external models (a controller, a book) are tilted up toward the camera, and if they have long loose parts
  (a cable) the framing centers on the object. For a `.glb` of yours, use `levantar: true` on the `modelo` layer.

### Searching from the terminal {#buscar-desde-la-terminal}

```bash
npx morfeo recursos temas                          # the dictionary by theme
npx morfeo recursos buscar "tubería" --3d
npx morfeo recursos buscar "silla" --realista
npx morfeo recursos buscar "cohete" --2d --variante kawaii
```

The dictionary has hundreds of terms in 19 themes, among them: objects, home, construction, city, transport, nature,
ocean, animals, food, money, technology, space, body, school, sport, mystery, games and parties.
A word that isn't there is searched as is; you can also write it in English (`buscar: 'barrel'`).

### Credits {#creditos}

Every render writes `salida/creditos.md` and adds the credits to `salida/resumen.json`. CC BY licenses ask you to
mention the author: copy those lines into the video's description. Poly Haven asks for a "Powered by Poly Haven".

## Built-in 3D objects {#objetos-3d-incluidos}

Made in code with Three.js, no downloads:

```js
{tipo: 'modelo', forma: 'trofeo', ancho: 500, girar3d: [0, 45, 0]}
```

`corazon`, `estrella`, `rayo`, `diamante`, `trofeo`, `cohete`, `foco`, `reloj`, `planeta`, `arbol`, `nube`, `regalo`,
`llave`, `candado`, `casa`, `libro`, `globo`, `medalla`, `escudo`, `pin`, plus `moneda`, `billete`, `lingote`, `cubo`
and `esfera` (these five form piles with `cantidad` and `crecer`).

### 251 life-size pieces {#_251-piezas-a-tamano-real}

There is a catalog made in code, each piece with its 3D and 2D version and its real-life size:

| Theme | Examples |
|---|---|
| Video games and computing (36) | `gabinete`, `silla_gamer`, `volante_juego`, `cofre`, `espada`, `bomba_juego` |
| Cars and mechanics (35) | `monoplaza`, `deportivo`, `auto_clasico`, `motor_v8`, `bujia`, `semaforo_salida` |
| Home (45) | `sofa`, `escritorio`, `candil`, `refrigerador`, `cafetera`, `regadera` |
| Health, laboratory and food (50) | `corazon_humano`, `craneo`, `microscopio`, `silla_ruedas`, `aguacate` |
| Sports (25) | `balon_futbol`, `porteria`, `guantes_box`, `bicicleta_ruta`, `patineta` |
| Parties and seasons (30) | `pastel`, `pinata`, `ofrenda`, `nacimiento`, `muneco_nieve` |
| Animals and monsters (30) | `koala`, `mariposa`, `escorpion`, `momia`, `minotauro` |

<figure><img src="/img/v7-piezas.jpg" alt="Catalog pieces from different themes" loading="lazy" style="width:100%;border-radius:12px"></figure>

Objects go **inside the place**, resting on something and at their real size, not pasted over the video:

```js
{say: 'Su primera consola llegó en una caja.', ambiente: 'sala', objeto: {forma: 'consola', junto: ['control', 'cartucho']}}
{say: 'Así era su cuarto.', ambiente: {nombre: 'cuarto-gamer', piezas: [{tipo: 'silla_gamer', x: -1, z: 0.3, rot: 30}]}}
```

- A `modelo` layer in a scene with a 3D place also comes to rest on its own. `flotante: true` leaves it on top of the frame.
- They stay still. They only spin with `girar: true`.
- `dibujo: true` on a `modelo` layer gives the same piece drawn in 2D.
- Search for them by what you call them: `npx morfeo capacidades buscar "carro de carreras"`.

### Construction {#construccion}

For videos about plumbing, building work or “how it works inside”:

```js
{tipo: 'modelo', forma: 'tuberia', agua: true, material: 'vidrio',
	puntos: [[-1.7, 1.2, 0], [-1.7, -0.4, 0], [-0.7, -0.9, 0], [0.3, -0.4, 0], [0.3, 0.3, 0], [1.8, 0.3, 0]]}
```

| Shape | Options |
|---|---|
| `tuberia` | `puntos` (rounded elbows), `radio`, `material` (`pvc`, `cobre`, `acero`, `vidrio`), `agua` (flowing drops), `velocidad`, `colorAgua` |
| `muro` | `columnas`, `filas`, `colorLadrillo`, `colorMezcla` |
| `viga` | `largo`, `vertical`: steel I-beam |
| `columna`, `escalera` (`escalones`), `losa`, `tanque` | — |
| `suelo` | `capas: [[color, alto], ...]`: ground cutaway (grass, soil, rock) |

For complete Blender scenes, see [3D](./3d).

## Money and hand {#piezas-nuevas}

- `pila_dinero`: a coin that doubles until it becomes towers of cash, with falling bills (`ritmo`, `max`).
- `mano`: an open hand; with `rayos: true` the skin turns transparent and the bones glow; `cerrar: 'bucle'`
  opens and closes it; `resaltar` (a finger, 0 to 4, or `'muneca'`).

```js
{say: 'Si ahorras un peso que se duplica cada día…', ambiente: 'estudio', objeto: 'pila_dinero'}
{say: 'Así se ven los huesos de tu mano.', ambiente: 'estudio', objeto: {forma: 'mano', opciones: {rayos: true}}}
```

## Worn or broken objects {#objetos-nuevos-usados-o-rotos}

```js
{say: 'Así quedó la tele.', objeto: {forma: 'tele', estado: 'roto'}}
{say: 'Y el celular se cayó.', objeto: {forma: 'celular', romper: {en: 'cayó', tipo: 'estrellar'}}}
```

States: `nuevo`, `usado`, `gastado`, `sucio`, `oxidado`, `quemado`, `maltratado`, `roto`, `destrozado`. Hits:
`estrellar`, `romper`, `aplastar`, `choque`, `explotar`, `caer`, `quemar` (with fragments, sparks, smoke and their sound).
It works with any object: Morfeo's pieces, library models, your own pieces and, in your worlds, by wrapping anything
in `<Desgaste>` (a car that crashes, a screen that shatters).

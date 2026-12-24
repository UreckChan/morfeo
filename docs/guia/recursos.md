---
description: 'Objetos 2D y 3D sin dibujar: escribe "tubería" o "pizza" y Morfeo trae el modelo de Kenney, Quaternius, KayKit, Poly Haven o Iconify, con créditos.'
---

# Objetos 2D y 3D

<Pide guia="recursos" />

Para ilustrar un video no hace falta dibujar nada. Usa, en este orden:

1. **Recursos de la biblioteca**: miles de objetos 2D y 3D buscados por palabra, en español.
2. **Objetos 3D incluidos**: un catálogo hecho en código, sin descargas.
3. **Tus imágenes** en `assets/`, o **imágenes con IA**.
4. **Emojis**: solo como último recurso.

![Objetos 2D y 3D](/img/objetos.jpg)

## Recursos de la biblioteca

```js
{tipo: 'recurso', buscar: 'tubería', estilo: '3d'}                       // 3D low-poly
{tipo: 'recurso', buscar: 'silla', estilo: 'realista'}                   // 3D realista con texturas
{tipo: 'recurso', buscar: 'cohete', estilo: '2d', variante: 'clay'}      // ilustración 2D
```

Morfeo traduce la palabra con su diccionario temático, busca en las bibliotecas, descarga el archivo **una sola vez**
(queda en `~/.morfeo/biblioteca`, compartido por todos tus proyectos) y lo pone como modelo o imagen. Acepta las mismas
posiciones y animaciones que cualquier capa. Si no te gusta el resultado, `indice: 1` elige el siguiente.
Si no hay nada en ese estilo, prueba solo en los otros.

| Estilo | Fuente | Qué hay | Licencia |
|---|---|---|---|
| `3d` | [Kenney](https://kenney.nl) | ~4.500 modelos low-poly: vehículos, comida, muebles, naturaleza, pueblo, fábrica (bandas, máquinas, brazos robot), ciudad industrial y comercial, edificios modulares, trenes, estación espacial… | CC0 |
| `3d` | [Quaternius](https://quaternius.com) | ~1.500 modelos low-poly: animales, dinosaurios, peces, naves y planetas, robots, armas y objetos de rol, interiores de casa, calles, ciudad futurista… | CC0 |
| `3d` | [KayKit](https://kaylousberg.com) | ~900 modelos low-poly: personajes (caballero, mago, esqueletos), calabozo, ciudad y coches, muebles, restaurante, Halloween, base espacial… | CC0 |
| `realista` | [Poly Haven](https://polyhaven.com) | ~500 modelos con texturas: herramientas, industria, tuberías, muebles, plantas, rocas, iluminación… | CC0 |
| `2d` | [Iconify](https://iconify.design) | más de 200 mil íconos e ilustraciones de sets abiertos | MIT, Apache, CC0 o CC BY según el set |
| `3d` (opcional) | [Poly Pizza](https://poly.pizza) | 10 mil+ modelos (incluye Quaternius) con `POLYPIZZA_API_KEY` en `.env` | CC0 o CC-BY |

### Piezas de ingeniería

Para explicar cómo funciona una casa, una ciudad o una consola hacen falta piezas que ninguna biblioteca libre trae.
Morfeo incluye 158 hechas en código; `recurso` las encuentra primero, y también se piden directo con
`{tipo: 'modelo', forma: 'valvula'}`.

| Área | Piezas (`buscar` o `forma`) |
|---|---|
| Plomería | `valvula`, `grifo` (llave de agua, con gota), `tinaco`, `calentador` (boiler), `bomba` (bomba de agua), `alcantarilla`, `codo` |
| Electricidad | `interruptor` (apagador), `enchufe`, `tablero` (centro de carga), `medidor`, `transformador`, `poste`, `bateria`, `turbina`, `torre_electrica`, `aire` (aire acondicionado) |
| Electrónica | `chip` (procesador), `placa` (placa madre), `resistor`, `capacitor`, `led`, `disco_duro`, `tarjeta_grafica`, `disipador`, `ram`, `router`, `servidor`, `fuente_poder` |
| Mecánica | `engrane` (`par: true` para dos que engranan), `tornillo`, `tuerca`, `motor`, `resorte`, `piston` |

Y otras 50 para ciencia, tecnología y ciudad:

| Área | Piezas (`buscar` o `forma`) |
|---|---|
| Ciencia y cuerpo | `atomo`, `molecula`, `adn`, `celula`, `virus`, `cerebro`, `neurona`, `pulmon`, `ojo`, `diente`, `hueso`, `jeringa`, `matraz`, `telescopio`, `iman`, `sol`, `tierra`, `volcan`, `tornado`, `iceberg`, `agujero_negro` |
| Consola y tecnología | `disco` (CD o disco de juego), `usb`, `tarjeta_sd`, `cable_hdmi`, `microfono`, `visor_vr`, `cargador`, `dron` |
| Casa y ciudad | `tanque_gas`, `calentador_solar`, `termostato`, `detector_humo`, `camara_seguridad`, `antena_celular`, `presa`, `torre_enfriamiento` (planta nuclear), `ascensor`, `fusible`, `fibra_optica`, `buzon` |
| Transporte | `autobus`, `helicoptero`, `submarino`, `bicicleta` |
| Escuela y objetos | `lapiz`, `regla`, `dado`, `ancla`, `paraguas` |

Y 73 más de uso general:

| Área | Piezas (`buscar` o `forma`) |
|---|---|
| Música y ropa | `guitarra`, `piano`, `tambor`, `trompeta`, `zapato` (tenis), `camisa` (playera) |
| Animales | `pulpo`, `medusa`, `tortuga`, `pajaro`, `buho` |
| Transporte y deporte | `moto`, `pesa`, `caminadora`, `raqueta`, `silbato`, `golf` |
| Oficina, escuela y casa | `tijeras`, `mapa`, `sobre`, `tetera`, `periodico`, `pasaporte`, `ropero`, `tarjeta` (de crédito), `alcancia`, `grafica` (barras; `valores: [..]`), `calculadora`, `pluma`, `diploma`, `birrete`, `estetoscopio`, `gota` (sangre o agua con `color`), `ramen` |
| Industria y ciudad | `planta_tratamiento`, `refineria`, `pozo_petrolero`, `subestacion`, `fosa_septica`, `tubo_pvc`, `granero`, `parada` (de autobús), `hospital` |
| Naturaleza y espacio | `galaxia`, `cometa`, `lluvia`, `fosil`, `wifi`, `huella`, `telarana`, `arbol_navidad`, `lago`, `burbuja`, `confeti` |
| Cuerpo, deporte y tecnología | `musculo`, `doctor`, `bicicleta_estatica`, `codigo` (ventana de editor), `registro` (sanitario, en corte), `cable_submarino` |
| Videojuegos y casa | `control` (mando, joystick), `consola`, `cartucho`, `audifonos`, `cronometro`, `termometro`, `pincel`, `cartera`, `caja_fuerte`, `pastilla`, `fuegos_artificiales`, `etiqueta` |
| Figuras de videojuegos | `comecocos` (pac-man), `fantasma_arcade` (de colores; `opciones: {asustado: true}`), `punto_poder`, `cereza`, `tetromino` (`opciones: {tipo: 'T'}`: I, O, T, L, J, S, Z), `invasor` (space invaders), `nave_arcade`, `hongo`, `bloque_pregunta`, `tubo_verde`, `moneda_juego`, `corazon_pixel` (vidas), `espada_pixel`, `pocion`, `maquinita` (arcade), `portatil` (game boy), `joystick_arcade`, `trofeo_pixel` (logros). Formas genéricas al estilo arcade |
| Banderas | `bandera`: ondea en su asta. `buscar: 'bandera de japón'` elige el país solo; `opciones: {pais: 'jp'}` lo fija. 27 países (ver la capa [`bandera`](./capas#juegos-documentos-y-banderas)) |
| Cuerpo humano | `cuerpo`: rayos X con esqueleto, corazón que late y pulmones que respiran. `opciones: {resaltar: 'corazon' \| 'pulmones' \| 'cerebro' \| 'huesos' \| 'estomago' \| 'musculos', correr: true, latidos: 150}` |

Varias se mueven solas: giran el engrane, la turbina, el eje del motor y los ventiladores; gotea el grifo; parpadean
el router y el servidor. `color` cambia el color principal y `velocidad` el ritmo. Opciones propias: `nivel` (0 a 1)
en `bateria`, `botado: true` en `tablero`, `encendido: false` en `interruptor` y `led`.

Para elegir biblioteca, `fuente: 'kenney' | 'kenney-mas' | 'quaternius' | 'kaykit' | 'polyhaven' | 'morfeo'`. En la terminal: `npx morfeo recursos buscar "dinosaurio" --fuente quaternius`.

### Variantes 2D

Toda una línea gráfica para el video: `color` (por defecto), `clay`, `glass`, `kawaii`, `retro`, `pastel`, `sticker`,
`skeuo`, `plush`, `anime`, `luxe`, `chrome`, `liquid`, `bauhaus`, `brutal`, `gothic`, `plano` (ilustración plana con
muchísimos animales y objetos) y `linea` (íconos de un color, que se pintan con `color`).

### Si no lo encuentra

- Primero prueba el mismo estilo con otra línea gráfica (`2d glass` → `2d color` → … → `2d plano`), y después los
  otros estilos (`3d`, `realista`). La terminal dice qué usó: `"tiburón" no está en 2d glass; uso 2d plano`.
- Si no está en ninguna biblioteca, avisa y omite esa capa: el video se hace igual.
- Los modelos externos planos (un control, un libro) se levantan hacia la cámara, y si tienen partes sueltas largas
  (un cable) el encuadre se centra en el objeto. Para un `.glb` tuyo, usa `levantar: true` en la capa `modelo`.

### Buscar desde la terminal

```bash
npx morfeo recursos temas                          # el diccionario por temática
npx morfeo recursos buscar "tubería" --3d
npx morfeo recursos buscar "silla" --realista
npx morfeo recursos buscar "cohete" --2d --variante kawaii
```

El diccionario tiene cientos de términos en 19 temas: objetos, hogar, construcción, ciudad, transporte, naturaleza,
océano, animales, comida, dinero, tecnología, espacio, cuerpo, escuela, deporte, misterio, juegos y fiestas.
Una palabra que no está se busca tal cual; también puedes escribirla en inglés (`buscar: 'barrel'`).

### Créditos

Cada render escribe `salida/creditos.md` y agrega los créditos a `salida/resumen.json`. Las licencias CC BY piden
mencionar al autor: copia esas líneas a la descripción del video. Poly Haven pide un "Powered by Poly Haven".

## Objetos 3D incluidos

Hechos en código con Three.js, sin descargas:

```js
{tipo: 'modelo', forma: 'trofeo', ancho: 500, girar3d: [0, 45, 0]}
```

`corazon`, `estrella`, `rayo`, `diamante`, `trofeo`, `cohete`, `foco`, `reloj`, `planeta`, `arbol`, `nube`, `regalo`,
`llave`, `candado`, `casa`, `libro`, `globo`, `medalla`, `escudo`, `pin`, más `moneda`, `billete`, `lingote`, `cubo`
y `esfera` (estas cinco forman pilas con `cantidad` y `crecer`).

### 251 piezas a tamaño real

Hay un catálogo hecho en código, cada pieza con su versión 3D y 2D y su medida real:

| Tema | Ejemplos |
|---|---|
| Videojuegos y cómputo (36) | `gabinete`, `silla_gamer`, `volante_juego`, `cofre`, `espada`, `bomba_juego` |
| Autos y mecánica (35) | `monoplaza`, `deportivo`, `auto_clasico`, `motor_v8`, `bujia`, `semaforo_salida` |
| Casa (45) | `sofa`, `escritorio`, `candil`, `refrigerador`, `cafetera`, `regadera` |
| Salud, laboratorio y comida (50) | `corazon_humano`, `craneo`, `microscopio`, `silla_ruedas`, `aguacate` |
| Deportes (25) | `balon_futbol`, `porteria`, `guantes_box`, `bicicleta_ruta`, `patineta` |
| Fiestas y estaciones (30) | `pastel`, `pinata`, `ofrenda`, `nacimiento`, `muneco_nieve` |
| Animales y monstruos (30) | `koala`, `mariposa`, `escorpion`, `momia`, `minotauro` |

<figure><img src="/img/v7-piezas.jpg" alt="Piezas del catálogo de distintos temas" loading="lazy" style="width:100%;border-radius:12px"></figure>

Los objetos van **dentro del lugar**, apoyados y a su tamaño, no encimados sobre el video:

```js
{say: 'Su primera consola llegó en una caja.', ambiente: 'sala', objeto: {forma: 'consola', junto: ['control', 'cartucho']}}
{say: 'Así era su cuarto.', ambiente: {nombre: 'cuarto-gamer', piezas: [{tipo: 'silla_gamer', x: -1, z: 0.3, rot: 30}]}}
```

- Una capa `modelo` en una escena con lugar 3D también se apoya sola. `flotante: true` la deja encima del cuadro.
- Se quedan quietos. Giran solo con `girar: true`.
- `dibujo: true` en una capa `modelo` da la misma pieza dibujada en 2D.
- Búscalas por como las llamas: `npx morfeo capacidades buscar "carro de carreras"`.

### Construcción

Para videos de plomería, obra o "cómo funciona por dentro":

```js
{tipo: 'modelo', forma: 'tuberia', agua: true, material: 'vidrio',
	puntos: [[-1.7, 1.2, 0], [-1.7, -0.4, 0], [-0.7, -0.9, 0], [0.3, -0.4, 0], [0.3, 0.3, 0], [1.8, 0.3, 0]]}
```

| Forma | Opciones |
|---|---|
| `tuberia` | `puntos` (codos redondeados), `radio`, `material` (`pvc`, `cobre`, `acero`, `vidrio`), `agua` (gotas que fluyen), `velocidad`, `colorAgua` |
| `muro` | `columnas`, `filas`, `colorLadrillo`, `colorMezcla` |
| `viga` | `largo`, `vertical`: viga de acero en I |
| `columna`, `escalera` (`escalones`), `losa`, `tanque` | — |
| `suelo` | `capas: [[color, alto], ...]`: corte de terreno (pasto, tierra, roca) |

Para escenas completas de Blender, ver [3D](./3d).

## Dinero y mano {#piezas-nuevas}

- `pila_dinero`: una moneda que se duplica hasta torres de fajos, con billetes cayendo (`ritmo`, `max`).
- `mano`: mano abierta; con `rayos: true` la piel se vuelve transparente y los huesos brillan; `cerrar: 'bucle'` la
  abre y la cierra; `resaltar` (un dedo, 0 a 4, o `'muneca'`).

```js
{say: 'Si ahorras un peso que se duplica cada día…', ambiente: 'estudio', objeto: 'pila_dinero'}
{say: 'Así se ven los huesos de tu mano.', ambiente: 'estudio', objeto: {forma: 'mano', opciones: {rayos: true}}}
```

## Objetos gastados o rotos {#objetos-nuevos-usados-o-rotos}

```js
{say: 'Así quedó la tele.', objeto: {forma: 'tele', estado: 'roto'}}
{say: 'Y el celular se cayó.', objeto: {forma: 'celular', romper: {en: 'cayó', tipo: 'estrellar'}}}
```

Estados: `nuevo`, `usado`, `gastado`, `sucio`, `oxidado`, `quemado`, `maltratado`, `roto`, `destrozado`. Golpes:
`estrellar`, `romper`, `aplastar`, `choque`, `explotar`, `caer`, `quemar` (con pedazos, chispas, humo y su sonido).
Sirve con cualquier objeto: piezas de Morfeo, modelos de la biblioteca, tus piezas y, en tus mundos, envolviendo lo que
sea con `<Desgaste>` (un coche que choca, una pantalla que se estrella).

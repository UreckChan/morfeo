# Morfeo

**Videos verticales animados desde código.** Escribes las escenas; Morfeo pone la voz, la música, los efectos,
los subtítulos, las animaciones y la miniatura. Para YouTube Shorts, TikTok y Reels.

**Documentación: [morfeo.ureck.dev](https://morfeo.ureck.dev/)** · **[Invítame un café](https://buymeacoffee.com/ureck)**

Morfeo es gratis. Si te ahorra horas de edición, puedes apoyarlo en [buymeacoffee.com/ureck](https://buymeacoffee.com/ureck).

![Estilos de Morfeo](docs/public/img/galeria.jpg)

<sub>Estilos: `datos-curiosos`, `explicativo`, `documental`, `mesa`, `historia`, `serie`, `infografia`, `3d`.</sub>

![Objetos 2D y 3D](docs/public/img/objetos.jpg)

![Escenarios](docs/public/img/escenarios.jpg)

## Qué hace

- **20 estilos**, y puedes crear los tuyos:
  - datos curiosos, tutoriales y documentales;
  - historias de misterio;
  - objetos 3D sobre una mesa;
  - series con personaje y "¡comenta!";
  - infografías;
  - escenas 3D de Blender con recorrido de cámara.
- **Motor de capas:** imágenes, texto, contadores, tarjetas, teléfonos, medidores, votaciones, noticieros, chats,
  personajes con poses, modelos 3D y tus propios componentes de React. Todo aparece justo en la palabra que dice la voz.
- **Objetos 2D y 3D:** escribe `buscar: 'tubería'` y Morfeo trae el objeto de bibliotecas libres (Kenney, Poly Haven,
  Iconify), en 3D low-poly, realista o 2D en 17 estilos, con diccionario temático en español. Además, objetos y piezas
  de construcción hechos en código (tuberías con agua, muros, vigas…).
- **59 lugares 3D vivos:** cuartos, tiendas, calles, paisajes, canchas, auditorios, restaurante, obra, hospital,
  fábrica, avión, metro, al volante, mapa en relieve con datos, calles desde arriba, edificios en corte y set de TV.
  `ambiente: 'auto'` elige el lugar de cada escena por lo que dice la voz.
- **Que se vea pasar:** cuando la voz dice «gol» sale la jugada y el balón entra en esa palabra; cuando dice «prepara»
  o «cobra», la persona lo hace; cuando dice qué hay dentro de algo, el objeto se abre y la pieza brilla.
- **Escenarios ilustrados:** bosque, cuarto, departamento, túnel y pasillo animados.
- **Voces:**
  - Kokoro, gratis y en tu computadora, con más de 50 voces y mezclas;
  - ElevenLabs u OpenAI con tu cuenta;
  - tu propia grabación, o cualquier servicio que conectes.
- **Música:** 7 estilos generados sin derechos de autor, o tu propia pista. Baja sola cuando habla la voz.
- **Guiones e imágenes con IA:** `npx morfeo guion "tema"` escribe el video completo con Claude, y
  `generar: 'un oso pardo'` dibuja con IA. Todo queda en caché para no pagar dos veces.
- **Subtítulos:** karaoke, en bloque, palabra por palabra o estilo TikTok. Con Whisper quedan sincronizados con la voz.
- **Motor propio:** sin Remotion, 0 avisos de `npm audit`, usa la mejor tarjeta gráfica de tu computadora y guarda
  cada escena: volver a renderizar sin cambios tarda segundos. Niveles `rapido`, `normal`, `detallado`, `cine` y
  `ultra` (trazado de rayos, como Blender).

## Empezar

Necesitas Node.js 22 o más nuevo.

```bash
npx morfeo nuevo mi-canal
cd mi-canal
npm install
npx morfeo instalar
npx morfeo render
```

`npx morfeo instalar` se corre una sola vez por computadora:

- busca Python y, si falta, ofrece instalarlo;
- descarga las voces (~340 MB) y el navegador de render;
- pregunta si quieres Whisper para subtítulos exactos.

`npx morfeo doctor` te dice qué falta.

## Un video

```js
// guiones/cachalote.mjs
export default {
	estilo: 'documental',
	voice: 'em_alex',
	music: 'ballad',
	scenes: [
		{say: '¿Sabías que las orcas le tienen miedo a un solo animal?', capas: [
			{tipo: 'imagen', src: 'cachalote.png', ancho: 700, entrada: 'deslizar-der', flotar: true},
			{tipo: 'chip', texto: '×5', x: 760, y: 1260, en: 'animal', sonido: 'pop'},
		]},
		{type: 'dato', say: 'Baja a más de dos mil metros.', show: 'Baja a más de 2.000 metros.', valor: 2000, sufijo: ' m'},
		{type: 'cta'},
	],
};
```

```bash
npx morfeo render cachalote
```

## Más

- **[Historial de versiones](https://morfeo.ureck.dev/historial):** qué trae cada versión.
- **[Documentación](https://morfeo.ureck.dev/):** estilos, escenas, capas, animaciones, HUD, personajes, 3D, voces, música, guiones y la API para usarlo desde código.
- **[Ejemplos](ejemplos):** los 8 videos de la galería, listos para renderizar. Entra a `ejemplos/`, corre `npm install` y luego `npx morfeo render`.
- **¿Algo falla o tienes una idea?** [Abre un issue](../../issues/new/choose).

## Comandos

| Comando | Qué hace |
|---|---|
| `morfeo nuevo <carpeta>` | Crea un proyecto con videos de ejemplo |
| `morfeo instalar` / `doctor` | Prepara o revisa la computadora |
| `morfeo lista` | Videos del proyecto y cuáles ya están hechos |
| `morfeo render [id...]` | Genera los que faltan (`--todos`, `--escenas 3-4`, `--nivel detallado\|ultra`) |
| `morfeo animatica <id>` / `previa <id>` | Versión chica para revisar tomas, o las dos primeras escenas |
| `morfeo studio` | Editor en el navegador para ver y ajustar en vivo |
| `morfeo guion "tema"` | Claude escribe un video (`--estilo serie`, `--imagenes`, `--desde guion.txt`) |
| `morfeo estilos` | Lista los estilos visuales |
| `morfeo recursos buscar "x"` | Busca un objeto 2D/3D (`--3d`, `--realista`, `--2d --variante clay`) |

## Licencia

Puedes usar Morfeo gratis para crear videos, incluidos los comerciales, y los videos son tuyos. El código de Morfeo es
propiedad de Uriel Gómez: no se permite copiarlo, modificarlo ni redistribuirlo. Desde la 4.0 Morfeo renderiza con su
propio motor: ya no depende de Remotion ni de su licencia. Créditos del software y los recursos libres que usa:
[morfeo.ureck.dev/creditos](https://morfeo.ureck.dev/creditos). Detalles en [LICENSE](LICENSE).

---
description: 'Videos largos y horizontales con Morfeo: 1920×1080, capítulos con su tarjeta, 11 fórmulas, retomar un render cortado, resolución 2K y 4K, y shorts verticales sacados del mismo video sin volver a pagar la voz.'
---

# Videos largos, horizontales y sus shorts

Sin decir nada, Morfeo hace videos **verticales y cortos**. Desde la 7.0 también hace horizontales de varios minutos, con todos
los estilos, lugares, personajes y capas.

```js
export default {
	title: 'Cómo funciona una consola',
	formato: 'horizontal',
	scenes: [{say: '¿Qué pasa cuando aprietas el botón?', ambiente: 'sala'}],
};
```

| | Vertical | Horizontal |
|---|---|---|
| Tamaño | 1080×1920 | 1920×1080 |
| Cuadros por segundo | 60 | 30 |
| Cómo se pide | nada: es lo normal | `formato: 'horizontal'` |

En los dos puedes cambiar los cuadros con `fps: 30` o `fps: 60` en el video, o para todo el proyecto en
[`render.fps`](/referencia/config).

<figure><img src="/img/v7-horizontal.jpg" alt="Láminas de videos horizontales en varios estilos" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Los mismos estilos, compuestos a lo ancho</figcaption></figure>

## Full HD, 2K y 4K

Todo sale en Full HD. Si necesitas más, lo pides por video o al renderizar. El guion se escribe igual: no cambia ninguna medida.

```js
resolucion: '4k'   // '1080p' (normal), '2k' o '4k'
```

```bash
npx morfeo render mi-video --2k
npx morfeo render mi-video --4k
```

| | Vertical | Horizontal |
|---|---|---|
| `1080p` | 1080×1920 | 1920×1080 |
| `2k` | 1440×2560 | 2560×1440 |
| `4k` | 2160×3840 | 3840×2160 |

4K tarda más y pesa más. Aprueba primero las tomas con `npx morfeo animatica <id>`.

## Capítulos

Un video de varios minutos se escribe por capítulos. Cada uno pone su tarjeta al entrar, un respiro al cerrar y su marca de
tiempo en la descripción.

```js
export default {
	title: 'La consola que casi quiebra a su empresa',
	formato: 'horizontal',
	formula: 'documental',
	fuentes: ['https://…'],
	capitulos: [
		{titulo: 'La promesa', scenes: [{say: '…'}, {say: '…'}]},
		{titulo: 'El error', musica: 'suspenso', scenes: [{say: '…'}]},
		{titulo: 'Lo que quedó', scenes: [{say: '…'}, {type: 'cta'}]},
	],
};
```

Para no empezar en blanco hay 11 fórmulas largas (documental, historia en actos, top extendido, caso de misterio, biografía,
cómo funciona, qué pasa cuando…):

```bash
npx morfeo formulas
npx morfeo nuevo-video mi-video --formato horizontal --formula como-funciona
```

`barraCapitulos: true` agrega una barra de avance arriba.

## Colocar cosas a lo ancho

Usa zonas con nombre. Sirven en los dos formatos:

```js
capas: [{tipo: 'contador', a: 1500, zona: 'derecha'}]
```

En tus componentes usa `W`, `H` y `segun(vertical, horizontal)` de `morfeo/kit` en vez de escribir 1080 o 1920.

## Renderizar un largo

Antes de empezar, Morfeo te dice cuánto va a tardar, cuánto va a pesar y cuántos caracteres de voz de pago usaría.

```bash
npx morfeo animatica mi-video              # todo chico y con voz gratis
npx morfeo render mi-video --capitulo 2    # solo ese capítulo
npx morfeo render mi-video                 # completo
npx morfeo render mi-video --continuar     # si se cortó, sigue donde iba
```

Cambiar la voz de un capítulo no rehace los demás. En `salida/` queda el `.mp4`, la miniatura, la descripción con capítulos (y
pausas sugeridas para anuncios desde los 8 minutos) y los subtítulos en `.srt` y `.vtt`.

## Shorts del mismo video

```bash
npx morfeo shorts mi-video --proponer   # tramos que se entienden solos
npx morfeo shorts mi-video              # hace los que estén en el guion
```

```js
shorts: [
	{escenas: [12, 18], titulo: 'Por qué se apaga sola', gancho: '¿Tu compu se apaga sola? Mira esto.'},
	{capitulo: 3},
],
```

Salen verticales a 60 cuadros con la **misma voz**: si usas voz de pago, solo cuestan el gancho y el cierre. Si algo no cabe en
vertical, cámbialo solo ahí con `vertical: {capas: […]}` en la escena. En [Morfeo Estudio](/guia/editor), Mayús + clic en dos
escenas marca un short.

## Al revés: varios shorts en un largo

```bash
npx morfeo unir short-a short-b short-c --nombre recopilacion
```

Arma un guion horizontal con un capítulo por short. Agrégale una apertura y frases de paso.

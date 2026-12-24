---
description: 'Morfeo estudio: edita tu video en el navegador. Cambia la música de fondo, mueve o reescribe textos, genera el audio y renderiza sin tocar el guion.'
---

# Editar en el navegador

<Pide guia="editor" />

```bash
npx morfeo studio mi-video
```

Abre tu video en el navegador para hacerle los últimos retoques: cambiar la música, mover un texto, corregir una
palabra y renderizar. Todo corre en tu computadora.

<figure><img src="/img/v58-estudio-textos.jpg" alt="Morfeo estudio: el video al centro con un rótulo elegido, sus opciones a la derecha y la línea de tiempo con escenas, voz y música abajo" loading="lazy" style="width:100%;border-radius:12px"><figcaption>El video al centro, lo que puedes cambiar a la derecha y la línea de tiempo abajo</figcaption></figure>

Si el video todavía no tiene audio, el estudio te ofrece generarlo con la voz de borrador, que es gratis. Desde el menú
de arriba cambias a otro video del proyecto.

## Música

<figure><img src="/img/v58-estudio-musica.jpg" alt="Pestaña de música de Morfeo estudio, con los estilos generados, una canción propia y los controles de volumen" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Una canción propia que entra después del arranque y se va antes del final</figcaption></figure>

- **Elige** una de las generadas, **agrega una canción tuya** (mp3, wav, flac u ogg) o deja el video sin música. Tu
  canción se copia a la carpeta `musica/` del proyecto. Usa solo música que tengas derecho a publicar.
- **Muévela** arrastrando el bloque en la línea de tiempo.
- **Recórtala** jalando sus orillas: entra y sale con un fundido.
- **Parte de la canción**: desde qué segundo suena tu archivo.
- **Volumen** de todo el video, o **desde la escena** en la que estás.

Al soltar, la mezcla se rehace sola con la voz que ya estaba hecha.

## Textos

Haz clic en un texto del video y arrástralo. En la pestaña Textos puedes escribir su posición exacta y cambiar lo que
dice; las palabras entre `*asteriscos*` salen resaltadas.

| Texto | Mover | Reescribir |
|---|---|---|
| Rótulo | Sí | Sí |
| Capas | Sí | Las que son de texto |
| Título | Sí | En el guion |
| Subtítulos, cabecera y serie | Sí, en todo el video | En el guion |

**Dejarlo como en el guion** quita el cambio de ese texto. Los letreros que son parte de un lugar 3D no se mueven desde
aquí.

## Voz

Genera la voz final o la de borrador. Si tu voz es de un servicio de pago (ElevenLabs, OpenAI), el estudio te dice
cuántos caracteres va a usar y espera tu confirmación. Cambiar la música nunca gasta: mientras no exista la voz final,
la mezcla usa la de borrador.

## Renderizar

El botón **Renderizar** saca el mismo MP4 que `npx morfeo render`, con su avance y la opción de cancelar. Si después
cambias solo la música, las escenas ya dibujadas se reutilizan.

## Dónde quedan los cambios

Se guardan solos en `ajustes/<id>.json`, encima del guion, y tu guion no se modifica. `render`, `animatica` y `revisar`
también los usan. Para quitarlos todos, borra ese archivo.

Cada ajuste de una escena va con su frase: si cambias el orden del guion, la sigue. Si cambias la frase, ese ajuste deja
de aplicarse.

```json
{
	"musica": {"fuente": "musica/Mi canción.wav", "desde": 1.2, "hasta": 5.4},
	"escenas": {
		"0": {"dice": "El mar guarda un secreto enorme.", "rotulo": {"mover": [0, 880]}}
	}
}
```

Las posiciones van en píxeles del video (1080×1920), contadas desde su lugar original.

## Teclado

| Tecla | Qué hace |
|---|---|
| Espacio | Reproducir o pausar |
| Flechas | Mueven el texto elegido 10 px (50 con Shift) |
| Esc | Suelta el texto elegido |
| Ctrl o Cmd + Z | Deshacer |

## Opciones

```bash
npx morfeo studio                        # abre el primer video del proyecto
npx morfeo studio mi-video --puerto 4000
npx morfeo studio mi-video --sin-abrir   # solo muestra la dirección
```

Para cerrarlo, presiona Ctrl + C en la terminal.

---
description: 'Custom React components for Morfeo: tailor-made scenes in 2D (SVG) or 3D (Three.js) that react to the voice.'
---

# React components

<Pide guia="componentes" />

When something doesn't fit into layers, write it in React. In `morfeo.config.mjs`:

```js
componentes: {Barras: './escenas/Barras.tsx'},
```

```tsx
// escenas/Barras.tsx
import React from 'react';

export default function Barras({t, valores = [3, 7, 12], tema}: {t: number; valores?: number[]; tema: any}) {
	const max = Math.max(...valores);
	return (
		<div style={{display: 'flex', alignItems: 'flex-end', gap: 40, height: 520}}>
			{valores.map((v, i) => {
				const k = Math.min(1, Math.max(0, (t - i * 0.25) / 0.6));
				return <div key={i} style={{width: 150, height: (v / max) * 500 * k, background: tema.colores.acento, borderRadius: 16}} />;
			})}
		</div>
	);
}
```

Use it as a layer:

```js
{tipo: 'componente', nombre: 'Barras', props: {valores: [2, 5, 13]}, en: 'interés', x: 540, y: 1050}
```

## What your component receives {#lo-que-recibe-tu-componente}

| Prop | What it is |
|---|---|
| `t` | Seconds since the layer appeared |
| `dur` | Duration of the scene |
| `palabras` | The scene's `[word, start, end]` list |
| `cuando('palabra')` | The second (relative to `t`) when that word is said |
| `tema` | The style's colors and fonts |
| your `props` | Whatever you put in `props` |

::: warning Animate with `t`
Everything must depend on `t`, never on timers or CSS animations: each frame of the video is drawn separately.
:::

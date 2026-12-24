<script setup lang="ts">
// Lo más importante de una generación, cada punto con enlace a su guía.
import {useIdioma} from './idioma';
import {conCodigo} from './versiones';
import type {Punto} from './generaciones';

defineProps<{puntos: Punto[]}>();
const {ir, ingles} = useIdioma();
const L = (x: {es: string; en: string}) => (ingles() ? x.en : x.es);
</script>

<template>
	<ul class="puntos">
		<li v-for="p in puntos" :key="p.titulo.es">
			<a :href="p.ruta ? ir(p.ruta) : undefined">
				<b>{{ L(p.titulo) }}</b>
				<span v-html="conCodigo(L(p.texto))" />
			</a>
		</li>
	</ul>
</template>

<style scoped>
.puntos {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
	gap: 10px;
	list-style: none;
	margin: 22px 0 0 !important;
	padding: 0 !important;
}
.puntos li {
	margin: 0 !important;
}
.puntos a {
	display: grid;
	align-content: start;
	gap: 4px;
	height: 100%;
	padding: 14px 16px;
	border-radius: 14px;
	background: var(--m-panel);
	box-shadow: 0 0 0 1px var(--m-linea);
	color: inherit !important;
	text-decoration: none !important;
	transition: box-shadow 0.15s;
}
.puntos a:hover {
	box-shadow: 0 0 0 1.5px var(--m-acento);
}
.puntos b {
	font-size: 15px;
	line-height: 1.35;
	color: var(--m-tinta);
}
.puntos span {
	font-size: 14px;
	line-height: 1.5;
	color: var(--m-tenue);
}
.puntos :deep(code) {
	font-size: 0.9em;
}
</style>

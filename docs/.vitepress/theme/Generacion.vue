<script setup lang="ts">
// Cabecera de /versiones/<n>: lo más importante y el índice de sus versiones.
import {computed} from 'vue';
import {useIdioma} from './idioma';
import {VERSIONES, ancla} from './versiones';
import {GENERACIONES} from './generaciones';
import Puntos from './Puntos.vue';

const props = defineProps<{n: string}>();
const {t, ir, ingles} = useIdioma();
const g = computed(() => GENERACIONES.find((x) => x.n === props.n)!);
const lista = computed(() => VERSIONES.filter((x) => x.v.split('.')[0] === props.n));
</script>

<template>
	<div class="generacion">
		<p class="lema">{{ ingles() ? g.lema.en : g.lema.es }}</p>
		<Puntos :puntos="g.puntos" />
		<nav class="saltos" :aria-label="t('Versiones')">
			<a v-for="x in lista" :key="x.v" :href="`#${ancla(x.v)}`" :class="x.tipo">{{ x.v }}</a>
			<a :href="ir('/historial')" class="todas">{{ t('Todas las generaciones') }}</a>
		</nav>
	</div>
</template>

<style scoped>
.lema {
	font-size: 18px;
	line-height: 1.55;
	color: var(--m-tenue);
	max-width: 60ch;
}
.saltos {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	margin: 24px 0 0;
}
.saltos a {
	padding: 5px 11px;
	border-radius: 9px;
	font-family: var(--m-mono);
	font-size: 13.5px;
	font-weight: 600;
	color: var(--m-tinta);
	background: var(--m-hover);
	text-decoration: none;
}
.saltos a.arreglo {
	font-weight: 400;
	color: var(--m-tenue);
}
.saltos a:hover {
	color: var(--m-acento);
}
.saltos .todas {
	font-family: inherit;
	background: none;
	color: var(--m-acento);
}
</style>

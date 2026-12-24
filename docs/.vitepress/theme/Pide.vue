<script setup lang="ts">
// Abre cada guía: de qué va en palabras comunes y qué decirle a tu IA. Los textos viven en mensajes.ts.
import {computed} from 'vue';
import {useIdioma} from './idioma';
import {GUIAS} from './mensajes';
import Copiar from './Copiar.vue';

const props = defineProps<{guia: string}>();
const {t, ir, ingles} = useIdioma();
const g = computed(() => GUIAS[props.guia]);
const L = (x: {es: string; en: string}) => (ingles() ? x.en : x.es);
</script>

<template>
	<div class="pide">
		<p class="que">{{ L(g.que) }}</p>
		<p class="titulo">{{ t('Dile a tu IA') }}</p>
		<div class="lista"><Copiar v-for="p in g.pide" :key="p.es" :texto="L(p)" /></div>
		<p class="pie">{{ t('Si usas una IA, con esto basta: ella lee el resto de la página. Lo que sigue es el detalle para escribirlo tú.') }} <a :href="ir('/guia/prompts')">{{ t('Más mensajes') }}</a></p>
	</div>
</template>

<style scoped>
.pide {
	margin: 20px 0 36px;
}
.que {
	margin: 0 0 20px !important;
	font-size: 18px;
	line-height: 1.6 !important;
}
.titulo {
	margin: 0 0 10px !important;
	font-family: var(--m-display);
	font-weight: 700;
	font-size: 17px;
}
.lista {
	display: grid;
	gap: 10px;
}
.pie {
	margin: 14px 0 0 !important;
	font-size: 14px;
	color: var(--m-tenue);
}
</style>

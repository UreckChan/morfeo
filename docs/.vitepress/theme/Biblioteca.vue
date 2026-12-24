<script setup lang="ts">
// Todos los mensajes para tu IA, por lo que quieres lograr. Con `grupo`: solo ese.
import {computed} from 'vue';
import {useIdioma} from './idioma';
import {BIBLIOTECA} from './mensajes';
import Copiar from './Copiar.vue';

const props = defineProps<{grupo?: string}>();
const {ingles} = useIdioma();
const L = (x: {es: string; en: string}) => (ingles() ? x.en : x.es);
const g = computed(() => BIBLIOTECA.find((x) => x.id === props.grupo)!);
</script>

<template>
	<div class="grupo">
		<p class="nota">{{ L(g.nota) }}</p>
		<div v-for="m in g.mensajes" :key="m.titulo.es" class="uno">
			<h3>{{ L(m.titulo) }}</h3>
			<Copiar :texto="L(m.texto)" />
		</div>
	</div>
</template>

<style scoped>
.nota {
	margin: 8px 0 0;
	color: var(--m-tenue);
}
.uno h3 {
	margin: 22px 0 8px;
	font-size: 17px;
}
</style>

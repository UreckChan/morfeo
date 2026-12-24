<script setup lang="ts">
// Un mensaje para tu IA con su botón de copiar. Lo que va [entre corchetes] se resalta: es lo que se cambia.
import {computed, ref} from 'vue';
import {useIdioma} from './idioma';
import Icono from './Icono.vue';

const props = defineProps<{texto: string}>();
const {t} = useIdioma();
const copiado = ref(false);
const partes = computed(() => props.texto.split(/(\[[^\]]+\])/));
async function copiar() {
	try {
		await navigator.clipboard.writeText(props.texto);
		copiado.value = true;
		setTimeout(() => (copiado.value = false), 1800);
	} catch {}
}
</script>

<template>
	<div class="mensaje">
		<p><template v-for="(p, i) in partes" :key="i"><mark v-if="i % 2">{{ p }}</mark><template v-else>{{ p }}</template></template></p>
		<button type="button" :class="{listo: copiado}" @click="copiar">
			<Icono :nombre="copiado ? 'listo' : 'copiar'" /><span aria-live="polite">{{ copiado ? t('Copiado') : t('Copiar') }}</span>
		</button>
	</div>
</template>

<style scoped>
.mensaje {
	display: flex;
	flex-wrap: wrap;
	align-items: flex-end;
	justify-content: space-between;
	gap: 10px 16px;
	padding: 14px 14px 14px 18px;
	border-radius: 16px 16px 16px 4px;
	background: var(--m-panel);
	box-shadow: 0 0 0 1px var(--m-linea-fuerte);
}
p {
	flex: 1 1 220px;
	margin: 0 !important;
	white-space: pre-line;
	font-size: 15.5px;
	line-height: 1.55 !important;
	color: var(--m-tinta);
	overflow-wrap: anywhere;
}
mark {
	padding: 1px 5px;
	border-radius: 5px;
	background: color-mix(in srgb, var(--m-acento) 20%, transparent);
	color: inherit;
}
button {
	display: inline-flex;
	align-items: center;
	gap: 7px;
	min-height: 40px;
	margin-left: auto;
	padding: 0 14px;
	border-radius: 10px;
	font-size: 14px;
	font-weight: 600;
	color: var(--m-tinta);
	background: var(--m-hover);
	transition: background 0.15s;
}
button:hover,
button.listo {
	background: var(--m-amarillo);
	color: #0b0b0f;
}
button:focus-visible {
	outline: 2px solid var(--m-acento);
	outline-offset: 2px;
}
</style>

<script setup lang="ts">
import {useIdioma} from './idioma';
import {ancla, conCodigo, fechaCorta, paginaDe, type Version} from './versiones';

defineProps<{x: Version; actual?: boolean; resumen?: boolean}>();
const {t, ir, ingles} = useIdioma();
</script>

<template>
	<li class="version" :class="x.tipo">
		<a :href="ir(`${paginaDe(x.v)}#${ancla(x.v)}`)">
			<span class="num">{{ x.v }}</span>
			<span class="cuerpo">
				<span class="titulo" v-html="conCodigo(x.titulo)" />
				<span v-if="resumen" class="resumen" v-html="conCodigo(x.resumen)" />
				<span class="fecha">{{ fechaCorta(x.fecha, ingles()) }}<template v-if="actual"> · {{ t('Actual') }}</template><template v-else-if="x.tipo === 'arreglo'"> · {{ t('Arreglos') }}</template></span>
			</span>
		</a>
	</li>
</template>

<style scoped>
.version {
	margin: 0 !important;
}
.version + .version {
	border-top: 1px solid var(--m-linea);
}
a {
	display: grid;
	grid-template-columns: 58px 1fr;
	gap: 14px;
	padding: 13px 10px;
	border-radius: 10px;
	color: inherit !important;
	text-decoration: none !important;
}
a:hover {
	background: var(--m-hover);
}
.num {
	font-family: var(--m-mono);
	font-weight: 600;
	font-size: 14.5px;
	line-height: 1.5;
	color: var(--m-acento);
}
.arreglo .num {
	color: var(--m-tenue);
}
.cuerpo {
	display: grid;
	gap: 3px;
	min-width: 0;
}
.titulo {
	font-weight: 600;
	font-size: 15.5px;
	line-height: 1.4;
	color: var(--m-tinta);
}
.arreglo .titulo {
	font-weight: 500;
}
.resumen {
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 3;
	overflow: hidden;
	font-size: 14px;
	line-height: 1.55;
	color: var(--m-tenue);
}
.fecha {
	font-size: 13px;
	color: var(--m-tenue);
}
.cuerpo :deep(code) {
	font-family: var(--m-mono);
	font-size: 0.88em;
	padding: 1px 5px;
	border-radius: 5px;
	background: var(--m-hover);
	color: var(--m-tinta);
	overflow-wrap: anywhere;
}
</style>

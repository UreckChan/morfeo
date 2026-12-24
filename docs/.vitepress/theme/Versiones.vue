<script setup lang="ts">
// Con `limite`: la lista corta de la portada. Sin él: la página /historial, por generaciones, con buscador.
import {computed, ref} from 'vue';
import {withBase} from 'vitepress';
import {useIdioma} from './idioma';
import {VERSIONES, ancla, fechaCorta, paginaDe} from './versiones';
import {VERSIONES_EN} from './versiones-en';
import {GENERACIONES} from './generaciones';
import FilaVersion from './FilaVersion.vue';
import Puntos from './Puntos.vue';

const props = defineProps<{limite?: number}>();
const {t, ir, ingles} = useIdioma();
const todas = computed(() => VERSIONES.map((x) => (ingles() ? {...x, ...VERSIONES_EN[x.v]} : x)));
const L = (x: {es: string; en: string}) => (ingles() ? x.en : x.es);
const de = (n: string) => todas.value.filter((x) => x.v.split('.')[0] === n);
const rango = (n: string) => {
	const l = de(n);
	const [a, b] = [fechaCorta(l[l.length - 1].fecha, ingles()), fechaCorta(l[0].fecha, ingles())];
	return a === b ? a : `${a} – ${b}`;
};

const busca = ref('');
const tipo = ref('');
const TIPOS = [
	{id: '', nombre: 'Por generación'},
	{id: 'novedad', nombre: 'Solo novedades'},
	{id: 'arreglo', nombre: 'Solo arreglos'},
];
const plano = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const filtrando = computed(() => Boolean(busca.value.trim() || tipo.value));
const halladas = computed(() => {
	const palabras = plano(busca.value).split(/\s+/).filter(Boolean);
	return todas.value.filter((x) => (!tipo.value || (tipo.value === 'arreglo') === (x.tipo === 'arreglo')) && palabras.every((p) => plano(`v${x.v} ${x.titulo} ${x.resumen}`).includes(p)));
});
</script>

<template>
	<ol v-if="props.limite" class="lista">
		<FilaVersion v-for="(x, i) in todas.slice(0, props.limite)" :key="x.v" :x="x" :actual="i === 0" resumen />
	</ol>

	<div v-else class="versiones">
		<a class="ultima" :href="ir(`${paginaDe(todas[0].v)}#${ancla(todas[0].v)}`)">
			<span class="ultima-num">{{ todas[0].v }}</span>
			<span class="ultima-texto">
				<span class="ultima-ceja">{{ t('Versión actual') }} · {{ fechaCorta(todas[0].fecha, ingles()) }}</span>
				<b>{{ todas[0].titulo.replace(/`/g, '') }}</b>
			</span>
		</a>

		<div class="filtros">
			<input v-model="busca" type="search" :placeholder="t('Buscar en las versiones: música, fútbol, cámara…')" :aria-label="t('Buscar en las versiones')" />
			<div class="tipos" role="group" :aria-label="t('Qué versiones ver')">
				<button v-for="f in TIPOS" :key="f.id" type="button" :aria-pressed="tipo === f.id" @click="tipo = f.id">{{ t(f.nombre) }}</button>
			</div>
		</div>

		<template v-if="filtrando">
			<p class="cuantas" aria-live="polite">{{ halladas.length }} {{ halladas.length === 1 ? t('versión') : t('versiones') }}</p>
			<ol class="lista">
				<FilaVersion v-for="x in halladas" :key="x.v" :x="x" :actual="x.v === todas[0].v" resumen />
			</ol>
		</template>

		<template v-else>
			<section v-for="(g, i) in GENERACIONES" :key="g.n" class="gen">
				<header>
					<img :src="withBase(`/img/${g.img}.jpg`)" alt="" loading="lazy" />
					<div>
						<p class="gen-fecha">{{ rango(g.n) }}</p>
						<h2 :id="`morfeo-${g.n}`"><a :href="ir(`/versiones/${g.n}`)"><span>{{ g.n }}</span> {{ L(g.nombre) }}</a></h2>
						<p class="gen-lema">{{ L(g.lema) }}</p>
					</div>
				</header>
				<Puntos :puntos="g.puntos" />
				<details :open="i === 0">
					<summary>{{ de(g.n).length }} {{ t('versiones') }}</summary>
					<ol class="lista">
						<FilaVersion v-for="x in de(g.n)" :key="x.v" :x="x" :actual="x.v === todas[0].v" />
					</ol>
				</details>
			</section>
		</template>
	</div>
</template>

<style scoped>
.lista {
	list-style: none;
	margin: 0;
	padding: 0;
}
.ultima {
	display: flex;
	align-items: center;
	gap: 22px;
	padding: 20px 24px;
	border-radius: 18px;
	background: var(--m-amarillo);
	color: #0b0b0f !important;
	text-decoration: none !important;
}
.ultima-num {
	font-family: var(--m-display);
	font-weight: 800;
	font-size: clamp(30px, 6vw, 46px);
	letter-spacing: -0.03em;
	line-height: 1;
	white-space: nowrap;
}
.ultima-texto {
	display: grid;
	gap: 3px;
	font-size: 15.5px;
	line-height: 1.4;
}
.ultima-ceja {
	font-size: 13px;
	opacity: 0.75;
}
.filtros {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
	margin: 18px 0 8px;
}
.filtros input {
	flex: 1 1 260px;
	min-width: 0;
	height: 44px;
	padding: 0 16px;
	border-radius: 12px;
	border: 1px solid var(--m-linea-fuerte);
	background: var(--m-panel);
	color: var(--m-tinta);
	font-size: 16px;
}
.tipos {
	display: flex;
	flex-wrap: wrap;
	gap: 4px;
	padding: 4px;
	border-radius: 12px;
	border: 1px solid var(--m-linea-fuerte);
}
.tipos button {
	min-height: 34px;
	padding: 0 12px;
	border-radius: 8px;
	font-size: 13.5px;
	font-weight: 600;
	color: var(--m-tenue);
}
.tipos button[aria-pressed='true'] {
	background: var(--m-relleno);
	color: var(--m-sobre-relleno);
}
.filtros input:focus-visible,
.tipos button:focus-visible,
summary:focus-visible {
	outline: 2px solid var(--m-acento);
	outline-offset: 2px;
}
.cuantas {
	margin: 16px 0 4px;
	font-size: 14px;
	color: var(--m-tenue);
}
.gen {
	padding: 44px 0 8px;
}
.gen + .gen {
	border-top: 1px solid var(--m-linea);
	margin-top: 32px;
}
.gen header {
	display: grid;
	grid-template-columns: 200px 1fr;
	gap: 24px;
	align-items: center;
}
.gen header img {
	width: 100%;
	aspect-ratio: 4 / 3;
	object-fit: cover;
	border-radius: 14px;
}
.gen h2 {
	margin: 2px 0 6px;
	padding: 0;
	border: 0;
	font-family: var(--m-display);
	font-size: clamp(24px, 4vw, 32px);
	line-height: 1.15;
	letter-spacing: -0.02em;
}
.gen h2 a {
	color: var(--m-tinta);
	text-decoration: none;
}
.gen h2 a:hover {
	color: var(--m-acento);
}
.gen h2 span {
	color: var(--m-acento);
	margin-right: 4px;
}
.gen-fecha {
	margin: 0;
	font-size: 13px;
	color: var(--m-tenue);
}
.gen-lema {
	margin: 0;
	line-height: 1.55;
	color: var(--m-tenue);
	max-width: 62ch;
}
details {
	margin: 14px 0 0;
}
summary {
	cursor: pointer;
	padding: 8px 0;
	font-weight: 600;
	font-size: 14.5px;
	color: var(--m-acento);
}
@media (max-width: 640px) {
	.gen header {
		grid-template-columns: 1fr;
		gap: 14px;
	}
	.gen header img {
		aspect-ratio: 16 / 9;
	}
	.ultima {
		flex-direction: column;
		align-items: flex-start;
		gap: 10px;
	}
}
</style>

<script setup lang="ts">
// Portada de la documentación: el camino para empezar y todas las guías por lo que quieres hacer (salen de ../menu.ts).
import {useIdioma} from './idioma';
import {MENU} from '../menu';

const {t, tx, ir, ingles} = useIdioma();
const L = (x: {es: string; en: string}) => (ingles() ? x.en : x.es);
const D = (x: {des?: string; den?: string}) => (ingles() ? x.den : x.des);
const [empezar, ...resto] = MENU;
const grupos = resto.flatMap((s) => s.grupos);
const paginas = empezar.grupos[0].paginas;
const CAMINOS = tx([
	{titulo: 'No programo', texto: 'Copias un mensaje, lo pegas en tu IA y le dices qué video quieres.', boton: 'Empezar sin programar', ruta: '/guia/sin-programar', mas: paginas.slice(1, 2)},
	{titulo: 'Sí programo', texto: 'Usas la terminal y escribes el video en un archivo, con control de cada detalle.', boton: 'Instalar con comandos', ruta: '/guia/empezar', mas: paginas.slice(3, 4)},
]);
const extras = paginas.slice(4);
</script>

<template>
	<div class="guias">
		<div class="camino">
			<section v-for="(c, i) in CAMINOS" :key="c.ruta" :class="{claro: i === 0}">
				<h2>{{ c.titulo }}</h2>
				<p>{{ c.texto }}</p>
				<a :href="ir(c.ruta)" class="ir">{{ c.boton }}</a>
				<a v-for="m in c.mas" :key="m.ruta" :href="ir(m.ruta)" class="mas">{{ L(m) }}</a>
			</section>
		</div>
		<p class="extras">
			{{ t('También:') }}
			<template v-for="(p, i) in extras" :key="p.ruta"><a :href="ir(p.ruta)">{{ L(p) }}</a>{{ i < extras.length - 1 ? ' · ' : '' }}</template>
		</p>
		<h2 id="guias">{{ t('¿Qué quieres hacer?') }}</h2>
		<div class="grupos">
			<section v-for="g in grupos" :key="g.id" :aria-labelledby="`g-${g.id}`">
				<h3 :id="`g-${g.id}`">{{ L(g) }}</h3>
				<p>{{ D(g) }}</p>
				<ul>
					<li v-for="p in g.paginas" :key="p.ruta">
						<a :href="ir(p.ruta)"><b>{{ L(p) }}</b><span v-if="D(p)">{{ D(p) }}</span></a>
					</li>
				</ul>
			</section>
		</div>
	</div>
</template>

<style scoped>
.camino {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
	gap: 14px;
	margin: 24px 0 0;
}
.camino section {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	padding: 24px;
	border-radius: 20px;
	background: var(--m-panel);
	box-shadow: 0 0 0 1px var(--m-linea-fuerte);
}
.camino h2 {
	margin: 0;
	padding: 0;
	border: 0;
	font-size: 26px;
	line-height: 1.15;
}
.camino p {
	margin: 8px 0 18px;
	line-height: 1.55;
}
.camino .ir {
	margin-top: auto;
	padding: 11px 18px;
	border-radius: 12px;
	font-weight: 600;
	text-decoration: none;
	background: var(--m-relleno);
	color: var(--m-sobre-relleno);
}
.camino .mas {
	margin-top: 12px;
	font-size: 14.5px;
	color: var(--m-tinta);
}
.camino .claro {
	background: var(--m-amarillo);
	color: #0b0b0f;
}
.camino .claro .ir {
	background: #0b0b0f;
	color: #fff;
}
.camino .claro .mas {
	color: #0b0b0f;
}
.extras {
	margin: 14px 0 0;
	font-size: 14.5px;
	color: var(--m-tenue);
}
.grupos {
	columns: 2;
	column-gap: 40px;
	margin-top: 8px;
}
.grupos section {
	break-inside: avoid;
	padding: 20px 0 14px;
}
.grupos h3 {
	margin: 0;
	font-size: 19px;
}
.grupos section > p {
	margin: 2px 0 8px;
	font-size: 14.5px;
	color: var(--m-tenue);
}
.grupos ul {
	list-style: none;
	margin: 0;
	padding: 0;
}
.grupos li {
	margin: 0;
	border-top: 1px solid var(--m-linea);
}
.grupos li a {
	display: grid;
	gap: 1px;
	padding: 9px 0;
	font-weight: 400;
	text-decoration: none;
	color: var(--m-tenue);
	font-size: 14px;
	line-height: 1.45;
}
.grupos li b {
	font-weight: 600;
	font-size: 15px;
	color: var(--m-tinta);
}
.grupos li a:hover b {
	color: var(--m-acento);
}
@media (max-width: 720px) {
	.grupos {
		columns: 1;
	}
}
</style>

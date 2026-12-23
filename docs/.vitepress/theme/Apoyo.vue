<script setup lang="ts">
// Tarjeta estilo itch.io ("Morfeo es gratis — pero puedes apoyar con lo que gustes") para portada y final de cada guía.
import {ref} from 'vue';
import {useIdioma} from './idioma';

defineProps<{variante?: 'tarjeta' | 'grande'}>();
const {t} = useIdioma();
const URL = 'https://buymeacoffee.com/ureck';
const MONTOS = [
	{v: '$3', nota: '1 café · ayuda con nuevas piezas 3D'},
	{v: '$5', nota: '2 cafés · el favorito de la comunidad', popular: true},
	{v: '$10', nota: '3 cafés · nuevos estilos y pantallas 2D'},
	{v: '$25', nota: 'Patrocinador · impulsa versiones mayores'},
];
const elegido = ref('$5');
</script>

<template>
	<div :class="['apoyo', variante ?? 'tarjeta']">
		<div class="apoyo-texto">
			<span class="apoyo-tag">{{ t('GRATIS PARA TODOS · APOYO OPCIONAL') }}</span>
			<p class="apoyo-titulo">{{ t('Morfeo es 100 % gratis — pero si te ahorra horas, puedes apoyar con lo que gustes.') }}</p>
			<p class="apoyo-sub">
				{{ t('Otros cobran $15–$30 USD por un pack de prompts. Morfeo es un motor completo gratis incluso para uso comercial. Si te sirve, invítame un café para seguir creando estilos, mundos 3D y mejoras.') }}
			</p>
			<div class="apoyo-chips" role="radiogroup" :aria-label="t('Elige un apoyo sugerido')">
				<button
					v-for="m in MONTOS"
					:key="m.v"
					type="button"
					role="radio"
					:aria-checked="elegido === m.v"
					:class="['apoyo-chip', {activo: elegido === m.v}]"
					@click="elegido = m.v"
				>
					{{ m.v }} USD
				</button>
			</div>
			<p class="apoyo-nota">{{ t(MONTOS.find((m) => m.v === elegido)?.nota ?? '') }}</p>
		</div>
		<div class="apoyo-col">
			<a :href="URL" target="_blank" rel="noopener" class="apoyo-boton">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
					<path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
					<path d="M8 3.5c0 1 1 1.2 1 2.2M12 3.5c0 1 1 1.2 1 2.2" />
				</svg>
				{{ t('Apoyar con') }} {{ elegido }}
			</a>
			<span class="apoyo-libre">{{ t('o el monto que tú decidas · sin suscripción') }}</span>
		</div>
	</div>
</template>

<style scoped>
.apoyo {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 24px;
	flex-wrap: wrap;
	border: 1.5px solid var(--m-linea-fuerte);
	border-radius: 20px;
	background: var(--m-panel);
	padding: 22px 24px;
}
.tarjeta {
	margin-top: 48px;
}
.grande {
	padding: 32px 34px;
	background:
		radial-gradient(65% 130% at 100% 0%, color-mix(in srgb, #ffdd00 18%, transparent), transparent 60%),
		var(--m-panel);
}
.apoyo-texto {
	flex: 1 1 360px;
}
.apoyo-tag {
	display: inline-block;
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	font-weight: 800;
	letter-spacing: 0.08em;
	color: #f5b70a;
	margin-bottom: 8px;
}
.apoyo-titulo {
	margin: 0 !important;
	font-family: var(--m-display);
	font-weight: 800;
	font-size: 19px;
	color: var(--m-tinta);
	line-height: 1.28 !important;
}
.grande .apoyo-titulo {
	font-size: 26px;
	letter-spacing: -0.02em;
}
.apoyo-sub {
	margin: 8px 0 0 !important;
	font-size: 14.5px;
	line-height: 1.55 !important;
	color: var(--m-tenue);
}
.apoyo-chips {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	margin-top: 14px;
}
.apoyo-chip {
	padding: 6px 13px;
	border-radius: 999px;
	border: 1.5px solid var(--m-linea-fuerte);
	background: transparent;
	color: var(--m-tinta);
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
	transition: border-color 0.15s, background 0.15s;
}
.apoyo-chip:hover,
.apoyo-chip.activo {
	border-color: #ffdd00;
	background: color-mix(in srgb, #ffdd00 18%, transparent);
}
.apoyo-nota {
	margin: 8px 0 0 !important;
	font-size: 13px;
	color: var(--m-tenue);
}
.apoyo-col {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8px;
}
.apoyo-boton {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	height: 48px;
	padding: 0 22px;
	border-radius: 13px;
	background: #ffdd00;
	color: #1a1404 !important;
	font-weight: 800;
	font-size: 15.5px;
	text-decoration: none !important;
	white-space: nowrap;
	box-shadow: 0 10px 24px -12px rgba(255, 221, 0, 0.75);
	transition: transform 0.15s, box-shadow 0.2s;
}
.apoyo-boton:hover {
	transform: translateY(-2px);
	box-shadow: 0 16px 30px -12px rgba(255, 221, 0, 0.9);
}
.apoyo-boton svg {
	width: 20px;
	height: 20px;
}
.apoyo-libre {
	font-size: 12px;
	color: var(--m-tenue);
}
</style>

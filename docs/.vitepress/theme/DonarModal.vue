<script setup lang="ts">
// Modal estilo itch.io ("Morfeo es gratis, pero puedes apoyar el proyecto si gustas"):
// nunca bloquea la instalación — el enlace "No gracias, solo quiero instalar" está siempre visible arriba.
import {ref, watch} from 'vue';
import {withBase} from 'vitepress';
import {useIdioma} from './idioma';
import Icono from './Icono.vue';
import Copiar from './Copiar.vue';
import {INSTALAR} from './mensajes';

const {t, tx, ir, ingles} = useIdioma();
const props = defineProps<{abierto: boolean}>();
const emit = defineEmits<{cerrar: []}>();

const b = (p: string) => withBase(p);
const URL_APOYO = 'https://buymeacoffee.com/ureck';
const COMANDO = 'npx morfeo nuevo mi-canal';

const OPCIONES = tx([
	{id: 3, etiqueta: '$3 USD', cafes: '1 café', nota: 'Impulsa una tarde creando nuevas piezas 3D y estilos.'},
	{id: 5, etiqueta: '$5 USD', cafes: '2 cafés', popular: true, nota: 'El favorito de la comunidad: ayuda a mantener el motor gratis.'},
	{id: 10, etiqueta: '$10 USD', cafes: '3 cafés', nota: 'Financia nuevos ambientes 3D, pantallas 2D y fórmulas virales.'},
	{id: 25, etiqueta: '$25 USD', cafes: 'Patrocinador', nota: 'Acelera lanzamientos mayores y mejoras para toda la comunidad.'},
]);

const monto = ref<number | 'otro'>(5);
const paso = ref<'elegir' | 'instalar'>('elegir');
const copiado = ref(false);

watch(
	() => props.abierto,
	(v) => {
		if (v) {
			paso.value = 'elegir';
			copiado.value = false;
		}
	},
);

function textoActual() {
	if (monto.value === 'otro') return t('Tú decides el monto exacto en Buy Me a Coffee. Cualquier apoyo suma muchísimo.');
	return OPCIONES.find((o) => o.id === monto.value)?.nota ?? '';
}

async function copiar() {
	try {
		await navigator.clipboard.writeText(COMANDO);
		copiado.value = true;
		setTimeout(() => (copiado.value = false), 1800);
	} catch {}
}

function abrirApoyo() {
	window.open(URL_APOYO, '_blank', 'noopener,noreferrer');
	paso.value = 'instalar';
}
</script>

<template>
	<Teleport to="body">
		<div v-if="abierto" class="itch-fondo" role="dialog" aria-modal="true" aria-labelledby="itch-titulo" @click.self="emit('cerrar')">
			<div class="itch-caja">
				<button type="button" class="itch-cerrar" :aria-label="t('Cerrar')" @click="emit('cerrar')">×</button>

				<template v-if="paso === 'elegir'">
					<div class="itch-sello">{{ t('GRATIS · APOYO OPCIONAL') }}</div>
					<h2 id="itch-titulo" class="itch-titulo">{{ t('Instalar Morfeo') }}</h2>
					<p class="itch-bajada">
						{{ t('Morfeo es') }} <b>{{ t('100 % gratis') }}</b> {{ t('(incluso para canales monetizados y clientes), pero el creador te da la opción de apoyar su desarrollo con lo que gustes:') }}
					</p>

					<button type="button" class="itch-saltar" @click="paso = 'instalar'">
						{{ t('No gracias, llévame directo a instalar Morfeo →') }}
					</button>

					<div class="itch-montos" role="radiogroup" :aria-label="t('Monto de apoyo sugerido')">
						<button
							v-for="o in OPCIONES"
							:key="o.id"
							type="button"
							role="radio"
							:aria-checked="monto === o.id"
							:class="['itch-chip', {activo: monto === o.id, popular: o.popular}]"
							@click="monto = o.id"
						>
							<span v-if="o.popular" class="itch-pop">Popular</span>
							<b>{{ o.etiqueta }}</b>
							<small>{{ o.cafes }}</small>
						</button>
						<button
							type="button"
							role="radio"
							:aria-checked="monto === 'otro'"
							:class="['itch-chip', {activo: monto === 'otro'}]"
							@click="monto = 'otro'"
						>
							<b>{{ t('Otro') }}</b>
							<small>{{ t('Tú eliges') }}</small>
						</button>
					</div>

					<p class="itch-impacto">{{ textoActual() }}</p>

					<div class="itch-acciones">
						<button type="button" class="itch-donar" @click="abrirApoyo">
							<span>☕</span>
							<span>{{ monto === 'otro' ? t('Apoyar en Buy Me a Coffee y continuar') : `${t('Apoyar con')} ${OPCIONES.find((o) => o.id === monto)?.etiqueta} ${t('y continuar')}` }}</span>
						</button>
					</div>
					<p class="itch-pie">{{ t('Pago seguro con tarjeta o Apple Pay vía Buy Me a Coffee · Sin suscripción obligatoria.') }}</p>
				</template>

				<template v-else>
					<div class="itch-sello listo">{{ t('¡LISTO PARA CREAR!') }}</div>
					<h2 id="itch-titulo" class="itch-titulo">{{ t('Pega esto en tu IA') }}</h2>
					<p class="itch-bajada">{{ t('Abre una carpeta vacía en Claude Code, Codex o Antigravity y pega el mensaje. Tu IA instala todo.') }}</p>
					<div class="itch-mensaje"><Copiar :texto="ingles() ? INSTALAR.en : INSTALAR.es" /></div>

					<details class="itch-comandos">
						<summary>{{ t('Prefiero la terminal') }}</summary>
						<button type="button" class="itch-cmd" @click="copiar">
							<span class="itch-prompt">$</span>
							<code>{{ COMANDO }}</code>
							<span class="itch-copy"><Icono :nombre="copiado ? 'listo' : 'copiar'" /> {{ copiado ? t('Copiado') : t('Copiar') }}</span>
						</button>
						<div class="itch-pasos-mini">
							<div><code>cd mi-canal && npm install && npx morfeo instalar</code></div>
						</div>
					</details>

					<div class="itch-acciones fila">
						<a :href="ir('/guia/sin-programar')" class="itch-guia" @click="emit('cerrar')">{{ t('Ver guía paso a paso →') }}</a>
						<a :href="URL_APOYO" target="_blank" rel="noopener" class="itch-cafe-mini">{{ t('☕ Invitar un café') }}</a>
					</div>
				</template>
			</div>
		</div>
	</Teleport>
</template>

<style scoped>
.itch-fondo {
	position: fixed;
	inset: 0;
	z-index: 9999;
	background: rgba(6, 8, 14, 0.78);
	backdrop-filter: blur(8px);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 20px;
}
.itch-caja {
	position: relative;
	width: 100%;
	max-width: 540px;
	background: var(--m-panel, #12151f);
	border: 1.5px solid var(--m-linea-fuerte, rgba(255, 255, 255, 0.16));
	border-radius: 22px;
	padding: 28px 28px 24px;
	box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55);
	color: var(--m-tinta, #f8fafc);
}
.itch-cerrar {
	position: absolute;
	right: 16px;
	top: 14px;
	width: 34px;
	height: 34px;
	border-radius: 10px;
	border: 1px solid var(--m-linea, rgba(255, 255, 255, 0.12));
	background: transparent;
	color: var(--m-tenue, #94a3b8);
	font-size: 22px;
	line-height: 1;
	cursor: pointer;
}
.itch-cerrar:hover {
	color: var(--m-tinta);
	border-color: var(--m-linea-fuerte);
}
.itch-sello {
	display: inline-block;
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	font-weight: 800;
	letter-spacing: 0.1em;
	padding: 4px 10px;
	border-radius: 999px;
	background: color-mix(in srgb, #ffdd00 18%, transparent);
	color: #f5b70a;
	border: 1px solid color-mix(in srgb, #ffdd00 45%, transparent);
	margin-bottom: 10px;
}
.itch-sello.listo {
	background: color-mix(in srgb, #22c55e 18%, transparent);
	color: #22c55e;
	border-color: color-mix(in srgb, #22c55e 45%, transparent);
}
.itch-titulo {
	margin: 0 !important;
	border: 0 !important;
	padding: 0 !important;
	font-family: var(--m-display);
	font-size: 26px;
	font-weight: 800;
	letter-spacing: -0.02em;
	line-height: 1.2;
}
.itch-bajada {
	margin: 10px 0 14px !important;
	font-size: 14.5px;
	line-height: 1.55;
	color: var(--m-tenue);
}
.itch-saltar {
	display: block;
	width: 100%;
	text-align: left;
	background: none;
	border: 0;
	padding: 6px 0 16px;
	color: var(--m-acento, #6366f1);
	font-weight: 700;
	font-size: 14.5px;
	cursor: pointer;
	text-decoration: underline;
	text-underline-offset: 4px;
}
.itch-saltar:hover {
	opacity: 0.85;
}
.itch-montos {
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	gap: 8px;
}
.itch-chip {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 12px 6px;
	border-radius: 14px;
	border: 1.5px solid var(--m-linea-fuerte);
	background: var(--m-superficie, rgba(255, 255, 255, 0.03));
	color: var(--m-tinta);
	cursor: pointer;
	transition: transform 0.14s, border-color 0.16s, background 0.16s;
}
.itch-chip:hover {
	transform: translateY(-2px);
	border-color: #ffdd00;
}
.itch-chip.activo {
	border-color: #ffdd00;
	background: color-mix(in srgb, #ffdd00 18%, var(--m-panel));
	box-shadow: 0 8px 22px -12px rgba(255, 221, 0, 0.65);
}
.itch-chip b {
	font-size: 14px;
	font-weight: 800;
}
.itch-chip small {
	font-size: 11px;
	color: var(--m-tenue);
	margin-top: 2px;
}
.itch-pop {
	position: absolute;
	top: -9px;
	background: #ffdd00;
	color: #1a1404;
	font-size: 9.5px;
	font-weight: 900;
	padding: 1px 7px;
	border-radius: 99px;
	text-transform: uppercase;
	letter-spacing: 0.04em;
}
.itch-impacto {
	margin: 14px 0 18px !important;
	padding: 10px 14px;
	border-radius: 12px;
	background: color-mix(in srgb, var(--m-tinta) 5%, transparent);
	font-size: 13.5px;
	line-height: 1.45;
	color: var(--m-tinta);
}
.itch-acciones {
	display: flex;
	flex-direction: column;
	gap: 10px;
}
.itch-acciones.fila {
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	margin-top: 16px;
	flex-wrap: wrap;
}
.itch-donar {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
	width: 100%;
	height: 50px;
	border-radius: 14px;
	border: 0;
	background: #ffdd00;
	color: #1a1404;
	font-weight: 800;
	font-size: 15.5px;
	cursor: pointer;
	box-shadow: 0 12px 28px -12px rgba(255, 221, 0, 0.8);
	transition: transform 0.14s, box-shadow 0.2s;
}
.itch-donar:hover {
	transform: translateY(-1px);
	box-shadow: 0 16px 32px -12px rgba(255, 221, 0, 0.95);
}
.itch-pie {
	margin: 12px 0 0 !important;
	font-size: 12px;
	color: var(--m-tenue);
	text-align: center;
}
.itch-cmd {
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	padding: 14px 16px;
	border-radius: 14px;
	border: 1.5px solid var(--m-linea-fuerte);
	background: rgba(0, 0, 0, 0.35);
	color: var(--m-tinta);
	cursor: pointer;
	font-family: var(--vp-font-family-mono);
	font-size: 14.5px;
}
.itch-cmd:hover {
	border-color: var(--m-acento, #6366f1);
}
.itch-prompt {
	color: #22c55e;
	font-weight: 800;
}
.itch-copy {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: 12.5px;
	font-weight: 700;
	color: #ffdd00;
}
.itch-mensaje {
	max-height: 300px;
	overflow-y: auto;
	padding: 1px;
	text-align: left;
}
.itch-mensaje :deep(button) {
	position: sticky;
	bottom: 10px;
	flex: 1 1 100%;
	justify-content: center;
	box-shadow: 0 0 0 10px var(--m-panel);
	background: var(--m-amarillo);
	color: #0b0b0f;
}
.itch-comandos {
	margin-top: 16px;
	text-align: left;
}
.itch-comandos summary {
	cursor: pointer;
	font-size: 14.5px;
	color: var(--m-tenue);
}
.itch-comandos .itch-cmd {
	margin-top: 10px;
}
.itch-pasos-mini {
	margin-top: 14px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	font-size: 13.5px;
	color: var(--m-tenue);
}
.itch-pasos-mini code {
	background: color-mix(in srgb, var(--m-tinta) 8%, transparent);
	padding: 2px 6px;
	border-radius: 6px;
	color: var(--m-tinta);
}
.itch-guia {
	display: inline-flex;
	align-items: center;
	height: 44px;
	padding: 0 18px;
	border-radius: 12px;
	background: var(--m-acento, #6366f1);
	color: #0b0b0f !important;
	font-weight: 800;
	font-size: 14.5px;
	text-decoration: none !important;
}
.itch-cafe-mini {
	font-size: 13.5px;
	font-weight: 700;
	color: #f5b70a !important;
	text-decoration: none !important;
}
@media (max-width: 560px) {
	.itch-montos {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
}
</style>

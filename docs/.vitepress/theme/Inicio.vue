<script setup lang="ts">
import {computed, nextTick, onMounted, onBeforeUnmount, ref, watch} from 'vue';
import {withBase} from 'vitepress';
import {useIdioma} from './idioma';
import Icono from './Icono.vue';
import Versiones from './Versiones.vue';
import Apoyo from './Apoyo.vue';
import DonarModal from './DonarModal.vue';
import Copiar from './Copiar.vue';
import {INSTALAR, PORTADA} from './mensajes';
import {VERSIONES, ancla, paginaDe} from './versiones';

const {t, tx, ir, ingles} = useIdioma();
const actual = VERSIONES[0].v;
const b = (p: string) => withBase(p);
const modalDonar = ref(false);

const L = <T,>(x: {es: T; en: T}): T => (ingles() ? x.en : x.es);

// Prompt animado en la portada (muestra cómo se pide cualquier video con una frase)
const PROMPTS = tx([
	'Hazme un video de por qué los gatos tiran las cosas de la mesa',
	'Cuéntame una historia de miedo en la última combi de la noche',
	'Explica cómo funciona un refrigerador por dentro',
	'Narra el último minuto de una final de futbol',
	'Hazlo otra vez, pero de plastilina',
]);
const promptTexto = ref(PROMPTS[0]);
let relojPrompt: ReturnType<typeof setInterval> | undefined;

// el titular se "dice" palabra por palabra, como los subtítulos de Morfeo
const TITULAR = t('Cuenta tu idea. Morfeo hace el video.').split(' ');
const palabra = ref(-1);
let reloj: ReturnType<typeof setInterval> | undefined;

const copiado = ref(false);

// descargas de npm y estrellas de GitHub, en vivo (si falla la red, se queda la última cifra conocida)
const REPO = 'https://github.com/UreckChan/morfeo';
const NPM = 'https://www.npmjs.com/package/morfeo';
const descargas = ref(5487);
const estrellas = ref(1);
const miles = (n: number) => n.toLocaleString(ingles() ? 'en-US' : 'es-MX');
async function contadores() {
	try {
		const r = await fetch('https://api.npmjs.org/downloads/point/last-year/morfeo');
		const d = await r.json();
		if (typeof d.downloads === 'number') descargas.value = d.downloads;
	} catch {}
	try {
		const r = await fetch('https://api.github.com/repos/UreckChan/morfeo');
		const d = await r.json();
		if (typeof d.stargazers_count === 'number') estrellas.value = d.stargazers_count;
	} catch {}
}
async function copiar() {
	try {
		await navigator.clipboard.writeText(L(INSTALAR));
		copiado.value = true;
		setTimeout(() => (copiado.value = false), 1600);
	} catch {}
}

// video de presentación, uno por idioma (mismo anuncio, otra voz y otros textos): capítulos que saltan a cada parte
const VIDEO = L({es: '/clips/que-es-morfeo-es', en: '/clips/que-es-morfeo-en'});
const presentacion = ref<HTMLVideoElement | null>(null);
const tiempo = ref(0);
const CAPITULOS = tx([
	{t: L({es: 0, en: 0}), titulo: 'Escribes una frase'},
	{t: L({es: 6.36, en: 6.77}), titulo: 'Tu IA hace el trabajo'},
	{t: L({es: 10.04, en: 10.25}), titulo: 'Eliges el estilo'},
	{t: L({es: 15.97, en: 16.45}), titulo: 'Lugares y personajes'},
	{t: L({es: 22.23, en: 22.8}), titulo: 'Lo que dices, pasa'},
	{t: L({es: 27.42, en: 27.85}), titulo: 'Si no existe, se crea'},
	{t: L({es: 31.48, en: 32.42}), titulo: 'Voz, música y formatos'},
	{t: L({es: 38.43, en: 39.21}), titulo: 'Gratis, y los videos son tuyos'},
]);
const mmss = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const capituloActual = () => {
	let k = 0;
	CAPITULOS.forEach((c, i) => {
		if (tiempo.value >= c.t - 0.05) k = i;
	});
	return k;
};
function irA(t: number) {
	const v = presentacion.value;
	if (!v) return;
	v.currentTime = t;
	v.play().catch(() => {});
}

// el mismo video en otro look: se cambia solo hasta que la persona elige uno
const LOOKS = tx([
	{id: 'holograma', nombre: 'Holograma'},
	{id: 'normal', nombre: 'Normal'},
	{id: 'comic', nombre: 'Cómic'},
	{id: 'pixel', nombre: 'Pixel art'},
	{id: 'neon', nombre: 'Neón'},
	{id: 'plastilina', nombre: 'Plastilina'},
	{id: 'tinta', nombre: 'Tinta china'},
	{id: 'juguete', nombre: 'Juguete'},
	{id: 'papel', nombre: 'Papel'},
	{id: 'boceto', nombre: 'Boceto'},
	{id: 'ps2', nombre: 'PS2'},
]);
const look = ref('holograma');
let rotaLooks: ReturnType<typeof setInterval> | undefined;
function elegirLook(id: string) {
	look.value = id;
	clearInterval(rotaLooks);
	rotaLooks = undefined;
}

const ESTILOS = tx([
	{nombre: 'terror', desc: 'Relatos nocturnos, grano de cine y subtítulos temblorosos', clip: 'hero-terror', cat: 'historias'},
	{nombre: 'papel', desc: 'Collage táctil punteado con stickers recortados y sombra dura', clip: 'hero-papel', cat: 'virales'},
	{nombre: 'sombra', desc: 'Claroscuro obsidiana con halo neón y subtítulos cinéticos', clip: 'hero-sombra', cat: 'virales'},
	{nombre: 'roblox', desc: 'Storytime viral con personajes de bloques y sticker', img: 'estilo-roblox', cat: 'virales'},
	{nombre: 'viral', desc: 'Palabra gigante rotativa con contorno y cintas', img: 'estilo-viral', cat: 'virales'},
	{nombre: 'deportivo', desc: 'Transmisión deportiva con rótulo editorial y marcador', img: 'estilo-deportivo', cat: 'deportes'},
	{nombre: 'esports', desc: 'Arena competitiva neón para torneos y F1', img: 'estilo-esports', cat: 'deportes'},
	{nombre: 'noir', desc: 'Misterio en carbón, grano de cine y periódico', img: 'estilo-noir', cat: 'historias'},
	{nombre: 'blueprint', desc: 'Plano técnico CAD en azul marino y cian', img: 'estilo-blueprint', cat: 'datos'},
	{nombre: 'cultural', desc: 'Papel crema, Playfair Display y placas de museo', img: 'estilo-cultural', cat: 'historias'},
	{nombre: 'maqueta', desc: 'Explicadores en un diorama 3D low-poly', clip: 'diorama', cat: '3d'},
	{nombre: '3d', desc: 'Objetos y mundos 3D con cámara que viaja', clip: 'maqueta', cat: '3d'},
	{nombre: 'mesa', desc: 'Objetos sobre una mesa con luz cálida', clip: 'calido', cat: '3d'},
	{nombre: 'explicativo', desc: 'Papel claro, titulares y terminal', clip: 'editorial', cat: 'datos'},
	{nombre: 'serie', desc: 'Personaje recurrente con HUD y días', clip: 'streamer', cat: 'historias'},
	{nombre: 'datos-curiosos', desc: 'Fondo oscuro, texto grande y objetos', img: 'datos-curiosos', cat: 'virales'},
	{nombre: 'documental', desc: 'Fotos, mapas y fuentes con calma', img: 'documental', cat: 'historias'},
	{nombre: 'ilustrado', desc: 'Escenarios 2D con paralaje', img: 'ilustrado', cat: 'historias'},
	{nombre: 'historia', desc: 'Relatos con personajes y escenarios', img: 'historia', cat: 'historias'},
	{nombre: 'infografia', desc: 'Datos, barras y comparaciones', img: 'infografia', cat: 'datos'},
	{nombre: 'caricatura', desc: 'Personajes 2D con cara y ropa', img: 'estilo-caricatura', cat: 'virales'},
	{nombre: 'corporativo', desc: 'Gráficas, indicadores y procesos', img: 'estilo-corporativo', cat: 'datos'},
	{nombre: 'pizarra', desc: 'Trazo de plumón sobre pizarrón', img: 'estilo-pizarra', cat: 'datos'},
	{nombre: 'datos', desc: 'Números grandes que cuentan solos', img: 'estilo-datos', cat: 'datos'},
	{nombre: 'linea', desc: 'Blanco sobre negro, íconos que se dibujan', img: 'estilo-linea', cat: 'datos'},
	{nombre: 'minimal', desc: 'Oscuro, limpio y directo', img: 'estilo-minimal', cat: 'datos'},
	{nombre: 'tech', desc: 'Vitrina oscura: el producto y sus datos', clip: 'estilo-tech', cat: '3d'},
	{nombre: 'leyenda', desc: 'Vitrina dorada con placa: historias de objetos', clip: 'estilo-leyenda', cat: 'deportes'},
	{nombre: 'estante', desc: 'Estante de madera, placa y mascota', clip: 'estilo-estante', cat: '3d'},
	{nombre: 'halo', desc: 'Un objeto grande con luz de borde y halo', img: 'estilo-halo', cat: '3d'},
	{nombre: 'juego', desc: 'Retos con rayos de sol y colores de dulce', img: 'estilo-juego-v', cat: 'virales'},
	{nombre: 'grabado', desc: 'Tinta y rayado como lámina antigua', img: 'estilo-grabado', cat: 'historias'},
	{nombre: 'archivo', desc: 'Película vieja con grano y color gastado', img: 'estilo-archivo', cat: 'historias'},
	{nombre: 'acuarela', desc: 'Papel, manchas de color y bordes suaves', img: 'estilo-acuarela', cat: 'historias'},
	{nombre: 'manual', desc: 'Instructivo técnico de líneas limpias', img: 'estilo-manual', cat: 'datos'},
	{nombre: 'radiografia', desc: 'Todo se vuelve placa de rayos X', img: 'estilo-radiografia', cat: 'datos'},
]);

const FLUJO_PASOS = tx([
	{num: '01', titulo: 'Di qué quieres', texto: 'Escribe tu idea como se la contarías a alguien: de qué trata, cuánto dura y cómo se siente.'},
	{num: '02', titulo: 'Aprueba el guion', texto: 'Tu IA te enseña lo que se va a decir. Cambias lo que no te guste antes de que se anime nada.'},
	{num: '03', titulo: 'Recibe tu video', texto: 'Un archivo listo para subir, con su miniatura y el texto para publicarlo. ¿Quieres otro final? Pídelo.'},
]);
const comoPide = ref<'ia' | 'codigo'>('ia');

const FAQS = tx([
	{q: '¿De verdad es gratis? ¿Puedo monetizar mis videos?', a: 'Sí. No tiene suscripción ni marca de agua, y los videos son tuyos: puedes monetizarlos o hacerlos para clientes. Apoyar con un café es opcional.'},
	{q: '¿También hace videos horizontales y largos?', a: 'Sí. Lo normal es vertical y corto, pero con formato horizontal haces videos de varios minutos por capítulos, en Full HD, 2K o 4K, y sacas shorts verticales del mismo video.'},
	{q: '¿Necesito pagar una voz?', a: 'No. Kokoro viene incluida, es gratis y se genera en tu computadora. Si quieres otra, conecta tu cuenta de ElevenLabs u OpenAI, o graba la tuya.'},
	{q: '¿Tengo que saber programar?', a: 'No. Le pides el video a tu IA con tus palabras y ella escribe el guion y maneja Morfeo. Si sabes programar, puedes controlar cada detalle desde código.'},
	{q: '¿Qué IA necesito?', a: 'Una que pueda trabajar en una carpeta de tu computadora, como Claude Code, Codex o Antigravity. El chat de una página web no puede crear los archivos. Morfeo es gratis, pero algunas de esas IA piden su propio plan de pago.'},
	{q: '¿Qué necesito en mi computadora?', a: 'Windows, Mac o Linux, alrededor de 1 GB libre y un programa gratuito llamado Node (versión 22 o más nueva). Lo demás lo instala Morfeo.'},
]);
const FILTROS_ESTILO = tx([
	{id: 'todos', nombre: 'Todos'},
	{id: 'virales', nombre: 'Virales'},
	{id: 'historias', nombre: 'Terror e Historias'},
	{id: '3d', nombre: '3D y Maqueta'},
	{id: 'deportes', nombre: 'Deportes'},
	{id: 'datos', nombre: 'Datos y Tech'},
]);
const filtroEstilo = ref('todos');
const estilosFiltrados = computed(() => (filtroEstilo.value === 'todos' ? ESTILOS : ESTILOS.filter((e) => e.cat === filtroEstilo.value)));

// lo que dice la voz pasa en pantalla, en uno de los lugares del catálogo
const PASA = tx([
	{clip: 'jugada', titulo: 'Dice «gol» y es gol', pide: 'Narra un gol en el último minuto'},
	{clip: 'inundacion', titulo: 'Se inunda la calle', pide: 'Que la calle se inunde'},
	{clip: 'restaurante', titulo: 'La gente trabaja', pide: 'Que pase en un restaurante lleno'},
	{clip: 'volante', titulo: 'Vas al volante', pide: 'Que se vea como si yo manejara'},
	{clip: 'juego', titulo: 'El juego, en su pantalla', pide: 'Pon un juego de bloques en la pantalla'},
	{clip: 'mapa-relieve', titulo: 'El mapa sube por dato', pide: 'Compara los países en un mapa'},
	{clip: 'campamento', titulo: 'Fogata con amigos', pide: 'Cuéntalo en una fogata'},
	{clip: 'laboratorio', titulo: 'Experimentos que burbujean', pide: 'Que pase en un laboratorio'},
	{clip: 'isla', titulo: 'Una isla con dron', pide: 'Enseña la isla desde el aire'},
	{clip: 'documento', titulo: 'La hoja, con su texto', pide: 'Muestra la carta y resalta la firma'},
]);

const CAPACIDADES = tx([
	{icono: 'lugar', titulo: '113 lugares 3D', texto: 'Con gente, clima y hora del día; el lugar puede seguir a la historia.', ruta: '/guia/ambientes'},
	{icono: 'cubo', titulo: 'Objetos al escribir su nombre', texto: 'Di «una tele vieja» y sale. Hay miles listos, en dibujo y en 3D.', ruta: '/guia/recursos'},
	{icono: 'voz', titulo: 'Voz', texto: 'Una gratis incluida, la tuya grabada, o la de ElevenLabs y OpenAI.', ruta: '/guia/voces-musica'},
	{icono: 'musica', titulo: 'Música y efectos', texto: 'Generada o clásica sin derechos, y efectos que suenan en su golpe.', ruta: '/guia/voces-musica#musica'},
	{icono: 'subtitulos', titulo: 'Letreros y subtítulos', texto: 'Las palabras aparecen al ritmo de la voz, en el estilo que elijas.', ruta: '/guia/textos'},
	{icono: 'revisar', titulo: 'Revisión automática', texto: 'Avisa si el inicio es flojo, un texto estorba o algo quedó vacío.', ruta: '/guia/estudio'},
	{icono: 'calendario', titulo: 'Muchos videos', texto: 'Temas para la semana, series y qué funciona en tu canal.', ruta: '/guia/publicar'},
	{icono: 'escudo', titulo: 'Cambios rápidos', texto: 'Si corriges una escena, solo se rehace esa.', ruta: '/guia/looks'},
]);

const CHAT = tx([
	{quien: 'tu', texto: 'Hazme un video de por qué el control se mueve solo'},
	{quien: 'ia', pasos: ['Investigué el tema y guardé las fuentes', 'Aquí está el guion, con tres ganchos para elegir']},
	{quien: 'tu', texto: 'Me gusta el segundo'},
	{quien: 'ia', pasos: ['Armé las escenas y revisé el video', 'Listos el MP4, la miniatura y el texto']},
]);

const PASOS = tx([
	{cmd: 'npx morfeo nuevo mi-canal', nota: 'Crea la carpeta de tu canal, con ejemplos'},
	{cmd: 'cd mi-canal && npm install', nota: 'Entra a la carpeta y descarga Morfeo'},
	{cmd: 'npx morfeo instalar', nota: 'Una vez por computadora: voces y lo que hace falta'},
	{cmd: 'npx morfeo render', nota: 'Hace los videos, con miniatura y descripción'},
]);
const comoInstala = ref<'ia' | 'codigo'>('ia');

// los videos de la tira solo corren cuando se ven (ahorra batería y datos)
const tira = ref<HTMLElement | null>(null);
let observador: IntersectionObserver | undefined;
const observar = () => document.querySelectorAll<HTMLVideoElement>('.inicio video:not(.con-sonido)').forEach((v) => observador?.observe(v));

onMounted(() => {
	contadores();
	const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!quieto)
		rotaLooks = setInterval(() => {
			const i = LOOKS.findIndex((l) => l.id === look.value);
			look.value = LOOKS[(i + 1) % LOOKS.length].id;
		}, 3200);
	if (!quieto) {
		let i = 0;
		reloj = setInterval(() => {
			i = (i + 1) % (TITULAR.length + 4); // pausa al final
			palabra.value = i < TITULAR.length ? i : -1;
		}, 520);
		let pi = 0;
		let ci = 0;
		relojPrompt = setInterval(() => {
			const objetivo = PROMPTS[pi];
			ci++;
			if (ci <= objetivo.length) {
				promptTexto.value = objetivo.slice(0, ci);
			} else if (ci > objetivo.length + 28) {
				pi = (pi + 1) % PROMPTS.length;
				ci = 0;
			}
		}, 48);
	}
	observador = new IntersectionObserver(
		(entradas) => {
			for (const e of entradas) {
				const v = e.target as HTMLVideoElement;
				if (e.isIntersecting && !quieto) v.play().catch(() => {});
				else v.pause();
			}
		},
		{threshold: 0.35},
	);
	observar();
});
// al filtrar estilos entran videos nuevos
watch(filtroEstilo, () => nextTick(observar));
onBeforeUnmount(() => {
	clearInterval(reloj);
	clearInterval(relojPrompt);
	clearInterval(rotaLooks);
	observador?.disconnect();
});
</script>

<template>
	<div class="inicio">
		<!-- PORTADA -->
		<section class="portada">
			<div class="grano" aria-hidden="true" />
			<div class="portada-texto">
				<a :href="ir(`${paginaDe(actual)}#${ancla(actual)}`)" class="aviso">
					<span class="aviso-punto" />
					<span>v{{ actual }}</span>
					<span class="aviso-sep" />
					<span>{{ t('Ver qué trae') }}</span>
					<Icono nombre="flecha" class="aviso-flecha" />
				</a>
				<h1 class="titular" :aria-label="t('Cuenta tu idea. Morfeo hace el video.')">
					<template v-for="(w, i) in TITULAR" :key="i">
						<br v-if="i === 3" />
						<span :class="['w', {dicha: i === palabra, acento: i >= 3}]" aria-hidden="true">{{ w }}</span>
					</template>
				</h1>
				<p class="bajada">
					{{ t('Tú dices de qué trata y tu IA lo prepara con Morfeo: voz, personajes, lugares, música y subtítulos. No necesitas saber programar ni editar.') }}
				</p>
				<div class="prompt-vivo" :aria-label="t('Ejemplo de instrucción a tu IA')">
					<span class="prompt-ico">✦</span>
					<span class="prompt-txt">{{ promptTexto }}<i class="prompt-cur" /></span>
				</div>
				<div class="acciones">
					<button type="button" class="boton principal" @click="modalDonar = true">{{ t('Instalar gratis') }} <Icono nombre="flecha" /></button>
					<button class="comando" type="button" @click="copiar">
						<span aria-live="polite">{{ copiado ? t('Copiado. Pégalo en tu IA') : t('Copiar mensaje para mi IA') }}</span>
						<span class="copiar"><Icono :nombre="copiado ? 'listo' : 'copiar'" /></span>
					</button>
				</div>
				<p class="ayuda">{{ t('El mensaje le pide a Claude Code, Codex o Antigravity que instale todo por ti.') }} <a :href="ir('/guia/sin-programar')">{{ t('¿Primera vez? Te explicamos paso a paso') }}</a></p>
				<div class="cuentas">
					<a :href="NPM" target="_blank" rel="noopener" class="cuenta">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
						<b>{{ miles(descargas) }}</b><span>{{ t('descargas en npm') }}</span>
					</a>
					<a :href="REPO" target="_blank" rel="noopener" class="cuenta estrella">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.5Z" fill="currentColor" /></svg>
						<b>{{ miles(estrellas) }}</b><span>{{ estrellas === 1 ? t('estrella') : t('estrellas') }} · {{ t('Dale una en GitHub') }}</span>
					</a>
				</div>
				<p class="gratis"><b>{{ t('100 % gratis') }}</b>{{ t(', sin suscripción ni marca de agua. También para uso comercial.') }}</p>
			</div>

			<div class="escenario" aria-hidden="true">
				<div class="tel tel-izq">
					<video :src="b('/clips/hero-papel.mp4')" :poster="b('/clips/hero-papel.jpg')" muted loop playsinline preload="metadata" />
				</div>
				<div class="tel tel-centro">
					<video :src="b('/clips/hero-sombra.mp4')" :poster="b('/clips/hero-sombra.jpg')" muted loop playsinline preload="auto" />
				</div>
				<div class="tel tel-der">
					<video :src="b('/clips/hero-terror.mp4')" :poster="b('/clips/hero-terror.jpg')" muted loop playsinline preload="metadata" />
				</div>
			</div>
		</section>

		<!-- QUÉ ES MORFEO (video con sonido) -->
		<section class="bloque presentacion">
			<div class="presentacion-par">
				<div class="tel tel-video">
					<video ref="presentacion" class="con-sonido" :src="b(VIDEO + '.mp4')" :poster="b(VIDEO + '.jpg')" controls playsinline preload="none" @timeupdate="tiempo = ($event.target as HTMLVideoElement).currentTime" />
				</div>
				<div class="presentacion-texto">
					<p class="ceja">{{ t('En menos de un minuto') }}</p>
					<h2>{{ t('Qué es Morfeo y qué hace por ti') }}</h2>
					<p class="presentacion-bajada">{{ t('Un programa gratuito que convierte tu idea en un video animado, con imagen, voz, música y textos. Este video también lo hizo Morfeo.') }}</p>
					<ol class="capitulos">
						<li v-for="(c, i) in CAPITULOS" :key="c.t">
							<button type="button" :class="['capitulo', {activo: tiempo > 0 && capituloActual() === i}]" @click="irA(c.t)">
								<span class="cap-tiempo">{{ mmss(c.t) }}</span>
								<span class="cap-titulo">{{ c.titulo }}</span>
							</button>
						</li>
					</ol>
				</div>
			</div>
		</section>

		<!-- CÓMO FUNCIONA -->
		<section class="bloque guion">
			<div class="encabezado">
				<h2>{{ t('De una frase a un video terminado.') }}</h2>
			</div>
			<div class="flujo-grid">
				<div v-for="p in FLUJO_PASOS" :key="p.num" class="flujo-card">
					<span class="flujo-num">{{ p.num }}</span>
					<h3>{{ p.titulo }}</h3>
					<p>{{ p.texto }}</p>
				</div>
			</div>
			<div class="filtros-estilo" role="group" :aria-label="t('Cómo lo pides')">
				<button type="button" :aria-pressed="comoPide === 'ia'" :class="['filtro-pill', {activo: comoPide === 'ia'}]" @click="comoPide = 'ia'">{{ t('Con tu IA') }}</button>
				<button type="button" :aria-pressed="comoPide === 'codigo'" :class="['filtro-pill', {activo: comoPide === 'codigo'}]" @click="comoPide = 'codigo'">{{ t('Con código') }}</button>
			</div>
			<div class="guion-par">
				<div v-if="comoPide === 'ia'" class="chat" :aria-label="t('Ejemplo de conversación')">
					<div class="codigo-barra"><span /><span /><span /><em>mi-canal</em></div>
					<div class="chat-cuerpo">
						<template v-for="(m, i) in CHAT" :key="i">
							<p v-if="m.quien === 'tu'" class="globo">{{ m.texto }}</p>
							<ul v-else class="hecho">
								<li v-for="p in m.pasos" :key="p"><Icono nombre="listo" /> {{ p }}</li>
							</ul>
						</template>
					</div>
				</div>
				<div v-else class="codigo">
					<div class="codigo-barra"><span /><span /><span /><em>guiones/mi-video.mjs</em></div>
					<pre><code><span class="k">export default</span> {
  estilo: <span class="s">'sombra'</span>, energia: <span class="s">'viral'</span>,
  voice: <span class="s">'gratis'</span>, music: <span class="s">'synth'</span>,
  scenes: [
    { ambiente: <span class="s">'sala-computo'</span>, programa: <span class="s">'codigo'</span>,
      rotulo: <span class="s">'MODO *SOMBRA*'</span>, rotuloEstilo: <span class="s">'cinetico'</span>,
      say: <span class="s">{{ t(`'Claroscuro viral y código vivo en pantalla.'`) }}</span>,
      capas: [{ tipo: <span class="s">'hotspot'</span>, texto: <span class="s">'CÓDIGO VIVO'</span> }] },
    { ambiente: <span class="s">'cancha-futbol'</span>, jugada: <span class="s">'gol'</span>,
      rotulo: <span class="s">'*GOL* EN VIVO'</span>, rotuloEstilo: <span class="s">'fondo-gigante'</span>,
      say: <span class="s">'Y cuando dices gol, la jugada sucede.'</span> },
  ],
};</code></pre>
				</div>
				<div class="flecha-grande" aria-hidden="true"><Icono nombre="flecha" /></div>
				<div class="resultado">
					<div class="tel tel-solo">
						<video :src="b('/clips/hero-sombra.mp4')" :poster="b('/clips/hero-sombra.jpg')" muted loop playsinline preload="none" />
					</div>
					<p class="pie-tel"><code v-if="comoPide === 'codigo'">npx morfeo render</code><template v-else>{{ t('Tu video') }}</template></p>
				</div>
			</div>
			<a :href="ir(comoPide === 'ia' ? '/guia/sin-programar' : '/guia/escenas')" class="enlace">{{ comoPide === 'ia' ? t('Empieza sin programar') : t('Cómo se escribe un guion') }} <Icono nombre="flecha" /></a>
		</section>

		<!-- QUÉ PUEDES HACER -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<h2>{{ t('Copia, pega y cámbialo.') }}</h2>
					<p class="sub-enc">{{ t('Mensajes listos para tu IA. Cambia el tema por el tuyo.') }}</p>
				</div>
				<a :href="ir('/guia/prompts')" class="enlace">{{ t('Todos los mensajes') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="hacer">
				<article v-for="h in PORTADA" :key="h.ruta" class="hacer-tarjeta">
					<div class="marco">
						<video v-if="h.clip" :src="b(`/clips/${h.clip}.mp4`)" :poster="b(`/clips/${h.clip}.jpg`)" muted loop playsinline preload="none" />
						<img v-else :src="b(`/img/${h.img}.jpg`)" alt="" loading="lazy" />
					</div>
					<h3><a :href="ir(h.ruta)">{{ L(h.titulo) }}</a></h3>
					<Copiar :texto="L(h.texto)" />
				</article>
			</div>
		</section>

		<!-- LO QUE DICE LA VOZ, PASA -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<h2>{{ t('Lo que dice la voz, pasa.') }}</h2>
					<p class="sub-enc">{{ t('Pide la escena con tus palabras y Morfeo la mueve justo cuando la voz lo dice.') }}</p>
				</div>
				<a :href="ir('/guia/dirigir-lugares')" class="enlace">{{ t('Cómo dirigir una escena') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="tira">
				<a v-for="s in PASA" :key="s.clip" :href="ir('/guia/dirigir-lugares')" class="tarjeta-estilo">
					<div class="marco">
						<video :src="b(`/clips/${s.clip}.mp4`)" :poster="b(`/clips/${s.clip}.jpg`)" muted loop playsinline preload="none" />
					</div>
					<span class="nombre-paso">{{ s.titulo }}</span>
					<span class="desc-estilo">{{ s.pide }}</span>
				</a>
			</div>
		</section>

		<!-- ESTILOS -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<h2>{{ t('Treinta y seis estilos, y los tuyos.') }}</h2>
				</div>
				<a :href="ir('/guia/estilos')" class="enlace">{{ t('Ver todos los estilos') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="filtros-estilo" role="tablist" :aria-label="t('Filtrar estilos por categoría')">
				<button v-for="f in FILTROS_ESTILO" :key="f.id" type="button" :class="['filtro-pill', {activo: filtroEstilo === f.id}]" @click="filtroEstilo = f.id">
					{{ f.nombre }}
				</button>
			</div>
			<div class="tira" ref="tira">
				<a v-for="e in estilosFiltrados" :key="e.nombre" :href="ir('/guia/estilos')" class="tarjeta-estilo">
					<div class="marco">
						<video v-if="e.clip" :src="b(`/clips/${e.clip}.mp4`)" :poster="b(`/clips/${e.clip}.jpg`)" muted loop playsinline preload="none" />
						<img v-else :src="b(`/img/${e.img}.jpg`)" :alt="`${t('Estilo')} ${e.nombre}`" loading="lazy" />
					</div>
					<code class="nombre-estilo">{{ e.nombre }}</code>
					<span class="desc-estilo">{{ e.desc }}</span>
				</a>
			</div>
		</section>

		<!-- LOOKS -->
		<section class="bloque looks">
			<div class="looks-par">
				<div class="looks-texto">
					<h2>{{ t('El mismo video, con otro acabado.') }}</h2>
					<p>{{ t('La misma historia en cómic, pixel art o plastilina. Toca uno y copia el mensaje.') }}</p>
					<div class="looks-botones" role="radiogroup" :aria-label="t('Acabado del video')">
						<button v-for="l in LOOKS" :key="l.id" type="button" role="radio" :aria-checked="look === l.id" :class="['look-boton', {activo: look === l.id}]" @click="elegirLook(l.id)">{{ l.nombre }}</button>
					</div>
					<div class="dile"><Copiar :texto="look === 'normal' ? t('Haz el mismo video con el acabado normal.') : `${t('Haz el mismo video con acabado')} «${LOOKS.find((l) => l.id === look)?.nombre}».`" /></div>
					<a :href="ir('/guia/looks')" class="enlace">{{ t('Ver los 16 acabados') }} <Icono nombre="flecha" /></a>
				</div>
				<div class="looks-tel">
					<div class="tel tel-look">
						<video :key="look" :src="b(`/clips/look-${look}.mp4`)" :poster="b(`/clips/look-${look}.jpg`)" muted loop playsinline autoplay preload="auto" />
						<span class="look-etiqueta">{{ LOOKS.find((l) => l.id === look)?.nombre }}</span>
					</div>
				</div>
			</div>
		</section>

		<!-- A LA MEDIDA -->
		<section class="bloque medida">
			<div class="medida-par">
				<div class="medida-tel">
					<div class="tel tel-medida">
						<video :src="b('/clips/estadio.mp4')" :poster="b('/clips/estadio.jpg')" muted loop playsinline preload="none" />
					</div>
					<span class="medida-sello">{{ t('Hecho a la medida') }}</span>
				</div>
				<div class="medida-texto">
					<h2>{{ t('Si no existe, tu IA lo construye.') }}</h2>
					<p>{{ t('¿Un estadio que se arma pieza por pieza? ¿El tablero de tu juego? Descríbelo. Tu IA lo hace y queda guardado para el siguiente video.') }}</p>
					<div class="dile">
						<Copiar :texto="t('Constrúyeme un estadio que se arme pieza por pieza y enséñamelo antes de usarlo.')" />
						<Copiar :texto="t('Guárdalo para usarlo en otros videos, y haz una versión de noche.')" />
					</div>
					<a :href="ir('/guia/elementos-propios')" class="enlace">{{ t('Elementos a la medida') }} <Icono nombre="flecha" /></a>
				</div>
			</div>
		</section>

		<!-- TODO INCLUIDO -->
		<section class="bloque">
			<div class="encabezado">
				<h2>{{ t('Todo incluido') }}</h2>
			</div>
			<div class="rejilla">
				<a v-for="c in CAPACIDADES" :key="c.titulo" :href="ir(c.ruta)" class="capacidad">
					<span class="cap-icono"><Icono :nombre="c.icono" /></span>
					<h3>{{ c.titulo }}</h3>
					<p>{{ c.texto }}</p>
				</a>
			</div>
		</section>

		<!-- COMPARATIVA -->
		<section class="bloque">
			<div class="encabezado">
				<h2>{{ t('Lo que cuesta un video.') }}</h2>
			</div>
			<div class="comparativa">
				<div class="comp-card">
					<span class="comp-sub">{{ t('Editor freelance') }}</span>
					<b>{{ t('$300–$1,000 / mes') }}</b>
					<ul>
						<li>{{ t('Entregas lentas y costos recurrentes') }}</li>
						<li>{{ t('Cambiar un dato cuesta otra revisión') }}</li>
						<li>{{ t('Sin escalabilidad diaria') }}</li>
					</ul>
				</div>
				<div class="comp-card">
					<span class="comp-sub">{{ t('Packs de prompts de pago') }}</span>
					<b>{{ t('$15–$30 USD') }}</b>
					<ul>
						<li>{{ t('Solo son textos: el programa lo pones tú') }}</li>
						<li>{{ t('Sin lugares ni personajes listos') }}</li>
						<li>{{ t('Si algo falla, lo arreglas tú') }}</li>
					</ul>
				</div>
				<div class="comp-card pro">
					<span class="comp-badge">{{ t('GRATIS') }}</span>
					<span class="comp-sub">Morfeo</span>
					<b>{{ t('$0 USD') }} <small>{{ t('(apoyo opcional)') }}</small></b>
					<ul>
						<li>{{ t('36 estilos y 113 lugares listos') }}</li>
						<li>{{ t('Voz gratis en tu computadora, o la que ya pagas') }}</li>
						<li>{{ t('Abierto: tu IA le agrega lo que falte') }}</li>
					</ul>
					<button type="button" class="boton principal comp-btn" @click="modalDonar = true">{{ t('Instalar gratis ahora') }} <Icono nombre="flecha" /></button>
				</div>
			</div>
		</section>

		<!-- VERSIONES + INSTALAR -->
		<section class="bloque dos">
			<div>
				<h2>{{ t('Versiones recientes') }}</h2>
				<Versiones :limite="3" />
				<a :href="ir('/historial')" class="enlace mas">{{ t('Todas las versiones') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="instalar">
				<h2>{{ t('Tu primer video en minutos') }}</h2>
				<div class="filtros-estilo" role="group" :aria-label="t('Cómo lo instalas')">
					<button type="button" :aria-pressed="comoInstala === 'ia'" :class="['filtro-pill', {activo: comoInstala === 'ia'}]" @click="comoInstala = 'ia'">{{ t('Con tu IA') }}</button>
					<button type="button" :aria-pressed="comoInstala === 'codigo'" :class="['filtro-pill', {activo: comoInstala === 'codigo'}]" @click="comoInstala = 'codigo'">{{ t('Con comandos') }}</button>
				</div>
				<template v-if="comoInstala === 'ia'">
					<p class="sub-enc">{{ t('Abre una carpeta vacía con tu IA y pega esto:') }}</p>
					<div class="dile"><Copiar :texto="L(INSTALAR)" /></div>
				</template>
				<ol v-else class="pasos">
					<li v-for="(p, i) in PASOS" :key="p.cmd">
						<span class="paso-num">{{ i + 1 }}</span>
						<div>
							<code>{{ p.cmd }}</code>
							<span>{{ p.nota }}</span>
						</div>
					</li>
				</ol>
				<a :href="ir(comoInstala === 'ia' ? '/guia/sin-programar' : '/guia/empezar')" class="boton principal">{{ t('Ver paso a paso') }} <Icono nombre="flecha" /></a>
			</div>
		</section>

		<!-- PREGUNTAS FRECUENTES -->
		<section class="bloque faq-bloque">
			<div class="encabezado">
				<h2>{{ t('Preguntas frecuentes') }}</h2>
			</div>
			<div class="faq-lista">
				<details v-for="(f, i) in FAQS" :key="f.q" class="faq-item" :open="i === 0">
					<summary>{{ f.q }}</summary>
					<p>{{ f.a }}</p>
				</details>
			</div>
		</section>

		<!-- APOYO -->
		<section class="bloque apoyo-bloque">
			<Apoyo variante="grande" />
		</section>

		<DonarModal :abierto="modalDonar" @cerrar="modalDonar = false" />
	</div>
</template>

<style scoped>
.inicio {
	--ancho: 1200px;
	overflow-x: clip;
}
section {
	max-width: var(--ancho);
	margin: 0 auto;
	padding: 0 24px;
}

/* PORTADA */
.portada {
	position: relative;
	display: grid;
	grid-template-columns: 1.05fr 1fr;
	align-items: center;
	gap: 40px;
	min-height: calc(100vh - var(--vp-nav-height));
	padding-top: 40px;
	padding-bottom: 72px;
}
.portada::before {
	content: '';
	position: absolute;
	inset: -10% -30% 0;
	z-index: -1;
	background:
		radial-gradient(40% 50% at 78% 45%, color-mix(in srgb, var(--m-acento) 26%, transparent), transparent 70%),
		radial-gradient(30% 40% at 60% 80%, color-mix(in srgb, var(--m-amarillo) 14%, transparent), transparent 70%);
	filter: blur(10px);
}
.grano {
	position: absolute;
	inset: 0 -30%;
	z-index: -1;
	opacity: 0.06;
	pointer-events: none;
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.aviso {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	padding: 6px 14px 6px 10px;
	border: 1px solid var(--m-linea-fuerte);
	border-radius: 99px;
	font-size: 13px;
	color: var(--m-tenue);
	text-decoration: none;
	background: color-mix(in srgb, var(--m-fondo) 70%, transparent);
	backdrop-filter: blur(6px);
	transition: border-color 0.2s, color 0.2s;
	animation: subir 0.7s both;
}
.aviso:hover {
	border-color: var(--m-acento);
	color: var(--m-tinta);
}
.aviso span:nth-child(2) {
	font-family: var(--m-mono);
	color: var(--m-tinta);
	font-weight: 600;
}
.aviso-punto {
	width: 8px;
	height: 8px;
	border-radius: 50%;
	background: var(--m-acento);
	box-shadow: 0 0 0 4px color-mix(in srgb, var(--m-acento) 25%, transparent);
}
.aviso-sep {
	width: 1px;
	height: 12px;
	background: var(--m-linea-fuerte);
}
.aviso-flecha {
	font-size: 14px;
}
.inicio .titular {
	font-family: var(--m-display);
	font-weight: 800;
	font-size: clamp(46px, 6.6vw, 92px);
	line-height: 0.98;
	letter-spacing: -0.035em;
	margin: 28px 0 24px;
	color: var(--m-tinta);
	animation: subir 0.8s 0.08s both;
}
.w {
	display: inline-block;
	margin-right: 0.14em;
	padding: 0 0.06em;
	border-radius: 0.12em;
	transition: background 0.18s, color 0.18s, transform 0.18s;
}
.w.acento:not(.dicha) {
	color: var(--m-acento);
}
.w.dicha {
	background: var(--m-amarillo);
	color: #0b0b0f;
	transform: translateY(-0.03em) scale(1.03);
}
.bajada {
	font-size: 19px;
	line-height: 1.6;
	color: var(--m-tenue);
	max-width: 34em;
	margin: 0 0 32px;
	animation: subir 0.8s 0.16s both;
}
.acciones {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	animation: subir 0.8s 0.24s both;
}
.boton {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	height: 48px;
	padding: 0 22px;
	border-radius: 12px;
	font-weight: 600;
	font-size: 15.5px;
	text-decoration: none !important;
	transition: transform 0.15s, box-shadow 0.2s, background 0.2s;
}
.principal {
	background: var(--m-relleno);
	color: var(--m-sobre-relleno) !important;
	box-shadow: 0 10px 30px -10px color-mix(in srgb, var(--m-acento) 70%, transparent);
}
.principal:hover {
	transform: translateY(-1px);
	background: var(--m-relleno-2);
}
.comando {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	height: 48px;
	padding: 0 8px 0 16px;
	border-radius: 12px;
	border: 1px solid var(--m-linea-fuerte);
	background: var(--m-panel);
	font-size: 15px;
	font-weight: 600;
	color: var(--m-tinta);
	cursor: pointer;
	transition: border-color 0.2s;
}
.comando:hover {
	border-color: var(--m-tenue);
}
.prompt {
	color: var(--m-acento);
}
.copiar {
	display: grid;
	place-items: center;
	width: 32px;
	height: 32px;
	border-radius: 8px;
	background: var(--m-hover);
	font-size: 16px;
	color: var(--m-tenue);
}
.cuentas {
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
	margin-top: 22px;
	animation: subir 0.8s 0.28s both;
}
.cuenta {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 9px 16px 9px 12px;
	border-radius: 99px;
	border: 1px solid var(--m-linea-fuerte);
	background: var(--m-panel);
	color: var(--m-tinta) !important;
	text-decoration: none !important;
	font-size: 14px;
	transition: border-color 0.2s, transform 0.2s;
}
.cuenta:hover {
	border-color: var(--m-acento);
	transform: translateY(-1px);
}
.cuenta svg {
	width: 18px;
	height: 18px;
	color: var(--m-acento);
}
.cuenta.estrella svg {
	color: #f5b301;
}
.cuenta b {
	font-family: var(--m-display);
	font-size: 17px;
	font-variant-numeric: tabular-nums;
}
.cuenta span {
	color: var(--m-tenue);
}
.datos {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 0;
	list-style: none;
	padding: 0;
	margin: 40px 0 0;
	max-width: 560px;
	border-top: 1px solid var(--m-linea);
	animation: subir 0.8s 0.32s both;
}
.datos li {
	margin: 0;
	padding: 14px 14px 0 0;
	display: flex;
	flex-direction: column;
	gap: 2px;
}
.datos li + li {
	padding-left: 14px;
	border-left: 1px solid var(--m-linea);
}
.datos b {
	font-family: var(--m-display);
	font-size: 28px;
	line-height: 1;
	color: var(--m-tinta);
	font-weight: 800;
}
.datos span {
	font-size: 13px;
	line-height: 1.3;
	color: var(--m-tenue);
}
.gratis {
	margin: 18px 0 0;
	font-size: 14px;
	color: var(--m-tenue);
	animation: subir 0.8s 0.4s both;
}
.gratis b {
	color: var(--m-acento);
}

/* teléfonos */
.escenario {
	position: relative;
	height: min(640px, 72vh);
	animation: aparecer 1.1s 0.2s both;
}
.tel {
	position: absolute;
	aspect-ratio: 9 / 16;
	border-radius: 30px;
	padding: 7px;
	background: linear-gradient(160deg, #2a2733, #0b0a10);
	box-shadow:
		0 0 0 1px rgba(255, 255, 255, 0.08) inset,
		0 40px 80px -30px rgba(0, 0, 0, 0.6),
		0 18px 40px -20px rgba(0, 0, 0, 0.5);
}
.tel video {
	width: 100%;
	height: 100%;
	object-fit: cover;
	border-radius: 24px;
	display: block;
	background: #111;
}
.tel-centro {
	height: 100%;
	left: 50%;
	top: 0;
	transform: translateX(-50%);
	z-index: 3;
}
.tel-izq,
.tel-der {
	height: 78%;
	top: 12%;
	z-index: 2;
	filter: saturate(0.9);
}
.tel-izq {
	left: 2%;
	transform: rotate(-8deg);
}
.tel-der {
	right: 2%;
	transform: rotate(7deg);
}
.marca {
	position: absolute;
	z-index: 4;
	font-family: var(--m-display);
	font-weight: 800;
	font-size: 13px;
	letter-spacing: 0.08em;
	padding: 7px 12px;
	border-radius: 9px;
	color: var(--m-sobre-relleno);
	background: var(--m-relleno);
	box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.5);
	animation: flotar 5s ease-in-out infinite;
}
.marca::after {
	content: '';
	position: absolute;
	width: 10px;
	height: 10px;
	background: inherit;
	transform: rotate(45deg);
}

/* video de presentación: con sonido y controles, no se reproduce solo; capítulos al lado */
.presentacion-par,
.looks-par,
.medida-par {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr);
	align-items: center;
	gap: clamp(40px, 7vw, 110px);
}
.tel.tel-video {
	position: relative;
	height: min(700px, 80vh);
}
.presentacion-texto h2,
.looks-texto h2,
.medida-texto h2 {
	margin: 0 0 14px;
}
.presentacion-bajada {
	max-width: 460px;
	color: var(--m-tenue);
	margin: 0 0 28px;
}
.capitulos {
	list-style: none;
	padding: 0;
	margin: 0;
	border-top: 1px solid var(--m-linea);
	max-width: 520px;
}
.capitulos li {
	margin: 0;
	border-bottom: 1px solid var(--m-linea);
}
.capitulo {
	display: flex;
	align-items: baseline;
	gap: 18px;
	width: 100%;
	padding: 14px 6px;
	text-align: left;
	font: inherit;
	color: var(--m-tenue);
	cursor: pointer;
	transition:
		color 0.2s,
		padding-left 0.25s;
}
.capitulo:hover,
.capitulo.activo {
	color: var(--m-tinta);
	padding-left: 14px;
}
.capitulo.activo .cap-tiempo {
	color: var(--m-acento);
}
.cap-tiempo {
	font-family: var(--m-mono);
	font-size: 13px;
	min-width: 40px;
	font-variant-numeric: tabular-nums;
}
.cap-titulo {
	flex: 1;
	font-family: var(--m-display);
	font-weight: 700;
	font-size: 19px;
}

/* looks: el teléfono cambia de look */
.looks-par {
	grid-template-columns: minmax(0, 1fr) auto;
}
.looks-texto > p {
	max-width: 480px;
	color: var(--m-tenue);
}
.looks-botones {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	margin: 26px 0 22px;
	max-width: 540px;
}
.look-boton {
	font: inherit;
	font-size: 14px;
	font-weight: 600;
	padding: 8px 16px;
	border-radius: 99px;
	border: 1px solid var(--m-linea-fuerte);
	color: var(--m-tinta);
	background: transparent;
	cursor: pointer;
	transition:
		background 0.2s,
		color 0.2s,
		border-color 0.2s,
		transform 0.2s;
}
.look-boton:hover {
	border-color: var(--m-acento);
	transform: translateY(-1px);
}
.look-boton.activo {
	background: var(--m-relleno);
	border-color: var(--m-relleno);
	color: var(--m-sobre-relleno);
}
.dile {
	display: grid;
	gap: 10px;
	max-width: 540px;
	margin: 0 0 26px;
}
.medida-texto .dile {
	margin-top: 24px;
}
.ayuda {
	max-width: 520px;
	margin: 14px 0 0;
	font-size: 14.5px;
	line-height: 1.5;
	color: var(--m-tenue);
}
.ayuda a {
	color: var(--m-tinta);
	text-decoration: underline;
	text-underline-offset: 3px;
}
.hacer-tarjeta h3 a {
	color: inherit;
	text-decoration: none;
}
.hacer-tarjeta h3 a:hover {
	text-decoration: underline;
}
.tel.tel-look {
	position: relative;
	height: min(620px, 76vh);
	transform: rotate(-2deg);
}
.look-etiqueta {
	position: absolute;
	right: -22px;
	top: 38px;
	padding: 6px 14px;
	border-radius: 99px;
	background: var(--m-amarillo);
	color: #0b0b0f;
	font-family: var(--m-display);
	font-weight: 800;
	font-size: 15px;
	transform: rotate(6deg);
	box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.5);
}

/* a la medida */
.medida-tel {
	position: relative;
}
.tel.tel-medida {
	position: relative;
	height: min(620px, 76vh);
	transform: rotate(2deg);
}
.medida-sello {
	position: absolute;
	left: -26px;
	bottom: 70px;
	padding: 8px 16px;
	border: 3px solid var(--m-acento);
	border-radius: 10px;
	color: var(--m-acento);
	background: color-mix(in srgb, var(--m-fondo) 85%, transparent);
	font-family: var(--m-display);
	font-weight: 800;
	font-size: 15px;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	transform: rotate(-8deg);
}
.medida-texto > p {
	max-width: 520px;
	color: var(--m-tenue);
}

/* BLOQUES */
.bloque {
	padding-top: 96px;
	padding-bottom: 8px;
}
.encabezado {
	max-width: 720px;
	margin-bottom: 40px;
}
.fila-enc {
	max-width: none;
	display: flex;
	justify-content: space-between;
	align-items: flex-end;
	gap: 24px;
	flex-wrap: wrap;
}
.ceja {
	font-family: var(--m-mono);
	font-size: 12.5px;
	letter-spacing: 0.14em;
	text-transform: uppercase;
	color: var(--m-acento);
	margin: 0 0 12px;
}
.inicio h2 {
	font-family: var(--m-display);
	font-weight: 800;
	font-size: clamp(30px, 4vw, 46px);
	line-height: 1.05;
	letter-spacing: -0.03em;
	margin: 0 0 16px;
	color: var(--m-tinta);
	border: 0;
	padding: 0;
}
.encabezado p:not(.ceja) {
	font-size: 17px;
	line-height: 1.6;
	color: var(--m-tenue);
	margin: 0;
}
.enlace {
	display: inline-flex;
	align-items: center;
	gap: 8px;
	font-weight: 600;
	color: var(--m-tinta) !important;
	text-decoration: none !important;
	border-bottom: 2px solid var(--m-acento);
	padding-bottom: 2px;
}
.enlace:hover {
	color: var(--m-acento) !important;
}

/* guion → video */
.guion-par {
	display: grid;
	grid-template-columns: minmax(0, 1.5fr) auto minmax(0, 0.7fr);
	align-items: center;
	gap: 28px;
}
.codigo {
	border-radius: 18px;
	background: #13111b;
	border: 1px solid rgba(255, 255, 255, 0.07);
	box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.55);
	overflow: hidden;
}
.codigo-barra {
	display: flex;
	align-items: center;
	gap: 7px;
	padding: 12px 16px;
	border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.codigo-barra span {
	width: 11px;
	height: 11px;
	border-radius: 50%;
	background: #3a3645;
}
.codigo-barra em {
	margin-left: 10px;
	font-style: normal;
	font-family: var(--m-mono);
	font-size: 12.5px;
	color: #8d879c;
}
.codigo pre {
	margin: 0;
	padding: 20px 22px 24px;
	overflow-x: auto;
	font-family: var(--m-mono);
	font-size: 13.5px;
	line-height: 1.7;
	color: #e9e4f2;
}
.codigo code {
	background: none !important;
	padding: 0 !important;
	color: inherit !important;
	font-size: inherit !important;
}
.k {
	color: #c6f432;
}
.s {
	color: #ffd166;
}
.n {
	color: #7fd1ff;
}
.flecha-grande {
	font-size: 34px;
	color: var(--m-acento);
}
.resultado {
	display: flex;
	flex-direction: column;
	align-items: center;
}
.tel-solo {
	position: relative;
	width: 100%;
	max-width: 260px;
	transform: rotate(2deg);
}
.pie-tel {
	margin-top: 18px;
	font-size: 14px;
}

/* tira de estilos */
.tira {
	display: grid;
	grid-auto-flow: column;
	grid-auto-columns: 200px;
	gap: 18px;
	overflow-x: auto;
	padding: 4px 24px 24px;
	margin: 0 -24px;
	scroll-snap-type: x mandatory;
	scrollbar-width: thin;
}
.tarjeta-estilo {
	scroll-snap-align: start;
	text-decoration: none !important;
	color: inherit !important;
}
.marco {
	aspect-ratio: 9 / 16;
	border-radius: 18px;
	overflow: hidden;
	background: var(--m-panel);
	border: 1px solid var(--m-linea);
	transition: transform 0.25s, box-shadow 0.25s;
}
.tarjeta-estilo:hover .marco {
	transform: translateY(-4px);
	box-shadow: 0 24px 40px -24px rgba(0, 0, 0, 0.5);
}
.marco video,
.marco img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	margin: 0;
}
.nombre-estilo {
	display: inline-block;
	margin-top: 14px;
	font-family: var(--m-mono);
	font-size: 14px !important;
	font-weight: 600;
	color: var(--m-tinta) !important;
	background: none !important;
	padding: 0 !important;
}
.desc-estilo {
	display: block;
	font-size: 13.5px;
	line-height: 1.45;
	color: var(--m-tenue);
	margin-top: 4px;
}

/* lugares y coherencia */
.sub-enc {
	max-width: 620px;
	margin: 10px 0 0;
	color: var(--m-tenue);
	font-size: 15.5px;
	line-height: 1.55;
}

/* capacidades */
.rejilla {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	border-top: 1px solid var(--m-linea);
	border-left: 1px solid var(--m-linea);
}
.capacidad {
	padding: 28px 24px 30px;
	border-right: 1px solid var(--m-linea);
	border-bottom: 1px solid var(--m-linea);
	transition: background 0.2s;
}
.capacidad:hover {
	background: var(--m-hover);
}
.cap-icono {
	display: grid;
	place-items: center;
	width: 44px;
	height: 44px;
	border-radius: 12px;
	font-size: 22px;
	color: var(--m-acento);
	background: color-mix(in srgb, var(--m-acento) 12%, transparent);
	margin-bottom: 18px;
}
.capacidad h3 {
	font-family: var(--m-display);
	font-size: 18px;
	font-weight: 700;
	margin: 0 0 8px;
	color: var(--m-tinta);
}
.capacidad p {
	margin: 0;
	font-size: 14.5px;
	line-height: 1.55;
	color: var(--m-tenue);
}

/* con tu IA */
.chat {
	border-radius: 20px;
	background: #15121c;
	border: 1px solid var(--m-linea-fuerte);
	overflow: hidden;
	box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.5);
}
.chat-cuerpo {
	display: flex;
	flex-direction: column;
	gap: 14px;
	padding: 22px 22px 26px;
}
.globo {
	align-self: flex-end;
	max-width: 85%;
	margin: 0;
	padding: 10px 16px;
	border-radius: 16px 16px 4px 16px;
	background: var(--m-relleno);
	color: var(--m-sobre-relleno);
	font-weight: 600;
	font-size: 15px;
	line-height: 1.4;
}
.hecho {
	list-style: none;
	margin: 0;
	padding: 0;
	display: grid;
	gap: 8px;
}
.hecho li {
	display: flex;
	align-items: baseline;
	gap: 10px;
	margin: 0;
	font-size: 14.5px;
	line-height: 1.45;
	color: #d9d3e2;
}
.hecho li :deep(svg) {
	flex: none;
	color: #5adc6e;
	transform: translateY(2px);
}
.skills {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 14px;
}

/* catálogo */
.cifra {
	display: flex;
	flex-direction: column;
	gap: 6px;
	padding: 30px 24px 28px;
	border-right: 1px solid var(--m-linea);
	border-bottom: 1px solid var(--m-linea);
}
.cifra b {
	font-family: var(--m-display);
	font-weight: 800;
	font-size: clamp(44px, 5.4vw, 68px);
	line-height: 1;
	letter-spacing: -0.04em;
	color: var(--m-tinta);
	font-variant-numeric: tabular-nums;
}
.cifra span {
	font-weight: 600;
	font-size: 15.5px;
	line-height: 1.35;
	color: var(--m-tinta);
}
.cifra small {
	font-size: 13.5px;
	line-height: 1.45;
	color: var(--m-tenue);
}

/* versiones + instalar */
.dos {
	display: grid;
	grid-template-columns: 1.1fr 1fr;
	gap: 64px;
	padding-bottom: 24px;
}
.apoyo-bloque {
	padding-top: 56px;
	padding-bottom: 120px;
}
.mas {
	margin-top: 20px;
}
.instalar {
	padding: 36px;
	border-radius: 24px;
	background: var(--m-panel);
	border: 1px solid var(--m-linea);
	align-self: start;
}
.pasos {
	list-style: none;
	padding: 0;
	margin: 8px 0 28px;
}
.pasos li {
	display: flex;
	gap: 16px;
	padding: 16px 0;
	border-bottom: 1px dashed var(--m-linea-fuerte);
	margin: 0;
}
.paso-num {
	flex: none;
	display: grid;
	place-items: center;
	width: 30px;
	height: 30px;
	border-radius: 50%;
	font-family: var(--m-display);
	font-weight: 800;
	font-size: 14px;
	background: var(--m-amarillo);
	color: #0b0b0f;
}
.pasos code {
	display: block;
	font-family: var(--m-mono);
	font-size: 14.5px !important;
	color: var(--m-tinta) !important;
	background: none !important;
	padding: 0 !important;
	margin-bottom: 4px;
}
.pasos span:not(.paso-num) {
	font-size: 14px;
	color: var(--m-tenue);
}

@keyframes subir {
	from {
		opacity: 0;
		transform: translateY(14px);
	}
}
@keyframes aparecer {
	from {
		opacity: 0;
		transform: translateY(30px) scale(0.97);
	}
}
@keyframes flotar {
	50% {
		transform: translateY(-8px);
	}
}
@media (prefers-reduced-motion: reduce) {
	.inicio *,
	.inicio *::before {
		animation: none !important;
		transition: none !important;
	}
}

@media (max-width: 1000px) {
	.portada {
		grid-template-columns: 1fr;
		min-height: 0;
		padding-top: 32px;
	}
	.escenario {
		height: 520px;
		max-width: 520px;
		width: 100%;
		margin: 0 auto;
	}
	.rejilla {
		grid-template-columns: repeat(2, 1fr);
	}
	.dos {
		grid-template-columns: 1fr;
		gap: 56px;
	}
	.guion-par,
	.presentacion-par,
	.looks-par,
	.medida-par {
		grid-template-columns: 1fr;
	}
	.presentacion-par .tel-video,
	.looks-tel,
	.medida-tel {
		justify-self: center;
	}
	.looks-tel {
		order: -1;
	}
	.flecha-grande {
		transform: rotate(90deg);
		justify-self: center;
	}
}
@media (max-width: 560px) {
	section {
		padding: 0 16px;
	}
	.tel.tel-video,
	.tel.tel-look,
	.tel.tel-medida {
		height: min(520px, 70vh);
	}
	.look-etiqueta {
		right: 10px;
		top: 18px;
	}
	.medida-sello {
		left: -6px;
	}
	.datos b {
		font-size: 24px;
	}
	.tira {
		margin: 0 -16px;
		padding: 4px 16px 24px;
		grid-auto-columns: 160px;
	}
	.escenario {
		height: 440px;
	}
	.tel-izq,
	.tel-der {
		height: 70%;
		top: 16%;
	}
	.tel-izq {
		left: -4%;
	}
	.tel-der {
		right: -4%;
	}
	.rejilla,
	.skills {
		grid-template-columns: 1fr;
	}
	.bajada {
		font-size: 17px;
	}
	.comando {
		width: 100%;
		justify-content: space-between;
	}
	.instalar {
		padding: 24px 20px;
	}
	.bloque {
		padding-top: 72px;
	}
	.codigo pre {
		font-size: 12px;
	}
}

/* prompt animado, comparativa y filtros */
.prompt-vivo {
	display: flex;
	align-items: center;
	gap: 10px;
	margin: 18px 0 16px;
	padding: 12px 16px;
	border-radius: 14px;
	border: 1.5px solid var(--m-linea-fuerte);
	background: color-mix(in srgb, var(--m-panel) 88%, transparent);
	font-size: 14px;
	color: var(--m-tinta);
	min-height: 48px;
}
.prompt-ico {
	color: #f5b70a;
	font-size: 16px;
	flex: none;
}
.prompt-txt {
	line-height: 1.35;
}
.prompt-cur {
	display: inline-block;
	width: 2px;
	height: 1em;
	background: var(--m-acento, #6366f1);
	margin-left: 3px;
	vertical-align: -2px;
	animation: parpadeoCur 0.9s steps(2) infinite;
}
@keyframes parpadeoCur {
	50% {
		opacity: 0;
	}
}
.comparativa {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 18px;
	margin-top: 28px;
}
.comp-card {
	position: relative;
	border: 1px solid var(--m-linea-fuerte);
	border-radius: 20px;
	padding: 24px;
	background: var(--m-panel);
	display: flex;
	flex-direction: column;
	gap: 10px;
}
.comp-card.pro {
	border: 2px solid #ffdd00;
	background:
		radial-gradient(80% 100% at 100% 0%, color-mix(in srgb, #ffdd00 14%, transparent), transparent 60%),
		var(--m-panel);
	box-shadow: 0 20px 50px -28px rgba(255, 221, 0, 0.45);
}
.comp-badge {
	align-self: flex-start;
	background: #ffdd00;
	color: #1a1404;
	font-family: var(--vp-font-family-mono);
	font-size: 10.5px;
	font-weight: 900;
	letter-spacing: 0.08em;
	padding: 3px 10px;
	border-radius: 99px;
}
.comp-sub {
	font-size: 13.5px;
	font-weight: 700;
	color: var(--m-tenue);
}
.comp-card b {
	font-family: var(--m-display);
	font-size: 26px;
	letter-spacing: -0.02em;
}
.comp-card b small {
	font-size: 13px;
	font-weight: 600;
	color: var(--m-tenue);
}
.comp-card ul {
	margin: 6px 0 0 !important;
	padding-left: 18px !important;
	display: flex;
	flex-direction: column;
	gap: 6px;
	font-size: 13.5px;
	color: var(--m-tenue);
}
.comp-btn {
	margin-top: auto;
	justify-content: center;
}
.filtros-estilo {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	margin: 14px 0 18px;
}
.filtro-pill {
	padding: 7px 14px;
	border-radius: 999px;
	border: 1px solid var(--m-linea-fuerte);
	background: var(--m-panel);
	color: var(--m-tenue);
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
	transition: border-color 0.15s, color 0.15s, background 0.15s;
}
.filtro-pill:hover,
.filtro-pill.activo {
	border-color: var(--m-acento, #6366f1);
	color: var(--m-tinta);
	background: color-mix(in srgb, var(--m-acento, #6366f1) 16%, var(--m-panel));
}
.flujo-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 16px;
	margin: 24px 0 32px;
}
.flujo-card {
	border: 1px solid var(--m-linea-fuerte);
	border-radius: 18px;
	padding: 20px;
	background: var(--m-panel);
}
.flujo-num {
	display: inline-block;
	font-family: var(--vp-font-family-mono);
	font-size: 12px;
	font-weight: 900;
	color: var(--m-acento, #6366f1);
	background: color-mix(in srgb, var(--m-acento, #6366f1) 14%, transparent);
	padding: 3px 10px;
	border-radius: 999px;
	margin-bottom: 10px;
}
.flujo-card h3 {
	margin: 0 0 8px !important;
	font-family: var(--m-display);
	font-size: 18px;
	line-height: 1.25;
}
.flujo-card p {
	margin: 0 !important;
	font-size: 14px;
	line-height: 1.5;
	color: var(--m-tenue);
}
.faq-lista {
	display: flex;
	flex-direction: column;
	gap: 12px;
	margin-top: 22px;
}
.faq-item {
	border: 1px solid var(--m-linea-fuerte);
	border-radius: 16px;
	padding: 16px 20px;
	background: var(--m-panel);
}
.faq-item summary {
	cursor: pointer;
	font-family: var(--m-display);
	font-size: 17px;
	font-weight: 700;
	color: var(--m-tinta);
	list-style: none;
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 12px;
}
.faq-item summary::-webkit-details-marker {
	display: none;
}
.faq-item summary::after {
	content: '+';
	font-family: var(--vp-font-family-mono);
	font-size: 20px;
	color: var(--m-tenue);
	flex: none;
}
.faq-item[open] summary::after {
	content: '−';
	color: var(--m-acento, #6366f1);
}
.faq-item p {
	margin: 12px 0 0 !important;
	font-size: 14.5px;
	line-height: 1.6;
	color: var(--m-tenue);
}
@media (max-width: 960px) {
	.flujo-grid,
	.comparativa {
		grid-template-columns: 1fr;
	}
}

/* qué puedes hacer */
.hacer {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 28px 20px;
}
.hacer-tarjeta {
	color: inherit;
	text-decoration: none;
	min-width: 0;
}
.hacer-tarjeta .marco {
	aspect-ratio: 4 / 3;
}
.hacer-tarjeta h3 {
	margin: 14px 0 10px;
	font-family: var(--m-display);
	font-size: 20px;
	font-weight: 700;
	line-height: 1.25;
}
.nombre-paso {
	margin-top: 12px;
	font-weight: 600;
	font-size: 15.5px;
}
.capacidad {
	color: inherit;
	text-decoration: none;
}
.guion .filtros-estilo {
	margin-top: 36px;
}
@media (max-width: 900px) {
	.hacer {
		grid-template-columns: repeat(2, 1fr);
		gap: 22px 14px;
	}
	.hacer-tarjeta h3 {
		font-size: 17px;
	}
}
@media (max-width: 560px) {
	.rejilla {
		gap: 0;
		border: 0;
	}
	.capacidad {
		display: grid;
		grid-template-columns: 40px 1fr;
		column-gap: 14px;
		padding: 14px 0;
		border: 0;
		border-top: 1px solid var(--m-linea);
		border-radius: 0;
		background: none;
		box-shadow: none;
	}
	.cap-icono {
		grid-row: span 2;
		margin: 0;
	}
	.capacidad h3 {
		margin: 0;
	}
}
@media (max-width: 640px) {
	.hacer {
		display: flex;
		gap: 14px;
		margin-inline: -20px;
		padding-inline: 20px;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: 20px;
	}
	.hacer-tarjeta {
		flex: 0 0 82%;
		scroll-snap-align: start;
	}
}
</style>

<script setup lang="ts">
import {computed, onMounted, onBeforeUnmount, ref} from 'vue';
import {withBase} from 'vitepress';
import {useIdioma} from './idioma';
import Icono from './Icono.vue';
import Versiones from './Versiones.vue';
import Apoyo from './Apoyo.vue';
import DonarModal from './DonarModal.vue';
import {VERSIONES} from './versiones';

const {t, tx, ir, ingles} = useIdioma();
const actual = VERSIONES[0].v;
const b = (p: string) => withBase(p);
const modalDonar = ref(false);

// Prompt animado en la portada (muestra cómo se pide cualquier video con una frase)
const PROMPTS = tx([
	'Hazme un relato de terror a las 3 AM con zoom al rostro y cámara CCTV…',
	'Crea un explicador estilo papel con stickers sobre cómo funciona el Wi-Fi…',
	'Narra un partido de Fórmula 1 con marcador TV y rebase en la última vuelta…',
	'Haz un storytime estilo Roblox sobre el origen secreto de Minecraft…',
	'Crea un video claroscuro viral con subtítulos cinéticos y hotspots 3D…',
]);
const promptTexto = ref(PROMPTS[0]);
let relojPrompt: ReturnType<typeof setInterval> | undefined;

// el titular se "dice" palabra por palabra, como los subtítulos de Morfeo
const TITULAR = t('Escribe el guion. Morfeo hace el video.').split(' ');
const palabra = ref(-1);
let reloj: ReturnType<typeof setInterval> | undefined;

const comando = 'npx morfeo nuevo mi-canal';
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
		await navigator.clipboard.writeText(comando);
		copiado.value = true;
		setTimeout(() => (copiado.value = false), 1600);
	} catch {}
}

// video de la presentación (5.6.1): capítulos que saltan a cada parte
const presentacion = ref<HTMLVideoElement | null>(null);
const tiempo = ref(0);
const CAPITULOS = tx([
	{t: 0, titulo: 'Qué es Morfeo 5.6'},
	{t: 6.6, titulo: 'Lip-sync real y pantallas 2D vivas', nuevo: true},
	{t: 13.2, titulo: '31 estilos, 97 mundos 3D y deportes'},
	{t: 19.6, titulo: 'Modo terror, papel y sombra', nuevo: true},
	{t: 25.6, titulo: 'Con Antigravity, Claude Code y Codex'},
	{t: 33.3, titulo: 'Voces gratis (Edge/TikTok) o ElevenLabs'},
	{t: 40.4, titulo: 'Cómo instalar gratis en un comando'},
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

// el mismo video en otro look: se cambia solo hasta que la persona elige uno (11 looks en 5.6)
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

const ECOSISTEMA = tx([
	'Antigravity',
	'Claude Code',
	'Codex',
	'ElevenLabs API & MCP',
	'Edge & TikTok TTS Gratis',
	'Whisper',
	'Three.js',
	'Shorts · TikTok · Reels',
]);

const FLUJO_PASOS = tx([
	{num: '01', titulo: 'Pide la idea o escribe el guion', texto: 'Dile a tu IA qué video quieres (o escribe un archivo .mjs). Morfeo define el mundo, el reparto y el gancho en segundos.'},
	{num: '02', titulo: 'Dirige 3D, 2D, voz y lip-sync', texto: 'Genera la narración, sincroniza palabras con Whisper, mueve bocas y parpadeos, anima pantallas 2D y dispara efectos en cada golpe.'},
	{num: '03', titulo: 'Exporta 1080p, miniatura y texto', texto: 'Revisa estructura y cuadros automáticamente y entrega el MP4 listo para Shorts, TikTok o Reels con portada y descripción.'},
]);

const FAQS = tx([
	{q: '¿De verdad es 100 % gratis? ¿Puedo monetizar mis videos?', a: 'Sí. Morfeo no tiene suscripción, no pone marca de agua ni cobra comisión. Puedes publicar y monetizar todos los videos que hagas en YouTube Shorts, TikTok, Reels o para clientes. El apoyo con un café es completamente opcional.'},
	{q: '¿También hace videos horizontales y largos?', a: 'Sí. Lo normal es vertical y corto, pero con formato horizontal haces videos de varios minutos por capítulos, en Full HD, 2K o 4K, y sacas shorts verticales del mismo video.'},
	{q: '¿Necesito pagar ElevenLabs u otras APIs para empezar?', a: 'No. Morfeo ya instala gratis de fábrica voces locales (Kokoro) y voces neuronales virales en español (Edge Neural y TikTok TTS) más música y efectos sin derechos. Si ya tienes cuenta de ElevenLabs, también la conectas en un comando por API key, CLI u OAuth vía MCP.'},
	{q: '¿En qué se diferencia de los packs de prompts de Remotion?', a: 'Morfeo no es un texto con prompts: es un motor completo en npm (sin Remotion, 0 avisos de auditoría) con 109 sets 3D listos, lip-sync real, 21 pantallas 2D animadas, 36 estilos, 35 rótulos, partidos en vivo y revisión visual automática. Además es extensible con tus propios mundos, juegos y pantallas.'},
	{q: '¿Qué necesito en mi computadora y con qué IA funciona?', a: 'Node.js en macOS, Windows o Linux. Funciona tanto escribiendo guiones a mano como acompañado de Antigravity, Claude Code, Codex o cualquier agente de programación gracias a sus 7 skills integradas y al comando npx morfeo capacidades.'},
]);
const FILTROS_ESTILO = tx([
	{id: 'todos', nombre: 'Todos (36)'},
	{id: 'virales', nombre: 'Virales'},
	{id: 'historias', nombre: 'Terror e Historias'},
	{id: '3d', nombre: '3D y Maqueta'},
	{id: 'deportes', nombre: 'Deportes'},
	{id: 'datos', nombre: 'Datos y Tech'},
]);
const filtroEstilo = ref('todos');
const estilosFiltrados = computed(() => (filtroEstilo.value === 'todos' ? ESTILOS : ESTILOS.filter((e) => e.cat === filtroEstilo.value)));

const NOVEDADES_56 = tx([
	{tag: 'LIP-SYNC + ZOOM', titulo: 'Rostros que gesticulan cada palabra', texto: 'Visemas en español (A/E/O/M/F/L) sincronizados con Whisper + primer plano automático `plano: \'rostro\'` y `\'terror-zoom\'` en todos los ambientes.'},
	{tag: 'PANTALLAS 2D VIVAS', titulo: 'Teles y monitores que sí se mueven', texto: 'Presentadores 2D hablando en noticieros y talk shows, gamer streams con facecam, código con scroll, editor NLE, CCTV nocturno y tele embrujada.'},
	{tag: 'TERROR E HISTORIAS', titulo: 'Primero el mundo, luego la historia', texto: 'Define reglas y atmósfera en `mundoHistoria`, fija la ropa y cara en `reparto` sin perder continuidad, y usa la fórmula `terror` con rehooks.'},
	{tag: 'DINAMISMO VIRAL', titulo: 'Ritmo de 1.3 s y capas de retención', texto: 'Activa `energia: \'viral\'` o `\'extrema\'`, suma `hotspot`, `pip`, `avatar-esquina`, 35 rótulos (`rotuloEstilo: \'auto\'`) y 17 subtítulos (`sticker`, `cinetico`, `terror`).'},
]);

const LUGARES = tx([
	{clip: 'isla', nombre: 'isla', desc: 'Palmeras, mar y un barco, con cámara de dron'},
	{clip: 'montana', nombre: 'montana', desc: 'Cima nevada, pinos y nieve que cae'},
	{clip: 'laboratorio', nombre: 'laboratorio', desc: 'Matraces que burbujean; la persona con su nombre'},
	{clip: 'combi', nombre: 'combi', desc: 'Historias en primera persona: tu teléfono y la gente'},
	{clip: 'campamento', nombre: 'campamento', desc: 'La fogata con amigos que miran al fuego'},
	{clip: 'cueva', nombre: 'cueva', desc: 'Antorchas, cristales y el objeto de la escena'},
	{clip: 'plano', nombre: 'plano', desc: 'Plano técnico: el edificio se arma piso por piso'},
	{clip: 'estudio', nombre: 'estudio', desc: 'Pedestal de exhibición para el objeto protagonista'},
	{clip: 'inundacion', nombre: 'desastre', desc: 'Tormenta, inundación, incendio, sismo, volcán…'},
	{clip: 'otono', nombre: 'estacion', desc: 'Primavera, otoño o invierno cambian todo el set'},
]);

// 3.3–4.1: lo que dice la voz pasa en pantalla
const PASA = tx([
	{clip: 'jugada', titulo: 'Dice «gol» y es gol', codigo: "say: '…y es gol', ambiente: 'cancha-futbol'"},
	{clip: 'restaurante', titulo: 'La gente trabajando', codigo: "ambiente: 'restaurante'"},
	{clip: 'avion', titulo: 'Dentro del avión', codigo: "ambiente: 'avion'"},
	{clip: 'volante', titulo: 'Al volante', codigo: "ambiente: 'volante', plano: 'pov'"},
	{clip: 'metro', titulo: 'En el metro', codigo: "ambiente: 'metro'"},
	{clip: 'mapa-relieve', titulo: 'El mapa sube por dato', codigo: "ambiente: {nombre: 'mapa3d', opciones: {relieve: true}}"},
]);

const SE_VE = tx([
	{clip: 'juego', titulo: 'El juego, en pantalla', codigo: "{tipo: 'juego', juego: 'tetris'}"},
	{clip: 'documento', titulo: 'La hoja, con su texto', codigo: "{tipo: 'documento', sello: 'Firmado'}"},
	{clip: 'banderas', titulo: 'Banderas que ondean', codigo: "{tipo: 'bandera', pais: 'jp'}"},
	{clip: 'fila', titulo: 'La fila y el letrero', codigo: "fila: 7, letrero: 'VIDEOJUEGOS'"},
	{clip: 'fantasmas', titulo: 'Varios, no uno solo', codigo: "buscar: 'pac-man', cantidad: 4"},
]);

const CAPACIDADES = tx([
	{icono: 'voz', titulo: 'Voces gratis o ElevenLabs', texto: 'Kokoro local, Edge Neural y TikTok viral gratis incluidos de fábrica, además de ElevenLabs (API, CLI y MCP), OpenAI o tu propia grabación.'},
	{icono: 'subtitulos', titulo: '17 subtítulos y lip-sync', texto: 'Subtítulos cinéticos, sticker, terror o pop sincronizados con Whisper, y personajes 3D/2D que gesticulan y parpadean.'},
	{icono: 'musica', titulo: 'Música y efectos', texto: 'Música generada sin derechos (incluye suspenso y terror) y más de 40 efectos grabados (CC0) que suenan solos en cada golpe.'},
	{icono: 'capas', titulo: 'Motor de capas virales', texto: '35 estilos de rótulo, hotspot radar, tarjetas pip, avatar en esquina, contadores, chats, gráficas y escenas propias de gameplay.'},
	{icono: 'escudo', titulo: 'Motor propio', texto: 'Sin Remotion: 0 avisos de npm audit, sin licencia de empresa y la mejor GPU de tu computadora (Metal, D3D11, Vulkan u OpenGL).'},
	{icono: 'rayo', titulo: 'Rápido o ultra', texto: 'Cada escena terminada se guarda en caché: volver a renderizar tarda segundos. Niveles rápido, normal, detallado, cine y ultra.'},
	{icono: 'cubo', titulo: '2D y 3D sin dibujar', texto: 'Escribe "tubería", "pac-man" o "bandera de japón": más de 400 piezas propias, 21 pantallas 2D animadas y unos 7.000 modelos libres.'},
	{icono: 'lugar', titulo: '109 mundos 3D en vivo', texto: 'Con ambiente auto el escenario sigue a la historia: 6 ciudades distintas (Tokio, Europa, Latina, Cyberpunk, Costera, Moderna), canchas con 60 jugadas, museos y laboratorios.'},
	{icono: 'revisar', titulo: '62 cosas por dentro', texto: 'Celular, consola, motor, refrigerador, corazón o cerebro: partes, flujos, corte y rayos X que avanzan con la voz.'},
	{icono: 'capas', titulo: 'Largos y sus shorts', texto: 'Horizontales por capítulos y, del mismo video, shorts verticales con la misma voz. Full HD, 2K o 4K.'},
	{icono: 'clima', titulo: 'Clima y desastres', texto: 'Lluvia, nieve, tormenta; primavera, otoño, invierno; inundación, incendio, sismo o volcán, con su sonido e iluminación.'},
	{icono: 'ia', titulo: 'Hecho para tu IA', texto: 'Antigravity, Claude Code o Codex investigan, escriben, crean escenas propias y renderizan con las 7 skills y morfeo capacidades.'},
	{icono: 'revisar', titulo: 'Revisión automática', texto: 'Gancho, ritmo, rótulos repetidos y cierre; que la voz diga el guion; cuadros vacíos, tapados, quietos o con destellos.'},
	{icono: 'calendario', titulo: 'Publicar todos los días', texto: 'Calendario de temas que no se repiten, series encadenadas, historias con mundoHistoria y carrusel con hilo de cada video.'},
]);

const CHAT = tx([
	{quien: 'tu', texto: 'Hazme una historia de terror de 40 s sobre un cartucho usado con cámara CCTV'},
	{
		quien: 'ia',
		pasos: [
			'Creé mundoHistoria (terror, 2 AM) y reparto visual consistente',
			'Armé el juego retro 2D + cámara CCTV + zooms al rostro con lip-sync',
			'Aquí está la animática revisada: ¿renderizo el final en 1080p?',
		],
	},
	{quien: 'tu', texto: 'Sí, dale con energía viral'},
	{quien: 'ia', pasos: ['Renderizado y revisado sin avisos ✔', 'MP4 1080p, miniatura y descripción listos en salida/']},
]);

const SKILLS = tx([
	{nombre: 'morfeo-guion', titulo: 'Guion', texto: 'Varios ganchos de arquetipos distintos, biblia del mundo, escalada en regla de tres y cierre concreto.'},
	{nombre: 'morfeo-animacion', titulo: 'Animación', texto: 'Tiempos, energía viral, curvas y escalonado; cada capa entra en la palabra exacta.'},
	{nombre: 'morfeo-3d', titulo: '3D', texto: 'Luz, materiales, lip-sync, encuadre rostro y cámara vertical para mundos y piezas.'},
	{nombre: 'morfeo-video', titulo: 'Ruta completa', texto: 'Del tema al archivo terminado con hoja de contacto y revisión visual antes de entregar.'},
	{nombre: 'morfeo-explica', titulo: 'Cómo funciona', texto: 'Qué vista elegir, en qué orden y cómo escribir la voz para enseñar algo por dentro.'},
	{nombre: 'morfeo-largo', titulo: 'Videos largos', texto: 'Horizontales por capítulos, con ritmo para diez minutos y shorts del mismo video.'},
	{nombre: 'morfeo-plantillas', titulo: 'A la medida', texto: 'Crea mundos 3D, pantallas 2D, escenas de gameplay o piezas propias y guárdalas para reusar.'},
]);

const CIFRAS = tx([
	{n: '109', de: 'mundos 3D con vida de fondo', nota: 'Incluye 6 ciudades distintas, canchas, laboratorios y museos'},
	{n: '7.000', de: 'modelos libres al escribir su nombre', nota: 'Kenney, Quaternius y KayKit, sin derechos'},
	{n: '21', de: 'pantallas 2D animadas en teles', nota: 'Noticias, stream, talk show, código, CCTV y propias'},
	{n: '28', de: 'fórmulas de historia probadas', nota: 'Terror, misterio, leyenda, test A/B/C, mito…'},
]);
const BUSCA = ['tubería', 'ambulancia', 'pac-man', 'placa madre', 'bandera de japón', 'dinosaurio', 'guitarra', 'tetris', 'cerebro', 'refinería', 'control', 'cable submarino'];

const PASOS = tx([
	{cmd: 'npx morfeo nuevo mi-canal', nota: 'Proyecto con videos de ejemplo en 2D y 3D'},
	{cmd: 'npx morfeo instalar', nota: 'Una vez por computadora: voces, Python y navegador'},
	{cmd: 'npx morfeo render', nota: 'Los .mp4 con su título, miniatura y descripción'},
]);

// los videos de la tira solo corren cuando se ven (ahorra batería y datos)
const tira = ref<HTMLElement | null>(null);
let observador: IntersectionObserver | undefined;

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
	document.querySelectorAll<HTMLVideoElement>('.inicio video:not(.con-sonido)').forEach((v) => observador!.observe(v));
});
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
				<a :href="ir('/historial')" class="aviso">
					<span class="aviso-punto" />
					<span>v{{ actual }}</span>
					<span class="aviso-sep" />
					<span>{{ t('Ver el historial de versiones') }}</span>
					<Icono nombre="flecha" class="aviso-flecha" />
				</a>
				<h1 class="titular" :aria-label="t('Escribe el guion. Morfeo hace el video.')">
					<template v-for="(w, i) in TITULAR" :key="i">
						<br v-if="i === 3" />
						<span :class="['w', {dicha: i === palabra, acento: i >= 3}]" aria-hidden="true">{{ w }}</span>
					</template>
				</h1>
				<p class="bajada">
					{{ t('El motor programable de videos animados, verticales u horizontales, para') }} <b>Antigravity</b>, <b>Claude Code</b> {{ t('y') }} <b>Codex</b>{{ t('. Tú escribes la idea; Morfeo pone el mundo 3D, lip-sync, pantallas 2D vivas, voz, música, subtítulos y miniatura.') }}
				</p>
				<div class="prompt-vivo" :aria-label="t('Ejemplo de instrucción a tu IA')">
					<span class="prompt-ico">✦</span>
					<span class="prompt-txt">{{ promptTexto }}<i class="prompt-cur" /></span>
				</div>
				<div class="acciones">
					<button type="button" class="boton principal" @click="modalDonar = true">{{ t('Instalar gratis') }} <Icono nombre="flecha" /></button>
					<button class="comando" type="button" @click="copiar" :aria-label="`${t('Copiar')}: ${comando}`">
						<span class="prompt">$</span>
						<code>{{ comando }}</code>
						<span class="copiar"><Icono :nombre="copiado ? 'listo' : 'copiar'" /></span>
					</button>
					<button type="button" class="boton-apoyo-mini" @click="modalDonar = true">{{ t('☕ Apoyar') }}</button>
				</div>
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
				<ul class="datos">
					<li><b>36</b><span>{{ t('estilos virales') }}</span></li>
					<li><b>109</b><span>{{ t('mundos 3D') }}</span></li>
					<li><b>35</b><span>{{ t('estilos de rótulo') }}</span></li>
					<li><b>21</b><span>{{ t('pantallas 2D vivas') }}</span></li>
				</ul>
				<p class="gratis"><b>{{ t('100 % gratis') }}</b>{{ t(', sin suscripción ni pagos obligatorios. Incluso para uso comercial.') }}</p>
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
				<span class="marca m1">{{ t('LIP-SYNC 3D') }}</span>
				<span class="marca m2">{{ t('PANTALLAS 2D') }}</span>
				<span class="marca m3">{{ t('RITMO VIRAL') }}</span>
			</div>
		</section>

		<!-- COMPATIBILIDAD (ecosistema reconocible) -->
		<section class="ecosistema" :aria-label="t('Herramientas compatibles')">
			<p class="eco-etiqueta">{{ t('Funciona directo con tus herramientas') }}</p>
			<div class="eco-lista">
				<span v-for="item in ECOSISTEMA" :key="item" class="eco-pill">{{ item }}</span>
			</div>
		</section>

		<!-- QUÉ ES MORFEO (video principal 5.6 con sonido) -->
		<section class="bloque presentacion">
			<div class="presentacion-par">
				<div class="tel tel-video">
					<video ref="presentacion" class="con-sonido" :src="b('/clips/que-es-morfeo.mp4')" :poster="b('/clips/que-es-morfeo.jpg')" controls playsinline preload="none" @timeupdate="tiempo = ($event.target as HTMLVideoElement).currentTime" />
				</div>
				<div class="presentacion-texto">
					<p class="ceja">{{ t('En 48 segundos') }} · v{{ actual }}</p>
					<h2>{{ t('Qué es Morfeo y qué hace por ti') }}</h2>
					<p class="presentacion-bajada">{{ t('Un motor completo para crear videos verticales animados desde tu IA o desde código: lip-sync real, pantallas 2D vivas, 36 estilos, 109 mundos 3D y voces gratis. Este video también lo renderizó Morfeo 5.6.') }}</p>
					<ol class="capitulos">
						<li v-for="(c, i) in CAPITULOS" :key="c.t">
							<button type="button" :class="['capitulo', {activo: tiempo > 0 && capituloActual() === i}]" @click="irA(c.t)">
								<span class="cap-tiempo">{{ mmss(c.t) }}</span>
								<span class="cap-titulo">{{ c.titulo }}</span>
								<span v-if="c.nuevo" class="cap-nuevo">5.6</span>
							</button>
						</li>
					</ol>
				</div>
			</div>
		</section>

		<!-- CÓMO FUNCIONA EN 3 PASOS + GUION 5.6 -->
		<section class="bloque guion">
			<div class="encabezado">
				<p class="ceja">{{ t('Cómo funciona') }}</p>
				<h2>{{ t('De una frase a un video terminado en 3 pasos.') }}</h2>
				<p>{{ t('Pídelo en Antigravity, Claude Code o Codex — o escribe un guion en JS. Cada capa, jugada, zoom al rostro y subtítulo cae en la palabra exacta.') }}</p>
			</div>
			<div class="flujo-grid">
				<div v-for="p in FLUJO_PASOS" :key="p.num" class="flujo-card">
					<span class="flujo-num">{{ p.num }}</span>
					<h3>{{ p.titulo }}</h3>
					<p>{{ p.texto }}</p>
				</div>
			</div>
			<div class="guion-par">
				<div class="codigo">
					<div class="codigo-barra"><span /><span /><span /><em>guiones/viral-56.mjs</em></div>
					<pre><code><span class="k">export default</span> {
  estilo: <span class="s">'sombra'</span>, energia: <span class="s">'viral'</span>,
  voice: <span class="s">'edge'</span>, music: <span class="s">'synth'</span>,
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
					<p class="pie-tel"><code>npx morfeo render</code></p>
				</div>
			</div>
		</section>

		<!-- ONCE LOOKS -->
		<section class="bloque looks">
			<div class="looks-par">
				<div class="looks-texto">
					<p class="ceja">{{ t('Looks de render') }}</p>
					<h2>{{ t('Un video, once looks.') }}</h2>
					<p>{{ t('El mismo guion y el mismo mundo 3D, en otro estilo visual — incluyendo holograma, cómic, neón, plastilina o tinta china. Una línea en el guion, o varias variantes desde la terminal.') }}</p>
					<div class="looks-botones" role="radiogroup" :aria-label="t('Look de render')">
						<button v-for="l in LOOKS" :key="l.id" type="button" role="radio" :aria-checked="look === l.id" :class="['look-boton', {activo: look === l.id}]" @click="elegirLook(l.id)">{{ l.nombre }}</button>
					</div>
					<div class="codigo codigo-chico">
						<div class="codigo-barra"><span /><span /><span /><em>terminal</em></div>
						<pre><code>npx morfeo render mi-video <span class="s">--looks {{ look === 'normal' ? 'holograma,comic,neon' : look }}</span></code></pre>
					</div>
					<a :href="ir('/guia/looks')" class="enlace">{{ t('Ver los 11 looks') }} <Icono nombre="flecha" /></a>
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
					<p class="ceja">{{ t('Caja de herramientas abierta') }}</p>
					<h2>{{ t('Si no existe, tu IA lo construye.') }}</h2>
					<p>{{ t('Lo que trae Morfeo es la base, no el límite. ¿Una pelea de videojuego en vivo, una cámara CCTV, un estadio que se arma pieza por pieza o una pantalla 2D propia? Tu IA lo programa dentro del proyecto con las piezas del kit y lo guarda en tu biblioteca para reusarlo.') }}</p>
					<ol class="medida-pasos">
						<li><b>{{ t('Explora') }}</b><code>npx morfeo capacidades</code></li>
						<li><b>{{ t('Construye') }}</b><code>defineAmbiente({ planos, Set })</code></li>
						<li><b>{{ t('Guarda') }}</b><code>npx morfeo plantilla guardar estadio</code></li>
						<li><b>{{ t('Varía') }}</b><code>npx morfeo plantilla variante estadio estadio-noche</code></li>
					</ol>
					<a :href="ir('/guia/elementos-propios')" class="enlace">{{ t('Elementos a la medida') }} <Icono nombre="flecha" /></a>
				</div>
			</div>
		</section>

		<!-- CON TU IA -->
		<section class="bloque">
			<div class="encabezado">
				<p class="ceja">{{ t('Con tu IA') }}</p>
				<h2>{{ t('Pídelo con una frase.') }}</h2>
				<p>{{ t('Abre tu proyecto en Antigravity, Claude Code o Codex. Morfeo trae 7 skills de oficio que tu IA sigue para investigar, escribir el guion, animar y revisar la hoja visual antes de entregarte el MP4.') }}</p>
			</div>
			<div class="ia-par">
				<div class="chat" :aria-label="t('Ejemplo de conversación')">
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
				<div class="skills">
					<a v-for="k in SKILLS" :key="k.nombre" :href="ir('/guia/skills')" class="skill">
						<code>{{ k.nombre }}</code>
						<h3>{{ k.titulo }}</h3>
						<p>{{ k.texto }}</p>
					</a>
					<a :href="ir('/guia/skills')" class="enlace skills-mas">{{ t('Cómo funcionan las skills') }} <Icono nombre="flecha" /></a>
				</div>
			</div>
		</section>

		<!-- NOVEDADES 5.6 + COMPARATIVA TRANSPARENTE -->
		<section class="bloque novedades-56">
			<div class="encabezado fila-enc">
				<div>
					<p class="ceja">{{ t('Nuevo en v5.6') }}</p>
					<h2>{{ t('Dinamismo de video viral, sin pagar packs cerrados.') }}</h2>
					<p class="sub-enc">{{ t('Rostros con lip-sync real, teles y monitores con programas 2D animados, modo terror con biblia de mundo y una caja de herramientas abierta que tu IA puede extender.') }}</p>
				</div>
				<a :href="ir('/historial#v5-6-1')" class="enlace">{{ t('Ver todo lo de 5.6.1') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="novedades-grid">
				<div v-for="n in NOVEDADES_56" :key="n.tag" class="nov-card">
					<span class="nov-tag">{{ n.tag }}</span>
					<h3>{{ n.titulo }}</h3>
					<p>{{ n.texto }}</p>
				</div>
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
						<li>{{ t('Plantillas cerradas sobre Remotion') }}</li>
						<li>{{ t('Sin motor propio ni 109 sets 3D listos') }}</li>
						<li>{{ t('Sin lip-sync ni pantallas 2D animadas') }}</li>
					</ul>
				</div>
				<div class="comp-card pro">
					<span class="comp-badge">{{ t('GRATIS · MOTOR PROPIO') }}</span>
					<span class="comp-sub">Morfeo v{{ actual }}</span>
					<b>{{ t('$0 USD') }} <small>{{ t('(apoyo opcional)') }}</small></b>
					<ul>
						<li>{{ t('36 estilos, 109 mundos 3D, 35 rótulos y 21 pantallas 2D') }}</li>
						<li>{{ t('Voces gratis (Edge/TikTok/Kokoro) + ElevenLabs MCP') }}</li>
						<li>{{ t('Caja de herramientas abierta (`npx morfeo capacidades`)') }}</li>
					</ul>
					<button type="button" class="boton principal comp-btn" @click="modalDonar = true">{{ t('Instalar gratis ahora') }} <Icono nombre="flecha" /></button>
				</div>
			</div>
		</section>

		<!-- ESTILOS -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<p class="ceja">{{ t('Estilos') }}</p>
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

		<!-- LUGARES -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<p class="ceja">{{ t('Lugares') }}</p>
					<h2>{{ t('El lugar sigue a la historia.') }}</h2>
					<p class="sub-enc">{{ t('Si la voz dice isla, montaña o laboratorio, la escena va ahí. Con clima, estación o desastre cuando la historia lo pide.') }}</p>
				</div>
				<a :href="ir('/guia/ambientes')" class="enlace">{{ t('Ver los lugares') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="tira">
				<a v-for="l in LUGARES" :key="l.clip" :href="ir('/guia/ambientes')" class="tarjeta-estilo">
					<div class="marco">
						<video :src="b(`/clips/${l.clip}.mp4`)" :poster="b(`/clips/${l.clip}.jpg`)" muted loop playsinline preload="none" />
					</div>
					<code class="nombre-estilo">{{ l.nombre }}</code>
					<span class="desc-estilo">{{ l.desc }}</span>
				</a>
			</div>
		</section>

		<!-- QUE SE VEA PASAR (3.3–4.1) -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<p class="ceja">{{ t('En acción') }}</p>
					<h2>{{ t('Lo que dice la voz, pasa.') }}</h2>
					<p class="sub-enc">{{ t('Cuando dice «gol», el balón entra en esa palabra. Cuando dice «cobra» o «prepara», alguien lo hace. Y la historia puede ir en avión, en metro o al volante.') }}</p>
				</div>
				<a :href="ir('/guia/en-accion')" class="enlace">{{ t('Ver la guía') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="se-ve seis">
				<a v-for="s in PASA" :key="s.clip" :href="ir('/guia/en-accion')" class="se-ve-tarjeta">
					<div class="marco">
						<video :src="b(`/clips/${s.clip}.mp4`)" :poster="b(`/clips/${s.clip}.jpg`)" muted loop playsinline preload="none" />
					</div>
					<h3>{{ s.titulo }}</h3>
					<code>{{ s.codigo }}</code>
				</a>
			</div>
		</section>

		<!-- LO QUE SE DICE, SE VE -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<p class="ceja">{{ t('Coherencia') }}</p>
					<h2>{{ t('Lo que se dice, se ve.') }}</h2>
					<p class="sub-enc">{{ t('Nada de un 3D encimado sobre un cuarto que no tiene que ver: el objeto, el juego, la hoja o la bandera de la que habla la voz.') }}</p>
				</div>
				<a :href="ir('/guia/capas#juegos-documentos-y-banderas')" class="enlace">{{ t('Juegos, documentos y banderas') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="se-ve">
				<a v-for="s in SE_VE" :key="s.clip" :href="ir('/guia/capas#juegos-documentos-y-banderas')" class="se-ve-tarjeta">
					<div class="marco">
						<video :src="b(`/clips/${s.clip}.mp4`)" :poster="b(`/clips/${s.clip}.jpg`)" muted loop playsinline preload="none" />
					</div>
					<h3>{{ s.titulo }}</h3>
					<code>{{ s.codigo }}</code>
				</a>
			</div>
		</section>

		<!-- CATÁLOGO -->
		<section class="bloque">
			<div class="encabezado fila-enc">
				<div>
					<p class="ceja">{{ t('Catálogo') }}</p>
					<h2>{{ t('Nómbralo y aparece.') }}</h2>
				</div>
				<a :href="ir('/guia/recursos')" class="enlace">{{ t('Ver objetos 2D y 3D') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="cifras">
				<div v-for="c in CIFRAS" :key="c.de" class="cifra">
					<b>{{ c.n }}</b>
					<span>{{ c.de }}</span>
					<small>{{ c.nota }}</small>
				</div>
			</div>
			<div class="busca">
				<code class="busca-codigo">{ tipo: <span class="s">'recurso'</span>, buscar: <span class="s">'…'</span>, estilo: <span class="s">'3d'</span> }</code>
				<ul>
					<li v-for="t in BUSCA" :key="t">{{ t }}</li>
				</ul>
			</div>
		</section>

		<!-- CAPACIDADES -->
		<section class="bloque">
			<div class="encabezado">
				<p class="ceja">{{ t('Todo incluido') }}</p>
				<h2>{{ t('Lo que hace por ti en cada render.') }}</h2>
			</div>
			<div class="rejilla">
				<div v-for="c in CAPACIDADES" :key="c.titulo" class="capacidad">
					<span class="cap-icono"><Icono :nombre="c.icono" /></span>
					<h3>{{ c.titulo }}</h3>
					<p>{{ c.texto }}</p>
				</div>
			</div>
		</section>

		<!-- VERSIONES + INSTALAR -->
		<section class="bloque dos">
			<div>
				<p class="ceja">{{ t('Historial') }}</p>
				<h2>{{ t('Versiones recientes') }}</h2>
				<Versiones :limite="4" />
				<a :href="ir('/historial')" class="enlace mas">{{ t('Historial completo') }} <Icono nombre="flecha" /></a>
			</div>
			<div class="instalar">
				<p class="ceja">{{ t('Empieza en 3 pasos') }}</p>
				<h2>{{ t('Tu primer video en minutos') }}</h2>
				<ol class="pasos">
					<li v-for="(p, i) in PASOS" :key="p.cmd">
						<span class="paso-num">{{ i + 1 }}</span>
						<div>
							<code>{{ p.cmd }}</code>
							<span>{{ p.nota }}</span>
						</div>
					</li>
				</ol>
				<a :href="ir('/guia/primer-video')" class="boton principal">{{ t('Tu primer video') }} <Icono nombre="flecha" /></a>
			</div>
		</section>

		<!-- PREGUNTAS FRECUENTES -->
		<section class="bloque faq-bloque">
			<div class="encabezado">
				<p class="ceja">{{ t('Preguntas frecuentes') }}</p>
				<h2>{{ t('Todo claro antes de empezar.') }}</h2>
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
	margin-right: 0.22em;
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
	font-family: var(--m-mono);
	font-size: 14px;
	color: var(--m-tinta);
	cursor: pointer;
	transition: border-color 0.2s;
}
.comando:hover {
	border-color: var(--m-tenue);
}
.comando code {
	background: none !important;
	padding: 0 !important;
	color: inherit !important;
	font-size: inherit !important;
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
.m1 {
	top: 18%;
	left: 8%;
	background: #2d7bff;
}
.m1::after {
	right: -4px;
	top: 50%;
	margin-top: -5px;
}
.m2 {
	bottom: 16%;
	right: 4%;
	animation-delay: -1.6s;
}
.m2::after {
	left: -4px;
	top: 50%;
	margin-top: -5px;
}
.m3 {
	top: 6%;
	right: 16%;
	background: #22a565;
	animation-delay: -3s;
}
.m3::after {
	left: 50%;
	margin-left: -5px;
	bottom: -4px;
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
.cap-nuevo {
	font-family: var(--m-mono);
	font-size: 11px;
	font-weight: 600;
	padding: 2px 8px;
	border-radius: 99px;
	background: var(--m-amarillo);
	color: #0b0b0f;
}

/* nueve looks: el teléfono cambia de look */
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
.codigo-chico {
	max-width: 540px;
	margin-bottom: 26px;
}
.codigo-chico pre {
	padding: 14px 18px 16px;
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
.medida-pasos {
	list-style: none;
	padding: 0;
	margin: 26px 0 28px;
	display: grid;
	gap: 10px;
	max-width: 560px;
	counter-reset: paso;
}
.medida-pasos li {
	counter-increment: paso;
	display: grid;
	grid-template-columns: 34px 110px minmax(0, 1fr);
	align-items: center;
	gap: 12px;
	margin: 0;
	padding: 12px 14px;
	border: 1px solid var(--m-linea);
	border-radius: 14px;
	background: var(--m-panel);
}
.medida-pasos li::before {
	content: counter(paso);
	display: grid;
	place-items: center;
	width: 28px;
	height: 28px;
	border-radius: 50%;
	background: var(--m-relleno);
	color: var(--m-sobre-relleno);
	font-family: var(--m-display);
	font-weight: 800;
	font-size: 14px;
}
.medida-pasos b {
	font-family: var(--m-display);
}
.medida-pasos code {
	font-size: 12.5px;
	overflow-wrap: anywhere;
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
.se-ve {
	display: grid;
	grid-template-columns: repeat(5, 1fr);
	gap: 18px;
}
.se-ve.seis {
	grid-template-columns: repeat(6, 1fr);
}
.se-ve-tarjeta {
	text-decoration: none !important;
	color: inherit !important;
}
.se-ve-tarjeta:hover .marco {
	transform: translateY(-4px);
	box-shadow: 0 24px 40px -24px rgba(0, 0, 0, 0.5);
}
.se-ve-tarjeta h3 {
	font-family: var(--m-display);
	font-size: 16px;
	font-weight: 700;
	margin: 14px 0 6px;
	color: var(--m-tinta);
}
.se-ve-tarjeta code {
	display: block;
	font-family: var(--m-mono);
	font-size: 12px !important;
	line-height: 1.45;
	color: var(--m-tenue) !important;
	background: none !important;
	padding: 0 !important;
	word-break: break-word;
}
@media (max-width: 900px) {
	.se-ve {
		grid-auto-flow: column;
		grid-template-columns: none;
		grid-auto-columns: 200px;
		overflow-x: auto;
		padding: 4px 24px 24px;
		margin: 0 -24px;
		scroll-snap-type: x mandatory;
	}
	.se-ve.seis {
		grid-template-columns: none;
	}
	.se-ve-tarjeta {
		scroll-snap-align: start;
	}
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
.ia-par {
	display: grid;
	grid-template-columns: 1fr 1.05fr;
	gap: 32px;
	align-items: start;
}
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
.skill {
	display: block;
	padding: 22px 20px 20px;
	border-radius: 18px;
	background: var(--m-panel);
	border: 1px solid var(--m-linea);
	text-decoration: none !important;
	transition: border-color 0.2s, transform 0.2s;
}
.skill:hover {
	border-color: var(--m-acento);
	transform: translateY(-2px);
}
.skill code {
	font-family: var(--m-mono);
	font-size: 12px;
	color: var(--m-acento);
	background: color-mix(in srgb, var(--m-acento) 10%, transparent);
	padding: 3px 8px;
	border-radius: 6px;
}
.skill h3 {
	font-family: var(--m-display);
	font-size: 19px;
	font-weight: 700;
	margin: 14px 0 6px;
	color: var(--m-tinta);
}
.skill p {
	margin: 0;
	font-size: 14.5px;
	line-height: 1.5;
	color: var(--m-tenue);
}
.skills-mas {
	grid-column: 1 / -1;
	justify-self: start;
	margin-top: 8px;
}

/* catálogo */
.cifras {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	border-top: 1px solid var(--m-linea);
	border-left: 1px solid var(--m-linea);
}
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
.busca {
	display: flex;
	align-items: center;
	gap: 18px 22px;
	flex-wrap: wrap;
	margin-top: 26px;
}
.busca-codigo {
	font-family: var(--m-mono);
	font-size: 13.5px;
	padding: 10px 14px;
	border-radius: 10px;
	background: #15121c;
	color: #d9d3e2;
	white-space: nowrap;
}
.busca ul {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	list-style: none;
	margin: 0;
	padding: 0;
}
.busca li {
	margin: 0;
	padding: 6px 13px;
	border-radius: 99px;
	border: 1px solid var(--m-linea-fuerte);
	font-size: 13.5px;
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
	.rejilla,
	.cifras {
		grid-template-columns: repeat(2, 1fr);
	}
	.ia-par {
		grid-template-columns: 1fr;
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
	.medida-pasos li {
		grid-template-columns: 34px minmax(0, 1fr);
	}
	.medida-pasos code {
		grid-column: 1 / -1;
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
	.busca-codigo {
		white-space: normal;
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

/* 5.6: Prompt animado en portada, botón apoyar, tarjetas de novedades, comparativa y filtros de estilo */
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
.boton-apoyo-mini {
	height: 48px;
	padding: 0 16px;
	border-radius: 12px;
	border: 1.5px solid color-mix(in srgb, #ffdd00 55%, var(--m-linea-fuerte));
	background: color-mix(in srgb, #ffdd00 14%, transparent);
	color: var(--m-tinta);
	font-weight: 800;
	font-size: 14px;
	cursor: pointer;
	transition: transform 0.14s, background 0.18s;
}
.boton-apoyo-mini:hover {
	transform: translateY(-1px);
	background: color-mix(in srgb, #ffdd00 24%, transparent);
}
.novedades-grid {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 16px;
	margin-top: 24px;
}
.nov-card {
	border: 1px solid var(--m-linea-fuerte);
	border-radius: 18px;
	padding: 20px;
	background: var(--m-panel);
}
.nov-tag {
	display: inline-block;
	font-family: var(--vp-font-family-mono);
	font-size: 11px;
	font-weight: 800;
	letter-spacing: 0.08em;
	color: #f5b70a;
	margin-bottom: 8px;
}
.nov-card h3 {
	margin: 0 0 8px !important;
	font-family: var(--m-display);
	font-size: 17px;
	line-height: 1.25;
}
.nov-card p {
	margin: 0 !important;
	font-size: 13.5px;
	line-height: 1.5;
	color: var(--m-tenue);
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
.ecosistema {
	margin-top: -18px !important;
	margin-bottom: 56px !important;
	padding-top: 20px !important;
	padding-bottom: 20px !important;
	border-top: 1px solid var(--m-linea);
	border-bottom: 1px solid var(--m-linea);
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 14px;
}
.eco-etiqueta {
	margin: 0 !important;
	font-family: var(--vp-font-family-mono);
	font-size: 11.5px;
	font-weight: 800;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: var(--m-tenue);
}
.eco-lista {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}
.eco-pill {
	padding: 5px 12px;
	border-radius: 999px;
	border: 1px solid var(--m-linea-fuerte);
	background: var(--m-panel);
	font-size: 12.5px;
	font-weight: 700;
	color: var(--m-tinta);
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
	.novedades-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	.flujo-grid,
	.comparativa {
		grid-template-columns: 1fr;
	}
}
@media (max-width: 560px) {
	.novedades-grid {
		grid-template-columns: 1fr;
	}
}
</style>

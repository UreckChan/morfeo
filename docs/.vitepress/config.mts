import {defineConfig} from 'vitepress';

const SITIO = 'https://morfeo.ureck.dev';

// Textos del menú y del pie, por idioma. El español vive en la raíz y el inglés en docs/en/ (mismas rutas).
const ES = {
	nav: [
		{text: 'Guía', link: '/guia/empezar'},
		{text: 'Estilos', link: '/guia/estilos'},
		{text: 'Capas', link: '/guia/capas'},
		{text: 'Referencia', link: '/referencia/config'},
		{text: 'Versiones', link: '/historial'},
		{text: 'npm', link: 'https://www.npmjs.com/package/morfeo'},
		{text: 'Apoyar', link: 'https://buymeacoffee.com/ureck'},
	],
	sidebar: [
		{
			text: 'Empezar',
			items: [
				{text: 'Instalación', link: '/guia/empezar'},
				{text: 'Tu primer video', link: '/guia/primer-video'},
				{text: 'Del tema al reel terminado', link: '/guia/estudio'},
				{text: 'Editar a mano en el estudio', link: '/guia/editor'},
				{text: 'Publicar todos los días', link: '/guia/publicar'},
				{text: 'Preguntas frecuentes', link: '/guia/preguntas'},
			],
		},
		{
			text: 'Diseño',
			items: [
				{text: 'Estilos', link: '/guia/estilos'},
				{text: 'Escenas', link: '/guia/escenas'},
				{text: 'Capas', link: '/guia/capas'},
				{text: 'Animación y cámara', link: '/guia/animacion'},
				{text: 'Ambientes 3D (fondo vivo)', link: '/guia/ambientes'},
				{text: 'Que se vea pasar', link: '/guia/en-accion'},
				{text: 'Niveles, poderes y transformaciones', link: '/guia/niveles-y-poderes'},
				{text: 'Mundo, anotaciones y estructura', link: '/guia/mundo'},
				{text: 'Maqueta 3D (diorama)', link: '/guia/maqueta'},
				{text: 'Historias, series y fórmulas', link: '/guia/historias'},
				{text: 'Videos largos, horizontales y shorts', link: '/guia/largos'},
				{text: 'Cómo funciona: ver por dentro', link: '/guia/como-funciona'},
				{text: 'Historias en primera persona', link: '/guia/primera-persona'},
				{text: 'Negocios, deportes e historias de vida', link: '/guia/temas-serios'},
				{text: 'Galería', link: '/guia/galeria'},
				{text: 'Series, HUD y personajes', link: '/guia/series'},
				{text: 'Objetos 2D y 3D', link: '/guia/recursos'},
				{text: '3D', link: '/guia/3d'},
				{text: 'Componentes propios', link: '/guia/componentes'},
				{text: 'Elementos a la medida y biblioteca', link: '/guia/elementos-propios'},
				{text: 'Looks de render', link: '/guia/looks'},
				{text: 'Personajes, ropa y acciones', link: '/guia/personajes'},
				{text: 'Textos, color y variedad', link: '/guia/textos'},
			],
		},
		{
			text: 'Sonido e IA',
			items: [
				{text: 'Voces y música', link: '/guia/voces-musica'},
				{text: 'Guiones e imágenes con IA', link: '/guia/ia'},
				{text: 'Skills para tu IA', link: '/guia/skills'},
				{text: 'Tu esencia: gustos y configuración', link: '/guia/esencia'},
			],
		},
		{
			text: 'Referencia',
			items: [
				{text: 'morfeo.config.mjs', link: '/referencia/config'},
				{text: 'Comandos', link: '/referencia/cli'},
				{text: 'Uso desde código', link: '/referencia/api'},
				{text: 'Historial de versiones', link: '/historial'},
				{text: 'Licencia', link: '/licencia'},
				{text: 'Créditos', link: '/creditos'},
			],
		},
	],
	editLink: {pattern: 'https://github.com/UreckChan/morfeo/edit/main/docs/:path', text: 'Proponer un cambio a esta página'},
	docFooter: {prev: 'Anterior', next: 'Siguiente'},
	outline: {label: 'En esta página', level: [2, 3]},
	lastUpdated: {text: 'Actualizado'},
	returnToTopLabel: 'Volver arriba',
	sidebarMenuLabel: 'Menú',
	darkModeSwitchLabel: 'Tema',
	footer: {message: 'Uso gratuito para crear videos, incluso comerciales. Código propiedad de Uriel Gómez. <a href="https://buymeacoffee.com/ureck" target="_blank" rel="noopener">Invítame un café</a>', copyright: '© 2026 Uriel Gómez'},
	langMenuLabel: 'Cambiar idioma',
};
const EN = {
	nav: [
		{text: 'Guide', link: '/en/guia/empezar'},
		{text: 'Styles', link: '/en/guia/estilos'},
		{text: 'Layers', link: '/en/guia/capas'},
		{text: 'Reference', link: '/en/referencia/config'},
		{text: 'Versions', link: '/en/historial'},
		{text: 'npm', link: 'https://www.npmjs.com/package/morfeo'},
		{text: 'Support', link: 'https://buymeacoffee.com/ureck'},
	],
	sidebar: [
		{
			text: 'Get started',
			items: [
				{text: 'Installation', link: '/en/guia/empezar'},
				{text: 'Your first video', link: '/en/guia/primer-video'},
				{text: 'From topic to finished reel', link: '/en/guia/estudio'},
				{text: 'Editing by hand in the studio', link: '/en/guia/editor'},
				{text: 'Publishing every day', link: '/en/guia/publicar'},
				{text: 'FAQ', link: '/en/guia/preguntas'},
			],
		},
		{
			text: 'Design',
			items: [
				{text: 'Styles', link: '/en/guia/estilos'},
				{text: 'Scenes', link: '/en/guia/escenas'},
				{text: 'Layers', link: '/en/guia/capas'},
				{text: 'Animation and camera', link: '/en/guia/animacion'},
				{text: '3D settings (living background)', link: '/en/guia/ambientes'},
				{text: 'Seeing it happen', link: '/en/guia/en-accion'},
				{text: 'Levels, powers and transformations', link: '/en/guia/niveles-y-poderes'},
				{text: 'World, annotations and structure', link: '/en/guia/mundo'},
				{text: '3D model (diorama)', link: '/en/guia/maqueta'},
				{text: 'Stories, series and formulas', link: '/en/guia/historias'},
				{text: 'Long and horizontal videos, and shorts', link: '/en/guia/largos'},
				{text: 'How it works: seeing inside', link: '/en/guia/como-funciona'},
				{text: 'First-person stories', link: '/en/guia/primera-persona'},
				{text: 'Business, sports and life stories', link: '/en/guia/temas-serios'},
				{text: 'Gallery', link: '/en/guia/galeria'},
				{text: 'Series, HUD and characters', link: '/en/guia/series'},
				{text: '2D and 3D objects', link: '/en/guia/recursos'},
				{text: '3D', link: '/en/guia/3d'},
				{text: 'Custom components', link: '/en/guia/componentes'},
				{text: 'Custom elements and library', link: '/en/guia/elementos-propios'},
				{text: 'Render looks', link: '/en/guia/looks'},
				{text: 'Characters, clothing and actions', link: '/en/guia/personajes'},
				{text: 'Text, color and variety', link: '/en/guia/textos'},
			],
		},
		{
			text: 'Sound and AI',
			items: [
				{text: 'Voices and music', link: '/en/guia/voces-musica'},
				{text: 'AI scripts and images', link: '/en/guia/ia'},
				{text: 'Skills for your AI', link: '/en/guia/skills'},
				{text: 'Your essence: tastes and settings', link: '/en/guia/esencia'},
			],
		},
		{
			text: 'Reference',
			items: [
				{text: 'morfeo.config.mjs', link: '/en/referencia/config'},
				{text: 'Commands', link: '/en/referencia/cli'},
				{text: 'Using it from code', link: '/en/referencia/api'},
				{text: 'Version history', link: '/en/historial'},
				{text: 'License', link: '/en/licencia'},
				{text: 'Credits', link: '/en/creditos'},
			],
		},
	],
	editLink: {pattern: 'https://github.com/UreckChan/morfeo/edit/main/docs/:path', text: 'Suggest a change to this page'},
	docFooter: {prev: 'Previous', next: 'Next'},
	outline: {label: 'On this page', level: [2, 3]},
	lastUpdated: {text: 'Updated'},
	returnToTopLabel: 'Back to top',
	sidebarMenuLabel: 'Menu',
	darkModeSwitchLabel: 'Theme',
	langMenuLabel: 'Change language',
	footer: {message: 'Free to use for making videos, even commercial ones. Code owned by Uriel Gómez. <a href="https://buymeacoffee.com/ureck" target="_blank" rel="noopener">Buy me a coffee</a>', copyright: '© 2026 Uriel Gómez'},
};

export default defineConfig({
	title: 'Morfeo',
	locales: {
		root: {label: 'Español', lang: 'es-MX', themeConfig: ES},
		en: {
			label: 'English',
			lang: 'en-US',
			link: '/en/',
			description: 'Free generator of animated 2D and 3D videos (vertical Shorts/TikTok/Reels and long 16:9 horizontal videos up to 4K): with your AI or from code, with voice, music, .srt/.vtt subtitles, 36 styles, 109 3D worlds and 62 systems seen from the inside.',
			themeConfig: EN,
		},
	},
	description: 'Generador gratuito de videos animados 2D y 3D (verticales Shorts/TikTok/Reels y horizontales largos 16:9 hasta 4K): con tu IA o desde código, voz, música, subtítulos .srt/.vtt, 36 estilos, 109 mundos 3D y 62 sistemas por dentro.',
	appearance: 'dark',
		cleanUrls: true,
	sitemap: {hostname: SITIO},
	lastUpdated: true,
	head: [
		['link', {rel: 'icon', href: '/logo.svg?v=2'}],
		['link', {rel: 'preconnect', href: 'https://fonts.googleapis.com'}],
		['link', {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: ''}],
		['link', {rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Instrument+Sans:wght@400..700&family=JetBrains+Mono:wght@400;600&display=swap'}],
		['meta', {name: 'theme-color', content: '#0b0b0f'}],
		['meta', {property: 'og:image', content: `${SITIO}/img/galeria.jpg`}],
		['meta', {property: 'og:type', content: 'website'}],
		['meta', {property: 'og:site_name', content: 'Morfeo'}],
		['meta', {name: 'twitter:card', content: 'summary_large_image'}],
		['meta', {name: 'twitter:image', content: `${SITIO}/img/galeria.jpg`}],
		// verificación de Google Search Console: pega aquí el código que te da (meta google-site-verification)
		...(process.env.GOOGLE_VERIFICACION ? [['meta', {name: 'google-site-verification', content: process.env.GOOGLE_VERIFICACION}] as [string, Record<string, string>]] : []),
		// datos estructurados: Google entiende que es una aplicación gratuita
		[
			'script',
			{type: 'application/ld+json'},
			JSON.stringify({
				'@context': 'https://schema.org',
				'@type': 'SoftwareApplication',
				name: 'Morfeo',
				applicationCategory: 'MultimediaApplication',
				operatingSystem: 'Windows, macOS, Linux',
				description: 'Crea videos animados 2D y 3D, verticales (YouTube Shorts, TikTok, Reels) u horizontales largos por capítulos hasta 4K, desde código o con tu IA: voz, música, subtítulos, 36 estilos, 35 rótulos, lip-sync, 109 mundos 3D, 251 piezas y 62 sistemas por dentro.',
				url: SITIO,
				downloadUrl: 'https://www.npmjs.com/package/morfeo',
				inLanguage: ['es', 'en'],
				offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
				author: {'@type': 'Person', name: 'Uriel Gómez'},
				alternateName: ['Morfeo npm', 'Morfeo videos'],
				image: `${SITIO}/img/galeria.jpg`,
				screenshot: `${SITIO}/img/galeria.jpg`,
				keywords: 'generador de videos, videos para YouTube, YouTube Shorts, TikTok, Reels, videos verticales, videos horizontales largos, cómo funcionan las cosas 3D, videos con IA, Three.js, Antigravity, Claude Code, Codex, español',
				sameAs: ['https://www.npmjs.com/package/morfeo', 'https://github.com/UreckChan/morfeo'],
			}),
		],
		[
			'script',
			{type: 'application/ld+json'},
			JSON.stringify({'@context': 'https://schema.org', '@type': 'WebSite', name: 'Morfeo', alternateName: 'Morfeo · videos animados 2D y 3D', url: SITIO, inLanguage: ['es', 'en']}),
		],
	],
	// por página: URL canónica y título/descripción para compartir (Google, WhatsApp, X)
	transformHead({pageData, title, description}) {
		const ruta = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
		const url = `${SITIO}/${ruta}`;
		const enIngles = /^en(\/|$)/.test(ruta);
		const comun = ruta.replace(/^en(\/|$)/, '');
		const [es, en] = [`${SITIO}/${comun}`, `${SITIO}/en/${comun}`];
		return [
			['link', {rel: 'canonical', href: url}],
			// Google muestra a cada quien la página en su idioma
			['link', {rel: 'alternate', hreflang: 'es', href: es}],
			['link', {rel: 'alternate', hreflang: 'en', href: en}],
			['link', {rel: 'alternate', hreflang: 'x-default', href: es}],
			['meta', {property: 'og:locale', content: enIngles ? 'en_US' : 'es_MX'}],
			['meta', {property: 'og:url', content: url}],
			['meta', {property: 'og:title', content: title}],
			['meta', {property: 'og:description', content: description}],
			['meta', {name: 'twitter:title', content: title}],
			['meta', {name: 'twitter:description', content: description}],
		];
	},
	themeConfig: {
		logo: '/logo.svg?v=2',
		socialLinks: [
			{icon: 'github', link: 'https://github.com/UreckChan/morfeo'},
			{icon: 'buymeacoffee', link: 'https://buymeacoffee.com/ureck', ariaLabel: 'Invítame un café'},
		],
		search: {
			provider: 'local',
			options: {
				translations: {
					button: {buttonText: 'Buscar', buttonAriaLabel: 'Buscar'},
					modal: {noResultsText: 'Sin resultados para', resetButtonTitle: 'Borrar', footer: {selectText: 'elegir', navigateText: 'moverse', closeText: 'cerrar'}},
				},
				locales: {
					en: {
						translations: {
							button: {buttonText: 'Search', buttonAriaLabel: 'Search'},
							modal: {noResultsText: 'No results for', resetButtonTitle: 'Clear', footer: {selectText: 'select', navigateText: 'navigate', closeText: 'close'}},
						},
					},
				},
			},
		},
	},
});

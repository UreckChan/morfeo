import {defineConfig} from 'vitepress';

const SITIO = 'https://morfeo.ureck.dev';

export default defineConfig({
	lang: 'es-MX',
	title: 'Morfeo',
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
		['meta', {property: 'og:locale', content: 'es_MX'}],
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
				inLanguage: 'es',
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
			JSON.stringify({'@context': 'https://schema.org', '@type': 'WebSite', name: 'Morfeo', alternateName: 'Morfeo · videos animados 2D y 3D', url: SITIO, inLanguage: 'es'}),
		],
	],
	// por página: URL canónica y título/descripción para compartir (Google, WhatsApp, X)
	transformHead({pageData, title, description}) {
		const ruta = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
		const url = `${SITIO}/${ruta}`;
		return [
			['link', {rel: 'canonical', href: url}],
			['meta', {property: 'og:url', content: url}],
			['meta', {property: 'og:title', content: title}],
			['meta', {property: 'og:description', content: description}],
			['meta', {name: 'twitter:title', content: title}],
			['meta', {name: 'twitter:description', content: description}],
		];
	},
	themeConfig: {
		logo: '/logo.svg?v=2',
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
			},
		},
		editLink: {pattern: 'https://github.com/UreckChan/morfeo/edit/main/docs/:path', text: 'Proponer un cambio a esta página'},
		docFooter: {prev: 'Anterior', next: 'Siguiente'},
		outline: {label: 'En esta página', level: [2, 3]},
		lastUpdated: {text: 'Actualizado'},
		returnToTopLabel: 'Volver arriba',
		sidebarMenuLabel: 'Menú',
		darkModeSwitchLabel: 'Tema',
		footer: {message: 'Uso gratuito para crear videos, incluso comerciales. Código propiedad de Uriel Gómez. <a href="https://buymeacoffee.com/ureck" target="_blank" rel="noopener">Invítame un café</a>', copyright: '© 2026 Uriel Gómez'},
	},
});

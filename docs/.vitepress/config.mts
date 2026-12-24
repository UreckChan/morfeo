import {defineConfig} from 'vitepress';
import {barra, barraVersiones} from './menu';

const SITIO = 'https://morfeo.ureck.dev';

// Textos del menú y del pie, por idioma. El español vive en la raíz y el inglés en docs/en/ (mismas rutas).
const ES = {
	nav: [
		{text: 'Documentación', link: '/guia/', activeMatch: '^/guia/(?!galeria)'},
		{text: 'Galería', link: '/guia/galeria'},
		{text: 'Referencia', link: '/referencia/cli', activeMatch: '^/referencia/'},
		{text: 'Versiones', link: '/historial', activeMatch: '^/(historial|versiones)'},
		{text: 'Apoyar', link: 'https://buymeacoffee.com/ureck'},
	],
	sidebar: {'/versiones/': barraVersiones(), '/historial': barraVersiones(), '/': barra()},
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
		{text: 'Documentation', link: '/en/guia/', activeMatch: '^/en/guia/(?!galeria)'},
		{text: 'Gallery', link: '/en/guia/galeria'},
		{text: 'Reference', link: '/en/referencia/cli', activeMatch: '^/en/referencia/'},
		{text: 'Versions', link: '/en/historial', activeMatch: '^/en/(historial|versiones)'},
		{text: 'Support', link: 'https://buymeacoffee.com/ureck'},
	],
	sidebar: {'/en/versiones/': barraVersiones(true), '/en/historial': barraVersiones(true), '/en/': barra(true)},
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
			description: 'Free generator of animated 2D and 3D videos (vertical Shorts/TikTok/Reels and long 16:9 horizontal videos up to 4K): with your AI or from code, with voice, music, .srt/.vtt subtitles, 36 styles, 113 3D places and 62 systems seen from the inside.',
			themeConfig: EN,
		},
	},
	description: 'Generador gratuito de videos animados 2D y 3D (verticales Shorts/TikTok/Reels y horizontales largos 16:9 hasta 4K): con tu IA o desde código, voz, música, subtítulos .srt/.vtt, 36 estilos, 113 lugares 3D y 62 sistemas por dentro.',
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
				description: 'Crea videos animados 2D y 3D, verticales (YouTube Shorts, TikTok, Reels) u horizontales largos por capítulos hasta 4K, desde código o con tu IA: voz, música, subtítulos, 36 estilos, 35 rótulos, lip-sync, 113 lugares 3D, 251 piezas y 62 sistemas por dentro.',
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
			{icon: 'npm', link: 'https://www.npmjs.com/package/morfeo'},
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

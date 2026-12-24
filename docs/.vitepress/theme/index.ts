import DefaultTheme from 'vitepress/theme';
import {inject} from '@vercel/analytics';
import {h} from 'vue';
import Apoyo from './Apoyo.vue';
import type {Theme} from 'vitepress';
import Inicio from './Inicio.vue';
import Versiones from './Versiones.vue';
import Generacion from './Generacion.vue';
import Guias from './Guias.vue';
import Copiar from './Copiar.vue';
import Pide from './Pide.vue';
import Biblioteca from './Biblioteca.vue';
import MensajeInstalar from './MensajeInstalar.vue';
import {enlacesViejos} from './enlaces-viejos';
import './estilo.css';

export default {
	extends: DefaultTheme,
	// al final de cada página de la guía: la tarjeta para invitar un café
	Layout: () => h(DefaultTheme.Layout, null, {'doc-after': () => h(Apoyo)}),
	enhanceApp({app, router}) {
		// Vercel Web Analytics: solo en el navegador (no al generar las páginas); cuenta también la navegación entre páginas
		if (!import.meta.env.SSR) {
			inject({framework: 'vitepress'});
			enlacesViejos(router);
		}
		app.component('Inicio', Inicio);
		app.component('Versiones', Versiones);
		app.component('Generacion', Generacion);
		app.component('Guias', Guias);
		app.component('Copiar', Copiar);
		app.component('Pide', Pide);
		app.component('Biblioteca', Biblioteca);
		app.component('MensajeInstalar', MensajeInstalar);
		app.component('Apoyo', Apoyo);
	},
} satisfies Theme;

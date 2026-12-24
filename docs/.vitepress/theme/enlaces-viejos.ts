// Los enlaces de antes siguen llegando: /historial#v7-4-0 → /versiones/7#v7-4-0, y las secciones que cambiaron de página.
import type {Router} from 'vitepress';
import {MOVIDOS} from './movidos';

function destino(ruta: string, hash: string): string | null {
	if (!hash) return null;
	const en = /^\/en(\/|$)/.test(ruta) ? '/en' : '';
	const p = ruta.slice(en.length).replace(/\.html$/, '');
	const v = p === '/historial' && /^#v(\d+)-\d+-\d+$/.exec(hash);
	if (v) return `${en}/versiones/${v[1]}${hash}`;
	const m = MOVIDOS[p + decodeURIComponent(hash)];
	return m ? `${en}${m}${hash}` : null;
}

export function enlacesViejos(router: Router) {
	const ver = () => {
		const d = destino(location.pathname, location.hash);
		if (d) router.go(d);
	};
	router.onAfterRouteChange = ver; // también corre al abrir la página
	window.addEventListener('hashchange', ver);
}

// Idioma de la página. El español es el original: los textos se escriben en español en los componentes y
// `textos-en.ts` tiene su inglés. Un texto sin traducir se queda en español (la página nunca se rompe).
import {withBase, useData} from 'vitepress';
import {EN} from './textos-en';

export function useIdioma() {
	const {lang} = useData();
	const ingles = () => lang.value.startsWith('en');
	const t = (s: string): string => (ingles() ? EN[s] ?? s : s);
	/** Traduce los textos de una lista de datos, sin tocar su forma. */
	const tx = <T>(x: T): T => {
		if (typeof x === 'string') return t(x) as T;
		if (Array.isArray(x)) return x.map(tx) as T;
		if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, tx(v)])) as T;
		return x;
	};
	/** Enlace a una página de la documentación, en el idioma actual. */
	const ir = (p: string) => withBase(ingles() ? `/en${p}` : p);
	return {t, tx, ir, ingles};
}

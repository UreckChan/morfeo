// El menú de la documentación, una sola vez y en los dos idiomas. De aquí salen la barra lateral (config.mts) y la
// portada de la documentación (theme/Guias.vue). Al agregar una página: ponla aquí y ya sale en los dos lados.
export type Pagina = {ruta: string; es: string; en: string; des?: string; den?: string};
export type Grupo = {id: string; es: string; en: string; des: string; den: string; paginas: Pagina[]};
export type Seccion = {es: string; en: string; grupos: Grupo[]};

export const MENU: Seccion[] = [
	{
		es: 'Empezar',
		en: 'Get started',
		grupos: [
			{
				id: 'empezar', es: 'Empezar', en: 'Get started',
				des: 'De cero a tu primer video.', den: 'From zero to your first video.',
				paginas: [
					{ruta: '/guia/sin-programar', es: 'Empieza sin programar', en: 'Start without coding', des: 'Tú lo describes y tu IA lo hace', den: 'You describe it and your AI makes it'},
					{ruta: '/guia/prompts', es: 'Mensajes para tu IA', en: 'Messages for your AI', des: 'Listos para copiar y pegar', den: 'Ready to copy and paste'},
					{ruta: '/guia/empezar', es: 'Instalación con comandos', en: 'Install with commands', des: 'Si ya usas la terminal', den: 'If you already use the terminal'},
					{ruta: '/guia/primer-video', es: 'Tu primer video en código', en: 'Your first video in code', des: 'Escenas, voz, subtítulos y cierre', den: 'Scenes, voice, subtitles and ending'},
					{ruta: '/guia/estudio', es: 'Del tema al video terminado', en: 'From topic to finished video', des: 'El camino completo, paso a paso', den: 'The full path, step by step'},
					{ruta: '/guia/skills', es: 'Guías para tu IA (skills)', en: 'Guides for your AI (skills)', des: 'Lo que lee tu IA', den: 'What your AI reads'},
					{ruta: '/guia/preguntas', es: 'Preguntas frecuentes', en: 'FAQ', des: 'Precio, requisitos y licencia', den: 'Price, requirements and license'},
				],
			},
		],
	},
	{
		es: 'Hacer videos',
		en: 'Make videos',
		grupos: [
			{
				id: 'historia', es: 'Historia y formato', en: 'Story and format',
				des: 'Qué cuentas y en qué forma.', den: 'What you tell, and in what shape.',
				paginas: [
					{ruta: '/guia/escenas', es: 'Escenas', en: 'Scenes', des: 'Tipos de escena y cierres', den: 'Scene types and endings'},
					{ruta: '/guia/historias', es: 'Fórmulas de historia', en: 'Story formulas', des: 'Estructuras que ya funcionan', den: 'Structures that already work'},
					{ruta: '/guia/series', es: 'Series por capítulos', en: 'Series in episodes', des: 'Contadores, personaje fijo y votación', den: 'Counters, a recurring character and votes'},
					{ruta: '/guia/primera-persona', es: 'Primera persona y suspenso', en: 'First person and suspense', des: 'Relatos con voces, chat y criaturas', den: 'Stories with voices, chats and creatures'},
					{ruta: '/guia/como-funciona', es: 'Cómo funciona por dentro', en: 'How things work inside', des: '62 sistemas abiertos por partes', den: '62 systems opened up, part by part'},
					{ruta: '/guia/temas-serios', es: 'Negocios y biografías', en: 'Business and biographies', des: 'Gráficas, charlas e historias de vida', den: 'Charts, talks and life stories'},
					{ruta: '/guia/largos', es: 'Videos largos y sus shorts', en: 'Long videos and their shorts', des: 'Horizontal por capítulos, 2K y 4K', den: 'Horizontal in chapters, 2K and 4K'},
				],
			},
			{
				id: 'estilo', es: 'Estilo y textos', en: 'Style and text',
				des: 'Cómo se ve.', den: 'How it looks.',
				paginas: [
					{ruta: '/guia/galeria', es: 'Galería', en: 'Gallery', des: 'Todo lo que puede dibujar, en imágenes', den: 'Everything it can draw, in pictures'},
					{ruta: '/guia/estilos', es: 'Estilos', en: 'Styles', des: 'Los 36, y cómo crear el tuyo', den: 'All 36, and how to create yours'},
					{ruta: '/guia/looks', es: 'Looks y calidad de render', en: 'Looks and render quality', des: 'Cómic, pixel, rayos X; rápido o cine', den: 'Comic, pixel, X-ray; fast or cinematic'},
					{ruta: '/guia/textos', es: 'Textos y color', en: 'Text and color', des: 'Rótulos, subtítulos y tipografías', den: 'Titles, subtitles and typefaces'},
					{ruta: '/guia/capas', es: 'Capas', en: 'Layers', des: 'Lo que pones encima: datos, chats, tarjetas', den: 'What goes on top: facts, chats, cards'},
				],
			},
			{
				id: 'mundo', es: 'Lugares, personajes y objetos', en: 'Places, characters and objects',
				des: 'Dónde pasa y quién sale.', den: 'Where it happens and who is in it.',
				paginas: [
					{ruta: '/guia/ambientes', es: 'Lugares 3D', en: '3D places', des: 'El catálogo: 113 sets con vida', den: 'The catalog: 113 living sets'},
					{ruta: '/guia/dirigir-lugares', es: 'Dirigir un lugar', en: 'Directing a place', des: 'Cámara, hora, objeto, gente y persecuciones', den: 'Camera, time of day, object, people and chases'},
					{ruta: '/guia/en-accion', es: 'Que se vea pasar', en: 'Seeing it happen', des: 'Partidos, oficios, transportes y retos', den: 'Matches, trades, transport and challenges'},
					{ruta: '/guia/personajes', es: 'Personajes, ropa y acciones', en: 'Characters, clothing and actions', des: 'Gente, animales y monstruos', den: 'People, animals and monsters'},
					{ruta: '/guia/niveles-y-poderes', es: 'Niveles, poderes y monstruos', en: 'Levels, powers and monsters', des: 'Plataformas y transformaciones', den: 'Platformers and transformations'},
					{ruta: '/guia/recursos', es: 'Objetos 2D y 3D', en: '2D and 3D objects', des: 'Escribe su nombre y aparece', den: 'Type its name and it shows up'},
				],
			},
			{
				id: 'movimiento', es: 'Movimiento y 3D', en: 'Motion and 3D',
				des: 'Cómo entra, se mueve y se graba.', den: 'How it enters, moves and is filmed.',
				paginas: [
					{ruta: '/guia/animacion', es: 'Animación y cámara', en: 'Animation and camera', des: 'Todo cae en la palabra exacta', den: 'Everything lands on the exact word'},
					{ruta: '/guia/mundo', es: 'Un mundo y su cámara', en: 'One world and its camera', des: 'Un escenario grande que se recorre', den: 'One big stage you travel through'},
					{ruta: '/guia/maqueta', es: 'Maqueta 3D', en: '3D diorama', des: 'Explicar con un diorama', den: 'Explaining with a diorama'},
					{ruta: '/guia/3d', es: 'Escenas y modelos 3D', en: '3D scenes and models', des: 'Tus archivos .glb en el video', den: 'Your .glb files in the video'},
				],
			},
			{
				id: 'sonido', es: 'Voz y música', en: 'Voice and music',
				des: 'Cómo suena.', den: 'How it sounds.',
				paginas: [
					{ruta: '/guia/voces-musica', es: 'Voces, música y efectos', en: 'Voices, music and effects', des: 'Gratis en tu computadora, o ElevenLabs', den: 'Free on your computer, or ElevenLabs'},
				],
			},
		],
	},
	{
		es: 'Producir y ampliar',
		en: 'Produce and extend',
		grupos: [
			{
				id: 'producir', es: 'Producir', en: 'Produce',
				des: 'Corregir, repetir y publicar seguido.', den: 'Fix, repeat and publish often.',
				paginas: [
					{ruta: '/guia/editor', es: 'Editar en el navegador', en: 'Editing in the browser', des: 'Morfeo Studio: música, textos y catálogo', den: 'Morfeo Studio: music, text and catalog'},
					{ruta: '/guia/publicar', es: 'Muchos videos y resultados', en: 'Many videos and results', des: 'Calendario, series, lotes y qué funcionó', den: 'Calendar, series, batches and what worked'},
					{ruta: '/guia/esencia', es: 'La esencia de tu canal', en: 'Your channel’s essence', des: 'Tus reglas, tu estilo y tus voces', den: 'Your rules, your style and your voices'},
					{ruta: '/guia/ia', es: 'Guiones e imágenes con IA', en: 'AI scripts and images', des: 'Con tus propias claves', den: 'With your own keys'},
				],
			},
			{
				id: 'medida', es: 'A tu medida', en: 'Make your own',
				des: 'Crear lo que Morfeo no trae.', den: 'Create what Morfeo doesn’t include.',
				paginas: [
					{ruta: '/guia/elementos-propios', es: 'Piezas propias y biblioteca', en: 'Your own pieces and library', des: 'Lugares, objetos y escenas que reusas', den: 'Places, objects and scenes you reuse'},
					{ruta: '/guia/componentes', es: 'Componentes de React', en: 'React components', des: 'Código propio dentro del video', den: 'Your own code inside the video'},
					{ruta: '/referencia/api', es: 'Usarlo desde código', en: 'Using it from code', des: 'Morfeo dentro de tu programa', den: 'Morfeo inside your program'},
				],
			},
		],
	},
	{
		es: 'Referencia',
		en: 'Reference',
		grupos: [
			{
				id: 'referencia', es: 'Referencia', en: 'Reference',
				des: 'Para consultar.', den: 'To look things up.',
				paginas: [
					{ruta: '/referencia/cli', es: 'Comandos', en: 'Commands', des: 'Todos los npx morfeo …', den: 'Every npx morfeo …'},
					{ruta: '/referencia/config', es: 'morfeo.config.mjs', en: 'morfeo.config.mjs', des: 'Cada opción del proyecto', den: 'Every project option'},
					{ruta: '/historial', es: 'Versiones', en: 'Versions', des: 'Qué trajo cada una', den: 'What each one brought'},
					{ruta: '/licencia', es: 'Licencia', en: 'License'},
					{ruta: '/creditos', es: 'Créditos', en: 'Credits'},
				],
			},
		],
	},
];

/** La barra lateral de VitePress. Un grupo que está solo en su sección no lleva subtítulo. */
export function barra(en = false) {
	const pre = en ? '/en' : '';
	const T = (x: {es: string; en: string}) => (en ? x.en : x.es);
	const hojas = (g: Grupo) => g.paginas.map((p) => ({text: T(p), link: pre + p.ruta}));
	return [
		{items: [{text: en ? 'Documentation home' : 'Inicio de la documentación', link: `${pre}/guia/`}]},
		...MENU.map((s) => ({text: T(s), items: s.grupos.length === 1 ? hojas(s.grupos[0]) : s.grupos.map((g) => ({text: T(g), collapsed: true, items: hojas(g)}))})),
	];
}

const GENERACIONES = ['7', '6', '5', '4', '3', '2', '1', '0'];
/** La barra lateral de las versiones: una página por generación. */
export function barraVersiones(en = false) {
	const pre = en ? '/en' : '';
	return [
		{text: en ? 'Versions' : 'Versiones', items: [{text: en ? 'Overview' : 'Resumen', link: `${pre}/historial`}, ...GENERACIONES.map((n) => ({text: `Morfeo ${n}`, link: `${pre}/versiones/${n}`}))]},
		{text: en ? 'Documentation' : 'Documentación', items: [{text: en ? 'Back to the documentation' : 'Volver a la documentación', link: `${pre}/guia/`}]},
	];
}

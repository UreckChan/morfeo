// Lo más importante de cada generación (7.x, 6.x…), para verlo de un vistazo en /historial y en /versiones/<n>.
// El detalle de cada versión vive en docs/versiones/<n>.md (inglés: docs/en/versiones/<n>.md).
type Texto = {es: string; en: string};
export type Punto = {titulo: Texto; texto: Texto; ruta?: string};
export type Generacion = {n: string; nombre: Texto; lema: Texto; img: string; puntos: Punto[]};
const x = (es: string, en: string): Texto => ({es, en});

export const GENERACIONES: Generacion[] = [
	{
		n: '7', img: 'v7-sistemas', nombre: x('Largos, por dentro y en serie', 'Long videos, insides and batches'),
		lema: x('Videos horizontales de varios minutos, cosas abiertas por dentro y herramientas para hacer muchos sin que se parezcan.', 'Horizontal videos several minutes long, things opened up from the inside, and tools to make many without them looking alike.'),
		puntos: [
			{titulo: x('Horizontal y por capítulos', 'Horizontal and in chapters'), texto: x('Videos largos en Full HD, 2K o 4K, y shorts verticales del mismo video.', 'Long videos in Full HD, 2K or 4K, and vertical shorts from the same video.'), ruta: '/guia/largos'},
			{titulo: x('Escenas 2D sin programar', '2D scenes without coding'), texto: x('Lugares, gente y objetos con cara que actúan en su palabra.', 'Places, people and objects with faces that act on their word.'), ruta: '/guia/capas#escena2d'},
			{titulo: x('62 cosas por dentro', '62 things from the inside'), texto: x('Celular, motor o corazón: partes, flujos, corte y rayos X con la voz.', 'Phone, engine or heart: parts, flows, cutaways and X-rays that follow the voice.'), ruta: '/guia/como-funciona'},
			{titulo: x('Lo que dice la voz, pasa', 'What the voice says, happens'), texto: x('Explota, se derrite, se hunde, se parte en dos; «X persigue a Y» los pone a correr.', 'It explodes, melts, sinks or splits in two; “X chases Y” sets them running.'), ruta: '/guia/dirigir-lugares#lo-que-hace-el-objeto-4-7'},
			{titulo: x('Partidos de cerca', 'Matches up close'), texto: x('La cámara sigue a quien lleva la jugada y el marcador sube solo.', 'The camera follows whoever has the play and the score goes up on its own.'), ruta: '/guia/en-accion#como-se-graba-un-partido'},
			{titulo: x('Lotes y resultados', 'Batches and results'), texto: x('Una lista de temas se vuelve videos, y YouTube Studio te dice cuáles retienen.', 'A list of topics becomes videos, and YouTube Studio data shows which ones hold viewers.'), ruta: '/guia/publicar'},
			{titulo: x('Herramientas para tu agente', 'Tools for your agent'), texto: x('Servidor MCP para Claude Code, Codex y Antigravity.', 'An MCP server for Claude Code, Codex and Antigravity.'), ruta: '/referencia/cli'},
		],
	},
	{
		n: '6', img: 'v60-terror', nombre: x('Terror, niveles y poderes', 'Horror, levels and powers'),
		lema: x('Monstruos, lugares de miedo, plataformas de videojuego y miniaturas que se arman solas.', 'Monsters, scary places, video game platforms and thumbnails that build themselves.'),
		puntos: [
			{titulo: x('23 monstruos, en 3D y 2D', '23 monsters, in 3D and 2D'), texto: x('Con sus acciones, máscaras y objetos en la mano.', 'With their actions, masks and handheld objects.'), ruta: '/guia/personajes'},
			{titulo: x('Niveles de plataformas', 'Platform levels'), texto: x('8 temas con trampas, enemigos y objetos que alguien recorre.', '8 themes with traps, enemies and objects that someone runs through.'), ruta: '/guia/niveles-y-poderes'},
			{titulo: x('Poderes y transformaciones', 'Powers and transformations'), texto: x('14 poderes y 11 transformaciones que se disparan con la voz.', '14 powers and 11 transformations triggered by the voice.'), ruta: '/guia/niveles-y-poderes#poderes'},
			{titulo: x('Miniaturas con 8 estilos', 'Thumbnails in 8 styles'), texto: x('Texto que no tapa la cara y un comando para rehacerlas.', 'Text that never covers the face, and one command to redo them.'), ruta: '/guia/estudio#lo-que-te-entrega'},
		],
	},
	{
		n: '5', img: 'v56-narrativa-pantallas', nombre: x('Personajes que actúan', 'Characters that act'),
		lema: x('Bocas que siguen la voz, deportes en vivo, más de cien lugares y un editor en el navegador.', 'Mouths that follow the voice, live sports, over a hundred places and an editor in the browser.'),
		puntos: [
			{titulo: x('Boca y cara con la voz', 'Mouth and face follow the voice'), texto: x('Lip-sync, parpadeo y acercamientos al rostro.', 'Lip-sync, blinking and close-ups of the face.'), ruta: '/guia/personajes'},
			{titulo: x('Partidos en vivo', 'Live matches'), texto: x('84 jugadas y 28 festejos en 12 escenarios deportivos.', '84 plays and 28 celebrations in 12 sports venues.'), ruta: '/guia/en-accion'},
			{titulo: x('Escenas que no se repiten', 'Scenes that never repeat'), texto: x('Cada toma usa otro ángulo y cada lugar cambia entre videos.', 'Every shot uses another angle and every place changes between videos.'), ruta: '/guia/dirigir-lugares#camara'},
			{titulo: x('Morfeo Studio', 'Morfeo Studio'), texto: x('Música y textos editables desde el navegador.', 'Music and text you can edit from the browser.'), ruta: '/guia/editor'},
			{titulo: x('Música famosa libre', 'Famous free music'), texto: x('Clásicos de dominio público que no piden crédito.', 'Public-domain classics that need no credit.'), ruta: '/guia/voces-musica#musica-famosa'},
			{titulo: x('Ideas para cada historia', 'Ideas for every story'), texto: x('`morfeo ideas` propone qué usar en cada escena.', '`morfeo ideas` suggests what to use in each scene.'), ruta: '/referencia/cli'},
		],
	},
	{
		n: '4', img: 'realista', nombre: x('Motor propio', 'Its own engine'),
		lema: x('Morfeo deja Remotion, renderiza más rápido y gana un acabado realista.', 'Morfeo leaves Remotion behind, renders faster and gains a realistic finish.'),
		puntos: [
			{titulo: x('Motor propio', 'Own engine'), texto: x('Usa la mejor tarjeta gráfica y solo rehace las escenas que cambian.', 'It uses the best graphics card and only redoes the scenes that change.'), ruta: '/guia/looks#rapido-o-detallado'},
			{titulo: x('Trazado de rayos', 'Ray tracing'), texto: x('El nivel `ultra`, para tomas de estudio.', 'The `ultra` level, for studio shots.'), ruta: '/guia/looks#ultra-trazado-de-rayos'},
			{titulo: x('Objetos realistas', 'Realistic objects'), texto: x('Modelos y luz de foto sobre una mesa de verdad.', 'Models and photo lighting on a real table.'), ruta: '/guia/dirigir-lugares#apariencia-realista-4-4'},
			{titulo: x('Clonar un estilo', 'Clone a style'), texto: x('Mide un video que te gusta y usa su ritmo y color.', 'It measures a video you like and uses its rhythm and color.'), ruta: '/guia/estilos#clonar-el-estilo-de-un-video'},
			{titulo: x('Criaturas y suspenso', 'Creatures and suspense'), texto: x('Luces que fallan, hora del día y nada que se atraviese.', 'Failing lights, time of day and nothing poking through anything.'), ruta: '/guia/primera-persona#suspenso'},
		],
	},
	{
		n: '3', img: 'personajes-3', nombre: x('Cada video distinto', 'Every video different'),
		lema: x('Personas armadas por piezas, objetos que se rompen o se abren y letras que se bajan solas.', 'People assembled from pieces, objects that break or open, and typefaces that download themselves.'),
		puntos: [
			{titulo: x('Personas por piezas', 'People built from pieces'), texto: x('Ropa, cara, cuerpo y oficio a tu gusto.', 'Clothing, face, body and trade as you like.'), ruta: '/guia/personajes#ropa-y-accesorios-por-piezas'},
			{titulo: x('Objetos rotos y por dentro', 'Broken and opened objects'), texto: x('Una tele estrellada o un control abierto con su pieza resaltada.', 'A cracked TV, or an open controller with one part highlighted.'), ruta: '/guia/como-funciona#por-dentro'},
			{titulo: x('50 tipografías', '50 typefaces'), texto: x('Escribe su nombre y se descarga.', 'Type the name and it downloads.'), ruta: '/guia/textos#tipografias'},
			{titulo: x('Lugares con gente trabajando', 'Places with people at work'), texto: x('Restaurante, hospital, avión, metro o al volante.', 'Restaurant, hospital, airplane, subway or behind the wheel.'), ruta: '/guia/en-accion#lugares-de-trabajo'},
		],
	},
	{
		n: '2', img: 'propio-estadio-3', nombre: x('A la medida', 'Made to measure'),
		lema: x('Si algo no existe, tu IA lo construye y se queda en tu biblioteca.', 'If something doesn’t exist, your AI builds it and it stays in your library.'),
		puntos: [
			{titulo: x('Piezas propias', 'Your own pieces'), texto: x('Lugares, objetos, fondos y personajes del tema de tu video.', 'Places, objects, backgrounds and characters for your video’s topic.'), ruta: '/guia/elementos-propios'},
			{titulo: x('Biblioteca personal', 'Personal library'), texto: x('Se guardan y sirven en todos tus proyectos.', 'They are saved and work in all your projects.'), ruta: '/guia/elementos-propios#la-biblioteca'},
			{titulo: x('Looks de render', 'Render looks'), texto: x('El mismo video en cómic, pixel art o plastilina.', 'The same video as comic, pixel art or clay.'), ruta: '/guia/looks'},
		],
	},
	{
		n: '1', img: 'serio-estadio', nombre: x('Historias y publicación diaria', 'Stories and daily publishing'),
		lema: x('Relatos en primera persona, lugares que siguen al guion y un calendario para no repetir temas.', 'First-person stories, places that follow the script and a calendar so topics don’t repeat.'),
		puntos: [
			{titulo: x('Primera persona', 'First person'), texto: x('Una voz por personaje, tu teléfono y suspenso.', 'One voice per character, your phone and suspense.'), ruta: '/guia/primera-persona'},
			{titulo: x('El lugar sigue a la historia', 'The place follows the story'), texto: x('Con clima, hora y desastres.', 'With weather, time of day and disasters.'), ruta: '/guia/ambientes#que-el-lugar-siga-a-la-historia-ambiente-auto'},
			{titulo: x('Calendario y series', 'Calendar and series'), texto: x('Un tema por día y capítulos que se votan.', 'One topic a day and episodes people vote on.'), ruta: '/guia/publicar'},
			{titulo: x('Aprobar sin gastar', 'Approve without spending'), texto: x('Previa y animática con voz gratis.', 'Preview and animatic with a free voice.'), ruta: '/guia/estudio#aprobar-sin-gastar-tu-voz-de-pago'},
		],
	},
	{
		n: '0', img: 'galeria', nombre: x('Los cimientos', 'The foundations'),
		lema: x('De la primera versión al motor de capas, los lugares 3D y las guías para tu IA.', 'From the first version to the layer engine, the 3D places and the guides for your AI.'),
		puntos: [
			{titulo: x('Motor de capas', 'Layer engine'), texto: x('Todo entra en la palabra que lo nombra.', 'Everything enters on the word that names it.'), ruta: '/guia/capas'},
			{titulo: x('Lugares 3D con vida', 'Living 3D places'), texto: x('Los primeros sets con cámara y persona.', 'The first sets with a camera and a person.'), ruta: '/guia/ambientes'},
			{titulo: x('Fórmulas de historia', 'Story formulas'), texto: x('Mito, misterio, serie, biografía…', 'Myth, mystery, series, biography…'), ruta: '/guia/historias'},
			{titulo: x('Skills para tu IA', 'Skills for your AI'), texto: x('Tu IA aprende el oficio antes de animar.', 'Your AI learns the craft before animating.'), ruta: '/guia/skills'},
		],
	},
];

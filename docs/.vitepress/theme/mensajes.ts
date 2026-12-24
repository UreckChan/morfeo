// Mensajes listos para copiar y pegar en una IA, en palabras comunes. Los usan la portada, la biblioteca
// (/guia/prompts) y la caja que abre cada guía (<Pide guia="…" />). Al crear una guía nueva: agrégala en GUIAS.
export type Texto = {es: string; en: string};
const x = (es: string, en: string): Texto => ({es, en});

/** Lo primero que pega quien no programa: instala y se detiene si algo falta. */
export const INSTALAR = x(
	`Quiero hacer videos con Morfeo (https://morfeo.ureck.dev). No sé programar, así que hazlo tú y explícame con palabras sencillas.

1. Revisa si tengo Node 22 o más nuevo. Si falta, dime cómo instalarlo y espera a que te diga que ya.
2. Crea el proyecto en esta carpeta con: npx morfeo nuevo mi-canal
3. Entra a la carpeta mi-canal, lee AGENTS.md y sigue la parte de «Configúrame».
4. Si algo falla, detente y dime qué pasó y qué tengo que hacer.

Al terminar, haz el video de ejemplo y dime en qué carpeta quedó.`,
	`I want to make videos with Morfeo (https://morfeo.ureck.dev). I can't code, so please do it for me and explain things in simple words.

1. Check whether I have Node 22 or newer. If not, tell me how to install it and wait until I say it's done.
2. Create the project in this folder with: npx morfeo nuevo mi-canal
3. Go into the mi-canal folder, read AGENTS.md and follow the “Configúrame” part.
4. If something fails, stop and tell me what happened and what I need to do.

When you finish, make the sample video and tell me which folder it is in.`,
);

export type Guia = {que: Texto; pide: Texto[]};
export const GUIAS: Record<string, Guia> = {
	empezar: {
		que: x('Aquí se instala Morfeo con comandos. Si no usas la terminal, pega este mensaje en tu IA y ella hace lo mismo.', 'This page installs Morfeo with commands. If you don’t use the terminal, paste this message into your AI and it does the same.'),
		pide: [INSTALAR],
	},
	'primer-video': {
		que: x('Un video es una lista de escenas: qué dice la voz y qué se ve. Tu IA escribe ese archivo por ti.', 'A video is a list of scenes: what the voice says and what you see. Your AI writes that file for you.'),
		pide: [
			x('Hazme un video de 40 segundos sobre cómo se descubrió el café. Enséñame el guion antes de animarlo.', 'Make me a 40-second video about how coffee was discovered. Show me the script before animating it.'),
			x('Explícame con palabras sencillas qué hace cada parte del guion de este video.', 'Explain in simple words what each part of this video’s script does.'),
		],
	},
	estudio: {
		que: x('El camino completo: tema, guion, prueba, video y archivos para publicar. Tú apruebas en cada paso.', 'The full path: topic, script, test, video and files to publish. You approve every step.'),
		pide: [
			x('Hazme un video sobre [tema]. Investiga con fuentes, enséñame el guion y espera mi visto bueno.', 'Make me a video about [topic]. Research it with sources, show me the script and wait for my approval.'),
			x('Enséñame primero solo los primeros segundos, con la voz gratis.', 'First show me just the opening seconds, with the free voice.'),
			x('Revisa el video terminado y dime qué se ve mal antes de entregármelo.', 'Check the finished video and tell me what looks wrong before you hand it over.'),
		],
	},
	skills: {
		que: x('Son instrucciones que tu IA lee sola para hacer mejores videos. No tienes que abrirlas ni aprenderlas.', 'These are instructions your AI reads on its own to make better videos. You don’t have to open or learn them.'),
		pide: [x('Pon al día las guías de Morfeo de este proyecto y dime qué cambió.', 'Update the Morfeo guides in this project and tell me what changed.')],
	},
	escenas: {
		que: x('Una escena es un momento del video. Hay varias ya hechas: un dato grande, una comparación, una lista, un cierre.', 'A scene is one moment of the video. Several come ready-made: a big fact, a comparison, a list, an ending.'),
		pide: [
			x('Agrega una escena que compare [esto] con [aquello], lado a lado.', 'Add a scene that compares [this] with [that], side by side.'),
			x('Cambia el final para que pida que comenten una palabra.', 'Change the ending so it asks people to comment a word.'),
			x('Parte la escena 3 en dos más cortas; se siente lenta.', 'Split scene 3 into two shorter ones; it feels slow.'),
		],
	},
	historias: {
		que: x('Una fórmula es el orden en que se cuenta la historia. Elige una y tu IA la llena con tu tema.', 'A formula is the order in which the story is told. Pick one and your AI fills it with your topic.'),
		pide: [
			x('Hazme un video de mito sobre [algo que todos creen] y desmiéntelo con fuentes.', 'Make me a myth video about [something everyone believes] and debunk it with sources.'),
			x('Cuéntame la vida de [persona] en un minuto, de niño a famoso.', 'Tell the life of [person] in one minute, from childhood to fame.'),
			x('Dame tres formas distintas de contar este tema y dime cuál engancha más.', 'Give me three different ways to tell this topic and say which one hooks best.'),
		],
	},
	series: {
		que: x('Una serie tiene un personaje que se repite y capítulos que continúan. La gente puede votar qué pasa después.', 'A series has a recurring character and episodes that continue. People can vote on what happens next.'),
		pide: [
			x('Hazme una serie de 4 capítulos sobre [personaje] que intenta [meta]. Termina cada uno con una decisión para que voten.', 'Make me a 4-episode series about [character] trying to [goal]. End each one with a decision people can vote on.'),
			x('Haz el siguiente capítulo: ganó la opción A.', 'Make the next episode: option A won.'),
		],
	},
	'primera-persona': {
		que: x('Historias que se ven desde los ojos de quien las vive, con suspenso y una voz distinta para cada personaje.', 'Stories seen through the eyes of whoever lives them, with suspense and a different voice for each character.'),
		pide: [
			x('Hazme un relato de miedo de un minuto en primera persona: voy solo en la última combi de la noche.', 'Make me a one-minute scary story in first person: I’m alone on the last bus of the night.'),
			x('Que me llegue un mensaje al celular a la mitad y que la luz falle.', 'Have a message arrive on my phone halfway through, and make the light flicker.'),
		],
	},
	'como-funciona': {
		que: x('Morfeo ya sabe abrir 62 cosas por dentro, como un celular, un motor o un corazón, y explicarlas paso a paso.', 'Morfeo already knows how to open up 62 things, such as a phone, an engine or a heart, and explain them step by step.'),
		pide: [
			x('Explícame cómo funciona un refrigerador por dentro, para alguien de 12 años.', 'Explain how a refrigerator works inside, for a 12-year-old.'),
			x('Enseña qué pasa cuando esa pieza falla.', 'Show what happens when that part fails.'),
			x('¿Qué cosas puedes mostrar por dentro? Dame ideas para mi canal.', 'What things can you show from the inside? Give me ideas for my channel.'),
		],
	},
	'temas-serios': {
		que: x('Para explicar dinero, empresas o la vida de alguien, con gráficas y lugares como un auditorio o una oficina.', 'For explaining money, companies or someone’s life, with charts and places such as an auditorium or an office.'),
		pide: [
			x('Explica qué es el interés compuesto con un ejemplo de 100 pesos y una gráfica.', 'Explain compound interest with a 100-dollar example and a chart.'),
			x('Cuenta la historia de [empresa] con estilo serio, sin chistes.', 'Tell the story of [company] in a serious style, no jokes.'),
		],
	},
	largos: {
		que: x('Morfeo hace videos cortos y verticales, salvo que le pidas uno horizontal y largo. De ese también salen shorts.', 'Morfeo makes short vertical videos unless you ask for a long horizontal one. It can turn that one into shorts too.'),
		pide: [
			x('Hazme un video horizontal de 8 minutos para YouTube sobre [tema], dividido en capítulos.', 'Make me an 8-minute horizontal YouTube video about [topic], split into chapters.'),
			x('Saca 3 shorts verticales de las mejores partes de ese video.', 'Make 3 vertical shorts from the best parts of that video.'),
		],
	},
	galeria: {
		que: x('Mira las imágenes, elige lo que te guste y dile a tu IA el nombre que sale debajo.', 'Look through the pictures, pick what you like and tell your AI the name shown below it.'),
		pide: [x('Haz el video con el estilo «papel».', 'Make the video in the “papel” style.')],
	},
	estilos: {
		que: x('El estilo decide colores, letra, fondo y movimiento. Con decir su nombre basta.', 'The style decides colors, lettering, background and movement. Just say its name.'),
		pide: [
			x('Haz este video con estilo «documental».', 'Make this video in the “documental” style.'),
			x('Quiero que se vea divertido y colorido. Dime qué tres estilos me quedan y por qué.', 'I want it to look fun and colorful. Tell me which three styles fit and why.'),
			x('Crea un estilo para mi canal con azul marino y naranja, y úsalo siempre.', 'Create a style for my channel in navy blue and orange, and always use it.'),
		],
	},
	looks: {
		que: x('Un look cambia el acabado de todo el video: cómic, plastilina, pixel art… La historia queda igual.', 'A look changes the finish of the whole video: comic, clay, pixel art… The story stays the same.'),
		pide: [
			x('Haz el mismo video como si fuera de plastilina.', 'Make the same video as if it were made of clay.'),
			x('Haz una versión rápida para probar; la buena la hacemos después.', 'Make a quick version for testing; we’ll do the good one later.'),
		],
	},
	textos: {
		que: x('Aquí está todo lo que se lee en pantalla: subtítulos, letreros grandes y tipos de letra.', 'Everything you read on screen: subtitles, big titles and typefaces.'),
		pide: [
			x('Pon los subtítulos más grandes y con la palabra importante en amarillo.', 'Make the subtitles bigger, with the key word in yellow.'),
			x('Quita el letrero de la escena 2; tapa la cara.', 'Remove the title in scene 2; it covers the face.'),
			x('Usa una letra parecida a la de los cómics.', 'Use lettering like the one in comics.'),
		],
	},
	capas: {
		que: x('Una capa es cualquier cosa que pones encima de la escena: una foto, un chat, un contador, una gráfica.', 'A layer is anything you put on top of the scene: a photo, a chat, a counter, a chart.'),
		pide: [
			x('Cuando diga el precio, muestra un contador que suba hasta 5,000.', 'When it says the price, show a counter going up to 5,000.'),
			x('Muestra esta conversación como si fuera un chat: [pega los mensajes].', 'Show this conversation as if it were a chat: [paste the messages].'),
			x('Pon mi foto logo.png en una esquina.', 'Put my picture logo.png in a corner.'),
		],
	},
	ambientes: {
		que: x('Es el catálogo de lugares donde puede pasar tu video: calles, cuartos, estadios, playas, laboratorios.', 'The catalog of places where your video can happen: streets, rooms, stadiums, beaches, laboratories.'),
		pide: [
			x('Que la historia pase en una playa al atardecer, con gente al fondo.', 'Set the story on a beach at sunset, with people in the background.'),
			x('Usa un lugar distinto en cada escena, según lo que diga la voz.', 'Use a different place in each scene, depending on what the voice says.'),
		],
	},
	'dirigir-lugares': {
		que: x('Aquí decides qué pasa en el lugar: quién sale, qué hora es, qué le ocurre a un objeto y desde dónde se ve.', 'Here you decide what happens in the place: who appears, what time it is, what happens to an object and where it’s seen from.'),
		pide: [
			x('Que sea de noche y llueva. Acerca la cámara cuando diga «mira».', 'Make it night-time and rainy. Move the camera closer when it says “look”.'),
			x('Quiero que el celular caiga y se rompa justo en esa palabra.', 'I want the phone to fall and break right on that word.'),
			x('Haz que un perro persiga al ladrón por la calle.', 'Make a dog chase the thief down the street.'),
		],
	},
	'en-accion': {
		que: x('Cuando la voz cuenta una acción, se ve: un gol, un chef cocinando, alguien que maneja.', 'When the voice tells an action, you see it: a goal, a chef cooking, someone driving.'),
		pide: [
			x('Narra el último minuto de una final: empate, contragolpe y gol. Que se vea cada jugada.', 'Narrate the last minute of a final: a draw, a counterattack and a goal. Show every play.'),
			x('Muestra a una doctora atendiendo a un paciente mientras lo explica.', 'Show a doctor treating a patient while she explains it.'),
		],
	},
	personajes: {
		que: x('Describe a la persona como se la contarías a alguien: ropa, pelo, oficio, cara y lo que hace.', 'Describe the person as you would to a friend: clothes, hair, job, face and what they do.'),
		pide: [
			x('El personaje es una chava de pelo rizado, sudadera roja y lentes. Que salga igual en todo el video.', 'The character is a young woman with curly hair, a red hoodie and glasses. Keep her the same throughout the video.'),
			x('Que se asuste cuando se apague la luz y luego salga corriendo.', 'Have her get scared when the light goes out, and then run away.'),
		],
	},
	'niveles-y-poderes': {
		que: x('Para historias de videojuegos, héroes o monstruos: niveles que alguien recorre, poderes y transformaciones.', 'For stories about video games, heroes or monsters: levels someone runs through, powers and transformations.'),
		pide: [
			x('Haz que el personaje cruce un nivel de lava y le salgan alas al final.', 'Have the character cross a lava level and grow wings at the end.'),
			x('Que se convierta en hombre lobo cuando salga la luna.', 'Have him turn into a werewolf when the moon comes out.'),
		],
	},
	recursos: {
		que: x('Escribe el nombre de casi cualquier cosa y aparece dibujada o en 3D. También puedes usar tus fotos.', 'Type the name of almost anything and it shows up, drawn or in 3D. You can also use your own photos.'),
		pide: [
			x('Cuando hable de la consola, muéstrala en 3D sobre la mesa.', 'When it talks about the console, show it in 3D on the table.'),
			x('Que la tele se vea vieja y con la pantalla rota.', 'Make the TV look old, with a cracked screen.'),
			x('Usa la foto que puse en la carpeta assets.', 'Use the photo I put in the assets folder.'),
		],
	},
	animacion: {
		que: x('Aquí se decide cómo entra, se mueve y sale cada cosa, y cuándo se mueve la cámara.', 'How each thing enters, moves and leaves, and when the camera moves.'),
		pide: [
			x('Se siente lento: haz más rápido el principio y que algo cambie cada 3 segundos.', 'It feels slow: speed up the beginning and have something change every 3 seconds.'),
			x('Que cada objeto aparezca justo cuando lo nombra la voz.', 'Have each object appear exactly when the voice names it.'),
		],
	},
	mundo: {
		que: x('En vez de cambiar de lugar en cada escena, todo el video pasa en uno grande y la cámara lo recorre.', 'Instead of changing places in every scene, the whole video happens in one big place and the camera travels through it.'),
		pide: [x('Haz todo el video dentro de una sola ciudad y que la cámara vaya de un lugar a otro.', 'Make the whole video inside one city, with the camera going from place to place.')],
	},
	maqueta: {
		que: x('El video pasa en una maqueta en miniatura, cortada para que se vea lo que hay debajo.', 'The video happens in a miniature model, cut open so you can see what’s underneath.'),
		pide: [x('Explica cómo se construye un túnel usando una maqueta que se vea por dentro.', 'Explain how a tunnel is built, using a model you can see inside.')],
	},
	'3d': {
		que: x('Si ya tienes un modelo 3D en un archivo .glb, puedes meterlo al video.', 'If you already have a 3D model in a .glb file, you can put it in the video.'),
		pide: [x('Usa mi modelo carro.glb de la carpeta assets y enséñalo de frente y de lado.', 'Use my model carro.glb from the assets folder and show it from the front and the side.')],
	},
	'voces-musica': {
		que: x('Elige quién habla, qué música suena y qué ruidos se oyen. La voz incluida es gratis.', 'Choose who speaks, what music plays and which sounds you hear. The included voice is free.'),
		pide: [
			x('Hazme una prueba corta con tres voces gratis para elegir.', 'Make me a short test with three free voices so I can choose.'),
			x('Baja la música y que se sienta de misterio.', 'Lower the music and make it feel mysterious.'),
			x('Quiero usar mi voz de ElevenLabs. Dime dónde pongo mi clave, sin que te la escriba aquí.', 'I want to use my ElevenLabs voice. Tell me where to put my key, without me typing it here.'),
		],
	},
	editor: {
		que: x('Abre tu video en el navegador para mover un texto, corregir una palabra o cambiar la música con el ratón.', 'Open your video in the browser to move a text, fix a word or change the music with the mouse.'),
		pide: [x('Abre el editor de Morfeo con este video.', 'Open the Morfeo editor with this video.')],
	},
	publicar: {
		que: x('Para no quedarte sin ideas: temas para la semana, varios videos de una lista y qué funciona en tu canal.', 'So you never run out of ideas: topics for the week, several videos from a list, and what works on your channel.'),
		pide: [
			x('Dame 7 temas para esta semana sobre [de qué va tu canal], sin repetir los que ya hice.', 'Give me 7 topics for this week about [what your channel is about], without repeating the ones I’ve done.'),
			x('Descargué los resultados de YouTube Studio en [archivo]. Dime qué videos retienen más y qué debería cambiar.', 'I downloaded my YouTube Studio results to [file]. Tell me which videos hold viewers best and what I should change.'),
		],
	},
	esencia: {
		que: x('Tus gustos se guardan en un archivo que tu IA lee antes de cada video. Díselos una vez y los recuerda.', 'Your preferences live in a file your AI reads before every video. Say them once and it remembers.'),
		pide: [
			x('Guarda en mis gustos: hablar de tú, sin groserías, y nunca pasar de 45 segundos.', 'Save to my preferences: friendly tone, no swearing, and never longer than 45 seconds.'),
			x('Hazme preguntas para conocer mi canal y escribe mis gustos con lo que te conteste.', 'Ask me questions to get to know my channel, and write my preferences from my answers.'),
		],
	},
	ia: {
		que: x('Esto es para que Morfeo escriba guiones o haga imágenes por su cuenta, con tus claves de pago. Si ya usas una IA que trabaja en tu carpeta, no lo necesitas.', 'This lets Morfeo write scripts or make images on its own, with your paid keys. If you already use an AI that works in your folder, you don’t need it.'),
		pide: [x('¿Qué puedo hacer sin pagar ninguna clave? Usa solo eso.', 'What can I do without paying for any key? Use only that.')],
	},
	'elementos-propios': {
		que: x('Si algo no existe en Morfeo, tu IA lo construye y lo guarda para tus siguientes videos.', 'If something doesn’t exist in Morfeo, your AI builds it and saves it for your next videos.'),
		pide: [
			x('Constrúyeme un estadio que se arme pieza por pieza y enséñamelo antes de usarlo.', 'Build me a stadium that assembles piece by piece, and show it to me before using it.'),
			x('Guarda ese lugar en mi biblioteca para usarlo en otros videos.', 'Save that place to my library so I can use it in other videos.'),
		],
	},
	componentes: {
		que: x('Esta página es para quien programa en React. Si no es tu caso, describe lo que quieres ver y tu IA lo escribe.', 'This page is for people who code in React. If that’s not you, describe what you want to see and your AI writes it.'),
		pide: [x('Haz una escena propia donde unas barras crezcan como edificios, una por cada país.', 'Make a custom scene where bars grow like buildings, one for each country.')],
	},
	cli: {
		que: x('Los comandos son órdenes que se escriben en la terminal. Tu IA los corre por ti.', 'Commands are orders typed in the terminal. Your AI runs them for you.'),
		pide: [
			x('Revisa si a Morfeo le falta algo en mi computadora y arréglalo.', 'Check whether Morfeo is missing anything on my computer and fix it.'),
			x('Actualiza Morfeo en este proyecto y dime qué hay de nuevo.', 'Update Morfeo in this project and tell me what’s new.'),
		],
	},
	config: {
		que: x('Aquí vive la configuración de tu canal: nombre, colores, voz y redes.', 'This is where your channel’s settings live: name, colors, voice and social links.'),
		pide: [x('Cambia el nombre de mi canal a [nombre] y pon mis redes: [redes].', 'Change my channel’s name to [name] and add my social links: [links].')],
	},
};

export type Mensaje = {titulo: Texto; texto: Texto};
export type Grupo = {id: string; titulo: Texto; nota: Texto; mensajes: Mensaje[]};
const de = (g: string, i: number, es: string, en: string): Mensaje => ({titulo: x(es, en), texto: GUIAS[g].pide[i]});

/** La biblioteca de /guia/prompts, por lo que la persona quiere lograr. */
export const BIBLIOTECA: Grupo[] = [
	{
		id: 'empezar', titulo: x('Empezar', 'Get started'), nota: x('Una sola vez, para dejar todo listo.', 'Just once, to get everything ready.'),
		mensajes: [
			{titulo: x('Instalar Morfeo', 'Install Morfeo'), texto: INSTALAR},
			{titulo: x('Poner tu canal', 'Set up your channel'), texto: x('Configúrame', 'Configúrame (set me up)')},
			de('esencia', 1, 'Que conozca tu canal', 'Let it get to know your channel'),
		],
	},
	{
		id: 'ideas', titulo: x('Encontrar un tema', 'Find a topic'), nota: x('Cuando no sabes qué grabar.', 'When you don’t know what to make.'),
		mensajes: [
			de('publicar', 0, 'Temas para la semana', 'Topics for the week'),
			{titulo: x('Partir de algo que ya funciona', 'Start from something that works'), texto: x('Busca qué temas sobre [tu tema] están funcionando este mes en YouTube Shorts y proponme 5 ideas propias, sin copiar ningún video.', 'Look up which topics about [your theme] are working this month on YouTube Shorts and suggest 5 original ideas, without copying any video.')},
			de('historias', 2, 'Tres formas de contarlo', 'Three ways to tell it'),
		],
	},
	{
		id: 'videos', titulo: x('Pedir un video', 'Ask for a video'), nota: x('Cambia lo que está entre corchetes.', 'Change what’s in brackets.'),
		mensajes: [
			{titulo: x('Dato curioso', 'Curious fact'), texto: x('Hazme un video de 40 segundos sobre por qué [cosa curiosa]. Empieza con lo más raro. Enséñame el guion antes de animarlo.', 'Make me a 40-second video about why [curious thing]. Start with the strangest part. Show me the script before animating it.')},
			de('primera-persona', 0, 'Historia de miedo', 'Scary story'),
			de('como-funciona', 0, 'Cómo funciona algo', 'How something works'),
			de('en-accion', 0, 'Deportes', 'Sports'),
			de('historias', 1, 'Vida de alguien', 'Someone’s life'),
			de('temas-serios', 0, 'Dinero o negocios', 'Money or business'),
			de('series', 0, 'Serie por capítulos', 'Series in episodes'),
			de('largos', 0, 'Video largo para YouTube', 'Long YouTube video'),
		],
	},
	{
		id: 'verse', titulo: x('Cambiar cómo se ve', 'Change how it looks'), nota: x('Sobre un video que ya tienes.', 'For a video you already have.'),
		mensajes: [
			de('estilos', 1, 'Elegir un estilo', 'Pick a style'),
			de('looks', 0, 'Otro acabado', 'Another finish'),
			de('personajes', 0, 'Describir al personaje', 'Describe the character'),
			de('dirigir-lugares', 0, 'Hora, clima y cámara', 'Time, weather and camera'),
			de('dirigir-lugares', 1, 'Que algo pase en su palabra', 'Make something happen on its word'),
			de('textos', 0, 'Subtítulos', 'Subtitles'),
		],
	},
	{
		id: 'oirse', titulo: x('Cambiar cómo suena', 'Change how it sounds'), nota: x('Voz, música y ritmo.', 'Voice, music and pace.'),
		mensajes: [
			de('voces-musica', 0, 'Elegir voz', 'Choose a voice'),
			de('voces-musica', 1, 'Música', 'Music'),
			de('voces-musica', 2, 'Usar tu voz de ElevenLabs', 'Use your ElevenLabs voice'),
		],
	},
	{
		id: 'corregir', titulo: x('Corregir', 'Fix things'), nota: x('Di qué escena, qué cambia y qué se queda igual.', 'Say which scene, what changes and what stays the same.'),
		mensajes: [
			{titulo: x('Un cambio preciso', 'A precise change'), texto: x('En la escena 4, cambia el fondo por una cocina. Deja igual la voz, el texto y lo demás.', 'In scene 4, change the background to a kitchen. Leave the voice, the text and everything else as they are.')},
			de('animacion', 0, 'Se siente lento', 'It feels slow'),
			de('textos', 1, 'Un texto estorba', 'A text is in the way'),
			{titulo: x('El principio no engancha', 'The opening doesn’t hook'), texto: x('El principio no engancha. Dame otras 3 primeras frases muy distintas y dime cuál usarías.', 'The opening doesn’t hook. Give me 3 very different first lines and tell me which one you’d use.')},
			{titulo: x('Que no vuelva a pasar', 'Don’t let it happen again'), texto: x('No me gustó [esto]. Corrígelo y guárdalo en mis gustos para que no se repita.', 'I didn’t like [this]. Fix it and save it to my preferences so it doesn’t happen again.')},
		],
	},
	{
		id: 'falla', titulo: x('Cuando algo falla', 'When something fails'), nota: x('Pega el mensaje tal cual; tu IA lee el error.', 'Paste the message as is; your AI reads the error.'),
		mensajes: [
			{titulo: x('Salió un error', 'There was an error'), texto: x('Salió este error: [pégalo aquí]. Dime con palabras sencillas qué significa, arréglalo y vuelve a intentarlo.', 'I got this error: [paste it here]. Tell me in simple words what it means, fix it and try again.')},
			de('cli', 0, 'Falta algo', 'Something is missing'),
			{titulo: x('Tarda mucho', 'It takes too long'), texto: x('El video está tardando mucho. Hazme primero una versión de prueba rápida.', 'The video is taking too long. Make me a quick test version first.')},
			{titulo: x('No encuentro mi video', 'I can’t find my video'), texto: x('¿Dónde quedó mi video terminado? Abre esa carpeta.', 'Where is my finished video? Open that folder.')},
		],
	},
	{
		id: 'publicar', titulo: x('Publicar', 'Publish'), nota: x('Morfeo no sube nada: te deja los archivos listos.', 'Morfeo doesn’t upload anything: it leaves the files ready for you.'),
		mensajes: [
			{titulo: x('Título y miniatura', 'Title and thumbnail'), texto: x('Dame 5 títulos cortos para este video y haz 3 miniaturas distintas para elegir.', 'Give me 5 short titles for this video and make 3 different thumbnails to choose from.')},
			de('largos', 1, 'Shorts de un video largo', 'Shorts from a long video'),
			de('publicar', 1, 'Qué funciona en tu canal', 'What works on your channel'),
		],
	},
];

/** Los que enseña la portada, con su clip. */
export const PORTADA = [
	{clip: 'isla', ruta: '/guia/historias', ...BIBLIOTECA[2].mensajes[0], texto: x('Hazme un video de 40 segundos sobre una isla que nadie puede visitar.', 'Make me a 40-second video about an island nobody can visit.')},
	{clip: 'combi', ruta: '/guia/primera-persona', ...BIBLIOTECA[2].mensajes[1]},
	{img: 'v7-sistemas', ruta: '/guia/como-funciona', ...BIBLIOTECA[2].mensajes[2], texto: x('Explícame cómo funciona por dentro un control de consola.', 'Explain how a game controller works inside.')},
	{clip: 'jugada', ruta: '/guia/en-accion', ...BIBLIOTECA[2].mensajes[3]},
	{img: 'estilo-corporativo', ruta: '/guia/temas-serios', ...BIBLIOTECA[2].mensajes[5], texto: x('Compara con una gráfica qué consolas de Nintendo se vendieron más. Usa datos con fuente.', 'Compare which Nintendo consoles sold the most, with a chart. Use sourced data.')},
	{img: 'v7-horizontal', ruta: '/guia/largos', ...BIBLIOTECA[2].mensajes[7], texto: x('Hazme un video horizontal de 8 minutos sobre cómo llega la imagen a tu monitor, con capítulos.', 'Make me an 8-minute horizontal video about how the image reaches your monitor, with chapters.')},
] as Array<Mensaje & {clip?: string; img?: string; ruta: string}>;

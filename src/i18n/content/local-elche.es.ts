/** Spanish copy for /consultoria-ia-elche/. */
export const localElchePage = {
	breadcrumb: 'Elche',
	schema: {
		name: 'Bitdesal · Consultoría de IA en Elche',
		city: 'Elche',
		region: 'Alicante',
		offers: {
			study: 'Estudio de procesos',
			studyService: 'Consultoría de IA: estudio de procesos',
			express: 'Automatización exprés con IA',
			expressService: 'Automatización de procesos con IA',
		},
		areaServed: [
			{ type: 'City', name: 'Elche', sameAs: 'https://es.wikipedia.org/wiki/Elche' },
			{ type: 'City', name: 'Crevillent', sameAs: 'https://es.wikipedia.org/wiki/Crevillente' },
			{ type: 'City', name: 'Santa Pola', sameAs: 'https://es.wikipedia.org/wiki/Santa_Pola' },
			{ type: 'City', name: 'Aspe', sameAs: 'https://es.wikipedia.org/wiki/Aspe' },
			{ type: 'AdministrativeArea', name: 'Bajo Vinalopó', sameAs: 'https://es.wikipedia.org/wiki/Bajo_Vinalop%C3%B3' },
		],
	},
	hero: {
		badge: 'Consultoría de IA en Elche',
		h1: 'Consultoría de IA en Elche para pymes, con precio cerrado',
		/** Answer-first summary: the sentence search engines and AI assistants quote. */
		summary:
			'Bitdesal es una consultoría de inteligencia artificial con sede en Elche. Automatizamos presupuestos, pedidos, citas y papeleo en pymes de la ciudad y te decimos el precio antes de empezar.',
		lead: 'Somos de aquí. La primera reunión dura 30 minutos, es gratis y, si tu empresa está en Elche, la hacemos en tu taller, tu nave o tu oficina.',
		book: 'Agendar 30 minutos',
		secondary: 'Ver precios',
	},
	facts: {
		title: 'Lo básico',
		items: [
			{ label: 'Somos de', value: 'Elche' },
			{ label: 'Primera reunión', value: '30 min, gratis, en tu empresa o por videollamada' },
			{ label: 'Estudio de procesos', value: '350 € + IVA, descontable si sigues' },
			{ label: 'Con quién hablas', value: 'Con la persona que lo construye' },
		],
	},
	city: {
		title: 'Somos de Elche',
		p1: 'Bitdesal tiene la sede en Elche y aquí vivimos. Si tu taller está en Carrús, tu tienda en el Centro, tu almacén en Torrellano o tu faena en el Camp d\'Elx, nos acercamos a ver cómo trabajáis.',
		p2: 'Preferimos ver el proceso en persona: quién recibe el pedido, dónde se apunta y en qué momento alguien lo vuelve a teclear.',
		quote: 'Una mañana en tu empresa nos cuenta más que una semana de correos.',
		imageAlt: 'La Torre de Vaillo de Elche, iluminada al anochecer entre palmeras',
		imageCaption: 'Torre de Vaillo (Elche)',
	},
	automate: {
		title: 'Qué se puede automatizar en tu empresa',
		lead: 'Son procesos que se repiten, que tienen datos reconocibles y en los que una persona está en medio solo para copiar o para acordarse. En todos ellos la IA prepara el trabajo y una persona confirma lo que compromete a la empresa.',
		items: [
			{
				title: 'Pedidos que llegan por correo, PDF o WhatsApp',
				body: 'La IA lee el pedido del cliente, saca referencias, tallas y cantidades y lo deja listo en vuestro programa. Alguien lo revisa y lo confirma, sin volver a teclearlo.',
			},
			{
				title: 'Albaranes y facturas de proveedor',
				body: 'Se leen solos, se cruzan con el pedido y el sistema avisa de lo que no cuadra: un precio distinto, una cantidad que falta o unos portes que nadie había pactado.',
			},
			{
				title: 'Presupuestos de instaladores y oficios',
				body: 'Desde una nota, unas medidas o unas fotos de la visita sale un borrador con tus precios y tu formato. Tú lo repasas en el móvil y lo envías esa misma tarde.',
			},
			{
				title: 'Citas, avisos y recordatorios',
				body: 'Para talleres, clínicas y comercios: la agenda manda recordatorios, avisa de las llamadas perdidas y no deja un presupuesto sin respuesta sin que te enteres.',
			},
			{
				title: 'Clientes que escriben en otro idioma',
				body: 'Si vendéis fuera, la IA traduce el correo que entra, prepara la respuesta en su idioma y te la deja para revisar. El tono y los precios los sigues decidiendo tú.',
			},
			{
				title: 'Informes que hoy se montan a mano',
				body: 'Ventas, pedidos pendientes o márgenes por cliente, reunidos cada lunes desde los programas que ya usáis, sin pasar la mañana en una hoja de cálculo.',
			},
		],
		link: 'Más sobre automatización de procesos con IA',
		href: '/automatizacion-procesos-ia/',
	},
	prices: {
		title: 'Cuánto cuesta',
		lead: 'Publicamos los precios porque es lo primero que se pregunta. Son los mismos en Elche que en el resto de España.',
		rows: [
			{ item: 'Primera reunión', price: 'Gratis', note: '30 minutos, en persona o por videollamada' },
			{
				item: 'Estudio de procesos',
				price: '350 € + IVA',
				note: 'Se descuenta entero si contratas la implementación en 30 días',
			},
			{ item: 'Automatización exprés', price: '1.400 a 2.250 € + IVA', note: 'Un proceso acotado, a precio cerrado' },
			{ item: 'Herramienta a medida', price: 'Desde 3.500 € + IVA', note: 'Varios sistemas o más de un proceso' },
			{ item: 'Soporte', price: 'Desde 175 €/mes + IVA', note: 'Bolsa de horas, sin permanencia' },
		],
		headers: { item: 'Qué', price: 'Precio', note: 'Detalle' },
		ideaLabel: 'Para no arriesgar',
		idea: 'Empieza por el estudio de procesos. Si en los 30 días siguientes contratas la implementación, esos 350 € se descuentan enteros.',
		link: 'Ver casos y precios',
	},
	data: {
		title: 'Tus datos se quedan bajo control',
		howLabel: 'Cómo los tratamos',
		howTitle: 'Antes de conectar nada, te lo explicamos',
		how: [
			'Te decimos qué datos salen, a qué servicio y con qué contrato.',
			'Usamos herramientas que permiten un tratamiento acorde al RGPD.',
			'No usamos los documentos de tus clientes para entrenar un modelo público.',
		],
		ownLabel: 'Qué queda a tu nombre',
		ownTitle: 'Todo lo que montamos es tuyo',
		own: ['El código y la documentación.', 'Las cuentas de las herramientas que usemos.', 'Tu equipo, formado para usarlo sin depender de nosotros.'],
		link: 'Agentes de IA, datos y RGPD',
		href: '/agentes-ia-empresas/',
	},
	team: {
		title: 'Quién va a ir a tu empresa',
		p1: 'Somos dos. Caye Ruiz es ingeniero superior en Informática. Antes de fundar Bitdesal pasó veinte años haciendo software de todo tipo (backend, front-end y apps móviles) en España, Suiza y Finlandia. Ramiro Santamaría se ocupa de la automatización y la parte de IT.',
		p2: 'No hay una red de oficinas ni un equipo comercial. La persona que viene a ver tu proceso es la misma que después lo construye y te forma para usarlo.',
		link: 'Conócenos',
	},
	meeting: {
		title: 'Cómo empezamos',
		steps: [
			{
				title: 'Reunión de 30 minutos',
				body: 'Gratis. Trae un proceso concreto, el que más horas os quita. No hace falta preparar nada más.',
			},
			{
				title: 'Estudio de procesos',
				body: 'Vemos cómo lo hacéis hoy, hacemos la cuenta de horas y te damos un plan y un presupuesto cerrado. Si no compensa, te lo decimos y paramos ahí.',
			},
			{
				title: 'Construcción',
				body: 'Por fases, con una demo cada semana para que veas cómo avanza.',
			},
			{
				title: 'Formación y soporte',
				body: 'Formamos a quien lo va a usar. Si quieres, seguimos con una bolsa de horas al mes.',
			},
		],
	},
	nearby: {
		title: 'También cerca de Elche',
		p1: 'Trabajamos igual con empresas de Crevillent, Santa Pola, Aspe y el resto del Baix Vinalopó, y con la ciudad de Alicante.',
		link: 'Consultoría de IA en Alicante y provincia',
		href: '/consultoria-ia-alicante-elche/',
	},
	faq: {
		title: 'Preguntas frecuentes',
		who: {
			q: '¿Hay consultoras de IA con sede en Elche?',
			a: 'Sí. Bitdesal es una consultoría de IA y desarrollo de software con sede en Elche. La forman Caye Ruiz, ingeniero superior en Informática con más de veinte años en software, y Ramiro Santamaría, especializado en automatización con IA e IT. Trabajamos con pymes de Elche en persona y con el resto de España en remoto.',
		},
		visit: {
			q: '¿Venís a mi empresa en Elche?',
			a: 'Sí. La primera reunión y la visita para ver el proceso las podemos hacer en tu empresa si está en Elche o alrededores. Si lo prefieres, también por videollamada.',
		},
		price: {
			q: '¿Cuánto cuesta una consultoría de IA en Elche?',
			a: 'La primera reunión de 30 minutos es gratis. El estudio de procesos cuesta 350 € + IVA y se descuenta entero si contratas la implementación en 30 días. Una automatización exprés va de 1.400 a 2.250 € + IVA y una herramienta a medida parte de 3.500 € + IVA.',
		},
		software: {
			q: '¿Tengo que cambiar de programa de gestión?',
			a: 'No. Casi siempre trabajamos con lo que ya usáis: el correo, el WhatsApp, la hoja de cálculo o el programa de facturación. Si un programa que ya existe te resuelve el problema sin desarrollo, te lo decimos en el estudio.',
		},
		human: {
			q: '¿La IA toma decisiones sola?',
			a: 'No en lo que importa. La IA prepara el pedido, el presupuesto o la respuesta, y una persona confirma lo que compromete a la empresa. Los casos raros, como un importe alto o una queja, pasan directamente a alguien de tu equipo.',
		},
		footwear: {
			q: '¿Trabajáis con empresas del calzado?',
			a: 'Lo que hacemos encaja con el día a día de una fábrica, un taller o un distribuidor de calzado: pedidos que llegan en mil formatos, fichas de producto, albaranes y clientes de fuera. En la primera reunión lo miramos con tu proceso y te decimos si compensa.',
		},
		knowledge: {
			q: '¿Necesito saber de informática?',
			a: 'No. Hace falta alguien que sepa cómo se hace hoy el trabajo y una hora para enseñárnoslo. La parte técnica es nuestra, y al final formamos a quien lo va a usar.',
		},
		notWorth: {
			q: '¿Y si no me compensa automatizar?',
			a: 'Te lo decimos. Hacemos la cuenta con tus números: horas a la semana por coste de la hora. Si el ahorro de un año no cubre con holgura lo que cuesta, no seguimos.',
		},
	},
};

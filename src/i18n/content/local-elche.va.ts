import type { localElchePage as EsCopy } from './local-elche.es';

/** Valencian copy for /va/consultoria-ia-elche/. Uses Elx and Alacant: verify-va-dist rejects «Elche» and «Alicante». */
export const localElchePageVa: typeof EsCopy = {
	breadcrumb: 'Elx',
	schema: {
		name: "Bitdesal · Consultoria d'IA a Elx",
		city: 'Elx',
		region: 'Alacant',
		offers: {
			study: 'Estudi de processos',
			studyService: 'Consultoria d\'IA: estudi de processos',
			express: 'Automatització exprés amb IA',
			expressService: 'Automatització de processos amb IA',
		},
		areaServed: [
			{ type: 'City', name: 'Elx', sameAs: 'https://ca.wikipedia.org/wiki/Elx' },
			{ type: 'City', name: 'Crevillent', sameAs: 'https://ca.wikipedia.org/wiki/Crevillent' },
			{ type: 'City', name: 'Santa Pola', sameAs: 'https://ca.wikipedia.org/wiki/Santa_Pola' },
			{ type: 'City', name: 'Asp', sameAs: 'https://ca.wikipedia.org/wiki/Asp' },
			{ type: 'AdministrativeArea', name: 'Baix Vinalopó', sameAs: 'https://ca.wikipedia.org/wiki/Baix_Vinalop%C3%B3' },
		],
	},
	hero: {
		badge: "Consultoria d'IA a Elx",
		h1: "Consultoria d'IA a Elx per a pimes, amb preu tancat",
		summary:
			"Bitdesal és una consultoria d'intel·ligència artificial amb seu a Elx. Automatitzem pressupostos, comandes, cites i paperassa en pimes de la ciutat i et diem el preu abans de començar.",
		lead: "Som d'ací. La primera reunió dura 30 minuts, és gratis i, si la teua empresa està a Elx, la fem al teu taller, a la teua nau o a la teua oficina.",
		book: 'Reservar 30 minuts',
		secondary: 'Veure preus',
	},
	facts: {
		title: 'El bàsic',
		items: [
			{ label: 'Som de', value: 'Elx' },
			{ label: 'Primera reunió', value: '30 min, gratis, a la teua empresa o per videotrucada' },
			{ label: 'Estudi de processos', value: '350 € + IVA, descomptable si continues' },
			{ label: 'Amb qui parles', value: 'Amb la persona que ho construeix' },
		],
	},
	city: {
		title: "Som d'Elx",
		p1: "Bitdesal té la seu a Elx i ací vivim. Si el teu taller està a Carrús, la teua botiga al Centre, el teu magatzem a Torrellano o la teua faena al Camp d'Elx, ens acostem a veure com treballeu.",
		p2: "Preferim veure el procés en persona: qui rep la comanda, on s'apunta i en quin moment algú la torna a teclejar.",
		quote: 'Un matí a la teua empresa ens conta més que una setmana de correus.',
		imageAlt: "La Torre de Vaillo d'Elx, il·luminada al vespre entre palmeres",
		imageCaption: 'Torre de Vaillo (Elx)',
	},
	automate: {
		title: 'Què es pot automatitzar a la teua empresa',
		lead: "Són processos que es repeteixen, amb dades reconeixibles, en què una persona està enmig només per a copiar o per a recordar-se'n. En tots, la IA prepara la faena i una persona confirma el que compromet l'empresa.",
		items: [
			{
				title: 'Comandes que arriben per correu, PDF o WhatsApp',
				body: 'La IA llig la comanda del client, trau referències, talles i quantitats i la deixa preparada en el vostre programa. Algú la revisa i la confirma, sense tornar-la a teclejar.',
			},
			{
				title: 'Albarans i factures de proveïdor',
				body: 'Es lligen sols, es creuen amb la comanda i el sistema avisa del que no quadra: un preu diferent, una quantitat que falta o uns ports que ningú havia pactat.',
			},
			{
				title: "Pressupostos d'instal·ladors i oficis",
				body: "D'una nota, unes mesures o unes fotos de la visita ix un esborrany amb els teus preus i el teu format. Tu el repasses al mòbil i l'envies eixa mateixa vesprada.",
			},
			{
				title: 'Cites, avisos i recordatoris',
				body: "Per a tallers, clíniques i comerços: l'agenda envia recordatoris, avisa de les telefonades perdudes i no deixa cap pressupost sense resposta sense que te n'assabentes.",
			},
			{
				title: 'Clients que escriuen en un altre idioma',
				body: 'Si veneu fora, la IA tradueix el correu que entra, prepara la resposta en el seu idioma i te la deixa per a revisar. El to i els preus els continues decidint tu.',
			},
			{
				title: 'Informes que hui es munten a mà',
				body: 'Vendes, comandes pendents o marges per client, reunits cada dilluns des dels programes que ja feu servir, sense passar el matí en un full de càlcul.',
			},
		],
		link: "Més sobre la nostra consultoria d'IA",
		href: '/va/consultoria-ia/',
	},
	prices: {
		title: 'Quant costa',
		lead: "Publiquem els preus perquè és el primer que es pregunta. Són els mateixos a Elx que a la resta d'Espanya.",
		rows: [
			{ item: 'Primera reunió', price: 'Gratis', note: '30 minuts, en persona o per videotrucada' },
			{
				item: 'Estudi de processos',
				price: '350 € + IVA',
				note: 'Es descompta sencer si contractes la implementació en 30 dies',
			},
			{ item: 'Automatització exprés', price: 'De 1.400 a 2.250 € + IVA', note: 'Un procés acotat, a preu tancat' },
			{ item: 'Eina a mida', price: 'Des de 3.500 € + IVA', note: "Diversos sistemes o més d'un procés" },
			{ item: 'Suport', price: 'Des de 175 €/mes + IVA', note: "Bossa d'hores, sense permanència" },
		],
		headers: { item: 'Què', price: 'Preu', note: 'Detall' },
		ideaLabel: 'Per a no arriscar',
		idea: "Comença per l'estudi de processos. Si en els 30 dies següents contractes la implementació, eixos 350 € es descompten sencers.",
		link: 'Veure casos i preus',
	},
	data: {
		title: 'Les teues dades, sota control',
		howLabel: 'Com les tractem',
		howTitle: "Abans de connectar res, t'ho expliquem",
		how: [
			'Et diem quines dades ixen, a quin servei i amb quin contracte.',
			"Fem servir eines que permeten un tractament d'acord amb el RGPD.",
			'No fem servir els documents dels teus clients per a entrenar un model públic.',
		],
		ownLabel: 'Què queda a nom teu',
		ownTitle: 'Tot el que muntem és teu',
		own: [
			'El codi i la documentació.',
			'Els comptes de les eines que fem servir.',
			'El teu equip, format per a fer-ho servir sense dependre de nosaltres.',
		],
		link: "Més sobre la nostra consultoria d'IA",
		href: '/va/consultoria-ia/',
	},
	team: {
		title: 'Qui vindrà a la teua empresa',
		p1: "Som dos. Caye Ruiz és enginyer superior en Informàtica. Abans de fundar Bitdesal va passar vint anys fent programari de tota mena (backend, front-end i aplicacions mòbils) a Espanya, Suïssa i Finlàndia. Ramiro Santamaría s'ocupa de l'automatització i de la part d'IT.",
		p2: "No hi ha una xarxa d'oficines ni un equip comercial. La persona que ve a veure el teu procés és la mateixa que després el construeix i et forma per a fer-lo servir.",
		link: 'Coneix-nos',
	},
	meeting: {
		title: 'Com comencem',
		steps: [
			{
				title: 'Reunió de 30 minuts',
				body: 'Gratis. Porta un procés concret, el que més hores vos furta. No cal preparar res més.',
			},
			{
				title: 'Estudi de processos',
				body: "Mirem com ho feu hui, fem el compte d'hores i et donem un pla i un pressupost tancat. Si no compensa, t'ho diem i parem ací.",
			},
			{
				title: 'Construcció',
				body: 'Per fases, amb una demo cada setmana perquè veges com avança.',
			},
			{
				title: 'Formació i suport',
				body: "Formem qui ho farà servir. Si vols, continuem amb una bossa d'hores al mes.",
			},
		],
	},
	nearby: {
		title: "També prop d'Elx",
		p1: "Treballem igual amb empreses de Crevillent, Santa Pola, Asp i la resta del Baix Vinalopó, i amb la ciutat d'Alacant.",
		link: "La nostra consultoria d'IA",
		href: '/va/consultoria-ia/',
	},
	faq: {
		title: 'Preguntes freqüents',
		who: {
			q: "Hi ha consultores d'IA amb seu a Elx?",
			a: "Sí. Bitdesal és una consultoria d'IA i desenvolupament de programari amb seu a Elx. La formen Caye Ruiz, enginyer superior en Informàtica amb més de vint anys en programari, i Ramiro Santamaría, especialitzat en automatització amb IA i IT. Treballem amb pimes d'Elx en persona i amb la resta d'Espanya en remot.",
		},
		visit: {
			q: 'Veniu a la meua empresa a Elx?',
			a: 'Sí. La primera reunió i la visita per a veure el procés les podem fer a la teua empresa si està a Elx o als voltants. Si ho prefereixes, també per videotrucada.',
		},
		price: {
			q: "Quant costa una consultoria d'IA a Elx?",
			a: "La primera reunió de 30 minuts és gratis. L'estudi de processos costa 350 € + IVA i es descompta sencer si contractes la implementació en 30 dies. Una automatització exprés va de 1.400 a 2.250 € + IVA i una eina a mida parteix de 3.500 € + IVA.",
		},
		software: {
			q: 'He de canviar de programa de gestió?',
			a: "No. Quasi sempre treballem amb el que ja feu servir: el correu, el WhatsApp, el full de càlcul o el programa de facturació. Si un programa que ja existix et resol el problema sense desenvolupament, t'ho diem en l'estudi.",
		},
		human: {
			q: 'La IA pren decisions sola?',
			a: "No en el que importa. La IA prepara la comanda, el pressupost o la resposta, i una persona confirma el que compromet l'empresa. Els casos rars, com un import alt o una queixa, passen directament a algú del teu equip.",
		},
		footwear: {
			q: 'Treballeu amb empreses del calçat?',
			a: "El que fem encaixa amb el dia a dia d'una fàbrica, un taller o un distribuïdor de calçat: comandes que arriben en mil formats, fitxes de producte, albarans i clients de fora. En la primera reunió ho mirem amb el teu procés i et diem si compensa.",
		},
		knowledge: {
			q: "He de saber d'informàtica?",
			a: 'No. Cal algú que sàpia com es fa hui la faena i una hora per a ensenyar-nos-la. La part tècnica és nostra, i al final formem qui ho farà servir.',
		},
		notWorth: {
			q: 'I si no em compensa automatitzar?',
			a: "T'ho diem. Fem el compte amb els teus números: hores a la setmana pel cost de l'hora. Si l'estalvi d'un any no cobreix amb folgança el que costa, no continuem.",
		},
	},
};

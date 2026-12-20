import type { localElchePage as EsCopy } from './local-elche.es';

/** English copy for /en/consultoria-ia-elche/. */
export const localElchePageEn: typeof EsCopy = {
	breadcrumb: 'Elche',
	schema: {
		name: 'Bitdesal · AI consulting in Elche',
		city: 'Elche',
		region: 'Alicante',
		offers: {
			study: 'Process study',
			studyService: 'AI consulting: process study',
			express: 'Express AI automation',
			expressService: 'AI process automation',
		},
		areaServed: [
			{ type: 'City', name: 'Elche', sameAs: 'https://en.wikipedia.org/wiki/Elche' },
			{ type: 'City', name: 'Crevillent', sameAs: 'https://en.wikipedia.org/wiki/Crevillent' },
			{ type: 'City', name: 'Santa Pola', sameAs: 'https://en.wikipedia.org/wiki/Santa_Pola' },
			{ type: 'City', name: 'Aspe', sameAs: 'https://en.wikipedia.org/wiki/Aspe' },
			{ type: 'AdministrativeArea', name: 'Baix Vinalopó', sameAs: 'https://en.wikipedia.org/wiki/Baix_Vinalop%C3%B3' },
		],
	},
	hero: {
		badge: 'AI consulting in Elche',
		h1: 'AI consulting in Elche for small businesses, at a fixed price',
		summary:
			'Bitdesal is an AI consultancy based in Elche. We automate quotes, orders, appointments and paperwork for local businesses, and you know the price before we start.',
		lead: "We're from here. The first meeting takes 30 minutes, it's free, and if your business is in Elche we can hold it at your workshop, warehouse or office.",
		book: 'Book 30 minutes',
		secondary: 'See prices',
	},
	facts: {
		title: 'The basics',
		items: [
			{ label: 'Based in', value: 'Elche' },
			{ label: 'First meeting', value: '30 min, free, at your place or on a video call' },
			{ label: 'Process study', value: '€350 + VAT, credited if you go ahead' },
			{ label: 'Who you talk to', value: 'The person who builds it' },
		],
	},
	city: {
		title: "We're from Elche",
		p1: "Bitdesal is based in Elche and this is where we live. Whether your workshop is in Carrús, your shop in the Centro, your warehouse in Torrellano or your work out in the Camp d'Elx, we'll come over and see how you do things.",
		p2: 'We like to see the process in person: who takes the order, where it gets written down and at what point someone types it in again.',
		quote: 'A morning at your business tells us more than a week of emails.',
		imageAlt: 'The Torre de Vaillo in Elche, lit up at dusk among palm trees',
		imageCaption: 'Torre de Vaillo (Elche)',
	},
	automate: {
		title: 'What you can automate in your business',
		lead: 'These are tasks that repeat, with recognisable data, where someone is only in the middle to copy things or to remember them. In every case the AI prepares the work and a person signs off anything that commits the business.',
		items: [
			{
				title: 'Orders that arrive by email, PDF or WhatsApp',
				body: 'The AI reads the customer\'s order, picks out references, sizes and quantities and has it ready in your system. Someone checks and confirms it without typing it again.',
			},
			{
				title: 'Delivery notes and supplier invoices',
				body: 'They get read automatically and matched against the order, and the system flags what doesn\'t add up: a different price, a missing quantity or shipping nobody agreed to.',
			},
			{
				title: 'Quotes for installers and trades',
				body: 'A note, a few measurements or some photos from the visit become a draft with your prices and your layout. You check it on your phone and send it the same afternoon.',
			},
			{
				title: 'Appointments, alerts and reminders',
				body: 'For workshops, clinics and shops: the calendar sends reminders, tells you about missed calls and lets you know when a quote has gone unanswered.',
			},
			{
				title: 'Customers who write in another language',
				body: 'If you sell abroad, the AI translates the incoming email, drafts a reply in their language and leaves it for you to review. You still decide the tone and the prices.',
			},
			{
				title: 'Reports that are put together by hand',
				body: 'Sales, pending orders or margins per customer, pulled together every Monday from the software you already use, instead of a morning spent in a spreadsheet.',
			},
		],
		link: 'More about our AI consulting',
		href: '/en/consultoria-ia/',
	},
	prices: {
		title: 'What it costs',
		lead: "We publish our prices because it's the first thing people ask. They're the same in Elche as anywhere else in Spain.",
		rows: [
			{ item: 'First meeting', price: 'Free', note: '30 minutes, in person or on a video call' },
			{
				item: 'Process study',
				price: '€350 + VAT',
				note: 'Fully credited if you hire the implementation within 30 days',
			},
			{ item: 'Express automation', price: '€1,400 to €2,250 + VAT', note: 'One well-defined process, at a fixed price' },
			{ item: 'Custom tool', price: 'From €3,500 + VAT', note: 'Several systems or more than one process' },
			{ item: 'Support', price: 'From €175/month + VAT', note: 'Bank of hours, no lock-in' },
		],
		headers: { item: 'What', price: 'Price', note: 'Details' },
		ideaLabel: 'A low-risk start',
		idea: 'Start with the process study. If you hire the implementation within the next 30 days, the €350 is credited in full.',
		link: 'See work and pricing',
	},
	data: {
		title: 'Your data stays under your control',
		howLabel: 'How we handle it',
		howTitle: 'Before we connect anything, we explain it',
		how: [
			'We tell you what data leaves, which service it goes to and under what contract.',
			'We use tools that allow GDPR-compliant processing.',
			'We never use your customers\' documents to train a public model.',
		],
		ownLabel: 'What stays in your name',
		ownTitle: 'Everything we build is yours',
		own: [
			'The code and the documentation.',
			'The accounts for every tool we use.',
			'Your team, trained to run it without relying on us.',
		],
		link: 'More about our AI consulting',
		href: '/en/consultoria-ia/',
	},
	team: {
		title: 'Who will come to your business',
		p1: 'There are two of us. Caye Ruiz holds an M.S. in Computer Science. Before founding Bitdesal he spent twenty years building every kind of software (backend, front-end and mobile apps) in Spain, Switzerland and Finland. Ramiro Santamaría looks after automation and IT.',
		p2: 'There is no network of offices and no sales team. The person who comes to see your process is the same person who then builds it and trains you to use it.',
		link: 'Meet us',
	},
	meeting: {
		title: 'How we start',
		steps: [
			{
				title: '30-minute meeting',
				body: 'Free. Bring one specific task, the one that eats the most hours. You don\'t need to prepare anything else.',
			},
			{
				title: 'Process study',
				body: 'We look at how you do it today, work out the hours and give you a plan and a fixed quote. If it isn\'t worth it, we tell you and stop there.',
			},
			{
				title: 'Build',
				body: 'In phases, with a demo every week so you can see it take shape.',
			},
			{
				title: 'Training and support',
				body: 'We train whoever will use it. If you want, we carry on with a monthly bank of hours.',
			},
		],
	},
	nearby: {
		title: 'Also near Elche',
		p1: 'We work the same way with businesses in Crevillent, Santa Pola, Aspe and the rest of the Baix Vinalopó, and in the city of Alicante.',
		link: 'Our AI consulting service',
		href: '/en/consultoria-ia/',
	},
	faq: {
		title: 'Frequently asked questions',
		who: {
			q: 'Is there an AI consultancy based in Elche?',
			a: 'Yes. Bitdesal is an AI and software consultancy based in Elche. The team is Caye Ruiz, a computer engineer (M.S. in Computer Science) with more than twenty years in software, and Ramiro Santamaría, who specialises in AI automation and IT. We work with Elche businesses in person and with the rest of Spain remotely.',
		},
		visit: {
			q: 'Will you come to my business in Elche?',
			a: 'Yes. We can hold the first meeting and the visit to see the process at your premises if you are in or around Elche. A video call works too if you prefer.',
		},
		price: {
			q: 'How much does AI consulting cost in Elche?',
			a: 'The first 30-minute meeting is free. The process study costs €350 + VAT and is fully credited if you hire the implementation within 30 days. An express automation runs from €1,400 to €2,250 + VAT and a custom tool starts at €3,500 + VAT.',
		},
		software: {
			q: 'Do I have to change my management software?',
			a: 'No. We almost always work with what you already use: email, WhatsApp, spreadsheets or your invoicing software. If an existing product solves the problem without any development, we tell you in the study.',
		},
		human: {
			q: 'Does the AI make decisions on its own?',
			a: 'Not the ones that matter. The AI prepares the order, the quote or the reply, and a person confirms anything that commits the business. Unusual cases, such as a large amount or a complaint, go straight to someone on your team.',
		},
		footwear: {
			q: 'Do you work with footwear companies?',
			a: 'What we do fits the daily work of a shoe factory, workshop or distributor: orders arriving in every format, product sheets, delivery notes and customers abroad. In the first meeting we look at it with your process and tell you whether it is worth it.',
		},
		knowledge: {
			q: 'Do I need to know about computers?',
			a: 'No. You need someone who knows how the work is done today and an hour to show us. The technical side is ours, and at the end we train whoever will use it.',
		},
		notWorth: {
			q: 'What if automating isn\'t worth it for me?',
			a: 'We tell you. We do the maths with your numbers: hours per week times the cost of an hour. If a year of savings doesn\'t comfortably cover the cost, we don\'t go ahead.',
		},
	},
};

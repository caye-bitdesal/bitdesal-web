export type Language = 'en' | 'es' | 'fi' | 'va';

export const supportedLanguages: readonly Language[] = ['en', 'es', 'fi', 'va'] as const;
export const defaultLanguage: Language = 'es';

/** Resolve a dot-separated key in a locale dictionary. */
export function createTranslator(lang: Language) {
	const dict = translations[lang] ?? translations[defaultLanguage];
	return function t(key: string, fallback = ''): string {
		const keys = key.split('.');
		let value: unknown = dict;
		for (const k of keys) {
			if (value && typeof value === 'object' && k in (value as object)) {
				value = (value as Record<string, unknown>)[k];
			} else {
				return fallback || key;
			}
		}
		return typeof value === 'string' ? value : fallback || key;
	};
}

import { translations as makeTranslations } from './make-translations';
import {
	androidAuditPage,
	androidConsultingPage,
	consultoriaPageExpanded,
} from './content/android-pages.es';
import {
	androidConsultingPage as androidConsultingPageEn,
	consultoriaPageExpanded as consultoriaPageExpandedEn,
} from './content/android-pages.en';
import {
	androidConsultingPage as androidConsultingPageFi,
	consultoriaPageExpanded as consultoriaPageExpandedFi,
} from './content/android-pages.fi';
import { iaPageExtra as iaPageExtraEs } from './content/ia-consulting.es';
import { iaPageExtra as iaPageExtraEn } from './content/ia-consulting.en';
import { iaPageExtra as iaPageExtraFi } from './content/ia-consulting.fi';
import { localeVa } from './generated/locale-va';

export const translations: Record<Language, any> = {
	es: {
		...makeTranslations.es,
		services: {
			...makeTranslations.es.services,
			ai: {
				title: 'Desarrollo asistido por IA',
				description:
					'Integramos agentes y herramientas (Cursor, revisiones automáticas, generación de tests, flujos con Figma) para acelerar la entrega y mejorar la calidad sin cambiar tu producto.',
				agentsTitle: 'Agentes y automatización para desarrollo',
				agent1: 'Code reviews asistidos por agentes',
				agent2: 'Generación de unit tests y UI tests',
				agent3: 'Spec Driven Development desde la planificación hasta el diseño, implementación, testing y release',
				agent4: 'Refactors guiados, documentación y QA asistidos',
			},
			mentorship: {
				...makeTranslations.es.services.mentorship,
				topic5: 'Desarrollo asistido por IA',
			},
		},
		nav: {
			home: 'Inicio',
			iaService: 'Consultoría de IA',
			softwareService: 'Desarrollo de software',
			about: 'Nosotros',
			pricing: 'Precios',
			workAndPricing: 'Casos y precios',
			blog: 'Blog',
			projects: 'Proyectos',
			contact: 'Contacto',
			language: 'Idioma',
		},
		workAndPricing: {
			title: 'Casos y precios',
			subtitle: 'Lo que hemos hecho y lo que cuesta trabajar con nosotros, sin letra pequeña.',
			tabCases: 'Casos',
			tabPricing: 'Precios',
		},
		footer: {
			tagline: 'Desarrollo Android, IA y consultoría de alto nivel',
			servicesTitle: 'Servicios',
			iaService: 'Consultoría de IA para empresas',
			softwareService: 'Desarrollo y consultoría de software',
			androidDev: 'Desarrollo Android',
			ai: 'Inteligencia Artificial',
			mentorship: 'Mentoría',
			consulting: 'Consultoría',
			companyTitle: 'Empresa',
			aboutUs: 'Nosotros',
			androidConsulting: 'desarrollo de apps Android',
			pricing: 'Precios',
			workAndPricing: 'Casos y precios',
			blog: 'Blog',
			projects: 'Proyectos',
			contactTitle: 'Contacto',
			location: 'Elche · Comunidad Valenciana',
			officeLine: 'Bitdesal · Elche (Alicante)',
			localIaLink: 'Consultoría de IA en Elche y Alicante',
			linkedin: 'LinkedIn',
			rights: 'Todos los derechos reservados.',
			legalNotice: 'Aviso legal',
			privacy: 'Privacidad',
		},
		contact: {
			title: 'Hablemos de tu proyecto',
			lead: 'Cuéntanos qué necesitas. Te respondemos en menos de 24 horas laborables.',
			name: 'Nombre',
			company: 'Empresa',
			topicLabel: '¿En qué podemos ayudarte?',
			topicIa: 'Consultoría de IA — automatizar procesos',
			topicSoftware: 'Desarrollo o consultoría de software',
			topicOther: 'Otro',
			message: 'Mensaje',
			emailOrPhone: 'Email o teléfono',
			submit: 'Enviar',
			successTitle: 'Mensaje enviado',
			success: 'Gracias por escribirnos. Te responderemos en menos de 24 horas laborables.',
			error: 'No se pudo enviar. Escríbenos a caye@bitdesal.com.',
			captchaError: 'Completa la verificación antispam antes de enviar.',
			alternatives: 'O si prefieres:',
			book: 'Agenda 30 min gratis',
			whatsapp: 'WhatsApp',
			location:
				'Elche · Comunidad Valenciana · Principalmente en remoto; planificación presencial en Alicante y alrededores; desplazamientos puntuales al resto de España o la UE',
			consentBefore: 'He leído la ',
			privacyPolicy: 'política de privacidad',
			consentAfter: ' y acepto que tratéis mis datos para responder a mi solicitud.',
			dataNotice:
				'Responsable: Bitdesal S.L. (Bitdesal). Finalidad: responder a tu solicitud de contacto. Legitimación: tu consentimiento y la aplicación de medidas precontractuales. Destinatarios: Formspree, proveedor del formulario (EE. UU.), y Cloudflare Turnstile para la verificación antispam. Derechos: acceso, rectificación, supresión y otros, como se explica en la política de privacidad.',
		},
		common: {
			bookCta: 'Agenda 30 min gratis',
			seeHowIWork: 'Ver qué hacemos',
			seePrices: 'Ver precios',
			meetUs: 'Conócenos',
			meetMe: 'Conócenos',
		},
		theme: {
			switchToLight: 'Modo claro',
			switchToDark: 'Modo oscuro',
		},
		blog: {
			...makeTranslations.es.blog,
			hero: {
				title: 'Blog',
				subtitle: 'Artículos de Bitdesal en LinkedIn y Medium sobre Android, IA e ingeniería',
			},
			filters: {
				all: 'Todos',
				business: 'Para empresas',
				technical: 'Técnico',
			},
			onSite: 'En bitdesal.com',
			external: 'También en LinkedIn',
			back: '← Blog',
			published: 'Publicado',
			updated: 'Actualizado',
			reading: 'min de lectura',
			related: 'Artículos relacionados',
			by: 'Por',
		},
		pricing: {
			hero: {
				badge: 'Precio transparente',
				title: 'Sabes lo que vas a pagar antes de empezar',
				lead: 'Consultoría de IA y desarrollo de software con precio claro desde el principio.',
				subtitle:
					'Trabajamos por fases para que sepas qué resolvemos, cuánto tarda y qué costará antes de que empiece el desarrollo.',
				cta: 'Agenda 30 min gratis',
				details: 'Ver el enfoque',
			},
			blocks: {
				study: {
					title: 'Estudio de procesos',
					price: '350 € + IVA (precio cerrado)',
					note: '≈10 h; 525 € + IVA si hay varios departamentos o sistemas.',
					description:
						'Incluye evaluación de requisitos y estudio de procesos y sistemas. Entregable: diagnóstico, solución propuesta, plan por fases y presupuesto cerrado.',
					discount: '100 % descontable si contratas la implementación en los 30 días siguientes.',
				},
				implementation: {
					title: 'Implementación',
					price: 'Precio cerrado',
					description:
						'Según el estudio: rediseño, tecnología, plan, desarrollo, pruebas y formación.',
				},
				support: {
					title: 'Soporte',
					price: 'Bolsas mensuales',
					description: '175 € / 350 € / 700 € + IVA (5/10/20 h). Solo se factura lo consumido. Sin permanencia.',
				},
			},
			sections: {
				ia: 'Consultoría de IA para empresas',
				software: 'Desarrollo y consultoría de software',
			},
			softwareBlock: {
				title: 'Desarrollo y consultoría de software',
				hourly: '35 €/h + IVA. Tarifa de referencia para desarrollo, arquitectura y mentoría.',
				bundles: 'Bolsas mensuales: 175 € / 350 € / 700 € + IVA (5/10/20 h), sin permanencia.',
				fixed: 'Proyecto a precio cerrado tras especificación y plan por fases.',
				international:
					'Desarrollo y consultoría de software para empresas internacionales: 50 €/h para empresas de la UE (el IVA lo gestiona el cliente). 75 €/h para empresas fuera de la UE.',
			},
			breakdownToggle: 'Ver el desglose por fases',
			packages: {
				title: 'Paquetes orientativos',
				express: {
					title: 'Automatización exprés',
					price: '1.400–2.250 € + IVA',
					time: '2–3 semanas',
					description:
						'Un proceso concreto: presupuestos, facturas, citas, partes de trabajo o documentos con IA.',
				},
				custom: {
					title: 'Herramienta a medida / app',
					price: 'Desde 3.500 € + IVA',
					description: 'Software adaptado a tu forma de trabajar, con integraciones y formación.',
				},
				maintenance: {
					title: 'Mantenimiento',
					price: 'Desde 175 €/mes + IVA',
					description: 'Bolsas de horas para incidencias, ajustes y mejoras.',
				},
			},
			faq: {
				title: 'Preguntas sobre precios',
				overrun: {
					q: '¿Qué pasa si el proyecto se alarga?',
					a: 'El precio cerrado no cambia salvo que cambiemos el alcance, y eso siempre lo acordamos antes por escrito.',
				},
				payment: {
					q: '¿Cómo se paga?',
					a: 'Por transferencia bancaria, PayPal o Bizum, como te resulte más cómodo. Siempre recibes factura con IVA desglosado.',
				},
				commitment: {
					q: '¿Hay permanencia?',
					a: 'Ninguna. Te quedas con nosotros porque te compensa, no porque te obligue un contrato. Puedes dejar el soporte cuando quieras, sin penalizaciones y sin dar explicaciones.',
				},
			},
			rate: {
				unit: '/hora + IVA',
				note: 'Todos los importes indicados son + IVA.',
			},
			included: {
				estimate: 'Estimación inicial desde el primer día',
				time: 'Solo se factura el tiempo dedicado',
				training: 'Formación en las herramientas implementadas incluida',
				handoff: 'Código y documentación listos para continuar',
				support: 'Soporte tras el lanzamiento con bolsas de horas mensuales',
			},
			approach: {
				eyebrow: 'El enfoque',
				title: 'Tres principios del proceso',
				subtitle:
					'Un método para que la inversión se note en el día a día, no solo en una presentación.',
				strategy:
					'Consultoría para digitalizar el funcionamiento de la empresa e integrar la IA donde aligera la burocracia: aprobaciones, documentos, reporting y el trabajo que todavía se mueve a mano.',
			},
			principles: {
				find: {
					title: 'Encontrar la burocracia',
					description:
						'Revisamos aprobaciones, documentos y traspasos que frenan a la empresa, y estimamos el trabajo antes de empezar a desarrollar.',
				},
				connect: {
					title: 'Digitalizar y conectar la IA',
					description:
						'Convertimos ese proceso en software y colocamos la IA donde quita repetición, dentro de las herramientas que el equipo ya usa.',
				},
				operate: {
					title: 'Dejarlo en el día a día',
					description:
						'La formación, el código y la documentación se quedan en tu equipo. Después del lanzamiento, el soporte sigue con bolsas de horas mensuales.',
				},
			},
			phases: {
				eyebrow: 'El proceso',
				title: 'Fases del servicio',
				subtitle:
					'Las horas son orientativas; el alcance final y el presupuesto cerrado se confirman tras la valoración inicial.',
				coreLabel: 'Idea central:',
				core: 'diagnosticar y rediseñar antes de construir evita que la tecnología solo acelere un proceso ineficiente.',
				items: {
					processStudy: {
						title: 'Estudio de procesos (evaluación + estudio)',
						description:
							'Incluye la evaluación de requisitos y el estudio de procesos y sistemas. Precio cerrado.',
						short: 'Estudio de procesos (evaluación + estudio)',
					},
					assessment: {
						title: 'Evaluación y requisitos',
						description: 'Objetivos, restricciones y el problema de fondo que hay que resolver.',
						short: 'Evaluación',
					},
					study: {
						title: 'Estudio de procesos y sistemas',
						description: 'Entrevistas, flujos reales, excepciones e integraciones existentes.',
						short: 'Estudio del proceso',
					},
					redesign: {
						title: 'Rediseño de la solución',
						description: 'Definimos cómo debe funcionar el proceso antes de automatizarlo.',
						short: 'Rediseño',
					},
					technology: {
						title: 'Selección tecnológica',
						description: 'Arquitectura, herramientas, integraciones y criterios de seguridad.',
						short: 'Tecnología',
					},
					plan: {
						title: 'Plan de implementación por fases',
						description: 'Una hoja de ruta priorizada que empieza por el trabajo de más valor.',
						short: 'Plan por fases',
					},
					delivery: {
						title: 'Implementación, formación y entrega',
						description: 'Desarrollo, pruebas, lanzamiento y formación práctica del equipo.',
						short: 'Implementación',
					},
				},
			},
			investment: {
				eyebrow: 'Inversión',
				title: 'Tarifas claras, sin sorpresas',
				subtitle:
					'Todo se calcula a 35 €/hora + IVA. Esta tabla muestra un proyecto orientativo para una empresa pequeña o mediana.',
				phase: 'Fase',
				hours: 'Horas (aproximado)',
				amount: 'Importe',
				total: 'Proyecto completo',
				footnote:
					'Proyecto orientativo para una empresa pequeña o mediana. El estudio de procesos se descuenta al 100 % si contratas la implementación en los 30 días siguientes.',
			},
			bundles: {
				title: 'Bolsas de horas de soporte',
				subtitle:
					'Para incidencias, ajustes y mejoras después del lanzamiento. Solo se factura el tiempo consumido.',
				h5: '5 h / mes',
				h10: '10 h / mes',
				h20: '20 h / mes',
				note: 'Sin permanencia. Ajusta la bolsa a lo que realmente necesitas.',
			},
		},
		home: {
			...makeTranslations.es.home,
			hero: {
				title: 'Tú céntrate en tu negocio. La tecnología la ponemos nosotros.',
				subtitle:
					'Consultoría de IA y desarrollo de software desde Elche (Alicante). Con precio cerrado y sin sorpresas.',
				imageAlt:
					'Imagen que refleja la serenidad que queremos transmitir en Bitdesal a nuestros clientes',
				viewProjects: 'Ver proyectos',
				contact: 'Agenda 30 min gratis',
			},
			serviceCards: {
				ia: {
					title: 'Consultoría de IA para empresas',
					description:
						'¿Presupuestos a mano, notas en papel o en WhatsApp, citas que se pierden? Estudiamos cómo trabajáis y automatizamos lo que os quita horas.',
					priceHint: 'Desde 1.400 € + IVA',
					cta: 'Ver consultoría de IA',
				},
				software: {
					title: 'Desarrollo y consultoría de software',
					description:
						'Desarrollo Android, arquitectura y calidad para equipos técnicos. Apps en producción con cientos de miles de usuarios.',
					priceHint: '35 €/h + IVA',
					cta: 'Ver desarrollo de software',
				},
			},
			stats: {
				years: { value: '20 años', label: 'de experiencia en software' },
				downloads: { value: '100K+', label: 'descargas en apps que hemos liderado' },
				uptime: { value: '99,9 %', label: 'sesiones sin fallos en producción' },
				countries: {
					value: '5 países',
					label: 'en los que hemos vivido y trabajado: España, Suiza, Finlandia, Estados Unidos y Australia',
				},
			},
			entryOffer: {
				badge: 'Precio cerrado, sin sorpresas',
				text: 'Empezamos con un Estudio de procesos de 350 € + IVA que te descontamos íntegramente si hacemos el proyecto juntos. Te llevas un diagnóstico, la solución propuesta y un presupuesto cerrado.',
				line: 'Proyectos desde 1.400 € + IVA · Tarifa de referencia: 35 €/h + IVA',
			},
			whyBitdesal: {
				title: '¿Por qué Bitdesal?',
				subtitle: 'Te hablamos claro y cumplimos lo que acordamos.',
				fixedPrice: {
					title: 'Precio cerrado',
					description: 'Sabes lo que vas a pagar antes de empezar.',
				},
				direct: {
					title: 'Trato directo con quien lo construye',
					description: 'Sin intermediarios ni capas comerciales.',
				},
				independence: {
					title: 'Sin dependencia',
					description: 'Te dejamos el código, la documentación y a tu equipo formado.',
				},
				ai: {
					title: 'IA donde ahorra, no donde luce',
					description: 'Solo la usamos donde quita trabajo repetitivo.',
				},
			},
			android: {
				title: 'Android que puedes publicar cada mes',
				description:
					'De la arquitectura al ritmo de Play Store: Kotlin, Compose, tests y CI que mantienen alto el crash-free rate.',
				item1: 'Arquitectura MVVM/MVI con Clean Architecture',
				item2: 'Testing exhaustivo con JUnit, Espresso y Compose Testing',
				item3: 'CI/CD automático con GitHub Actions',
			},
			ai: {
				title: 'IA que acorta el camino hasta la spec',
				description:
					'Agentes de review, scaffolding y documentación dentro de un flujo spec-driven — no vibe coding.',
				item1: 'Agentes con Claude y Gemini',
				item2: 'Diseño asistido por IA',
				item3: 'Automatización de procesos con IA',
			},
			howIWork: {
				title: 'Cómo trabajamos',
				subtitle: 'Primero lo entendemos. Después lo construimos bien.',
				core: 'Diagnosticar antes de construir evita que la tecnología solo acelere un proceso ineficiente.',
				steps: {
					call: {
						title: 'Conversación gratuita',
						description: '30 minutos para entender tu problema y ver si podemos ayudarte.',
					},
					study: {
						title: 'Estudio',
						description:
							'Analizamos cómo trabajáis hoy y te entregamos la solución, el plan y un presupuesto cerrado.',
					},
					build: {
						title: 'Construcción',
						description: 'Desarrollamos por fases con una demo cada semana para que veas el avance.',
					},
					handoff: {
						title: 'Formación y soporte',
						description: 'Formamos a tu equipo y, si quieres, seguimos con bolsas de horas mensuales.',
					},
				},
			},
			behind: {
				title: 'Quién está detrás',
				text: 'Somos un equipo de ingenieros con experiencia en cinco países: España, Suiza, Finlandia, Estados Unidos y Australia. Caye Ruiz, fundador, es ingeniero superior en Informática y lleva veinte años haciendo software de todo tipo: backend, front-end y apps móviles. Ramiro Santamaría combina desarrollo de apps, operaciones de IT y orquestación de agentes de IA. Hoy trabajamos con empresas que quieren tecnología que funcione, sin complicaciones.',
			},
			logos: {
				title: 'Experiencia en empresas como',
			},
			faq: {
				title: 'Preguntas frecuentes',
				items: {
					duration: {
						q: '¿Cuánto tarda un proyecto?',
						a: 'Una automatización concreta, 2–3 semanas. Una herramienta a medida, de 1 a 3 meses.',
					},
					tools: {
						q: '¿Tengo que cambiar los programas que ya uso?',
						a: 'No necesariamente. Siempre que se puede, conectamos lo nuevo con lo que ya tienes.',
					},
					worth: {
						q: '¿Y si al final no me compensa?',
						a: 'Te lo decimos en el estudio. Si no tiene sentido invertir, no te lo vamos a vender.',
					},
					after: {
						q: '¿Qué pasa después de la entrega?',
						a: 'Te quedas con el código y la formación. Si necesitas soporte, hay bolsas de horas sin permanencia.',
					},
					remote: {
						q: '¿Trabajáis solo en remoto?',
						a: 'Trabajamos principalmente en remoto con clientes en toda España e internacionalmente. Si estás en el entorno de Alicante, podemos acercarnos para la reunión de planificación. Para momentos importantes del proyecto, también nos desplazamos puntualmente al resto de España o a la UE.',
					},
				},
			},
			projects: {
				title: 'Proyectos destacados',
				subtitle: 'Algunos proyectos en los que hemos participado',
				viewAll: 'Ver todos los proyectos',
			},
			blog: {
				title: 'Blog',
				subtitle: 'Últimos artículos de Bitdesal en LinkedIn',
				viewAll: 'Ver todos los artículos',
				readOnLinkedIn: 'Leer en LinkedIn',
				readOnMedium: 'Leer el artículo completo en Medium',
				posts: {
					europeanLabour: {
						title: 'El mercado que aún no hemos construido: hacia un verdadero mercado laboral europeo',
						imageAlt: 'Ilustración del artículo sobre mercado laboral europeo en LinkedIn',
						date: '7 sep 2026',
						excerpt:
							'Podemos vivir en cualquier país de la UE, pero contratar a alguien en otro Estado sigue siendo un laberinto. Por qué el mercado laboral europeo se quedó a medias y qué habría que cambiar.',
					},
					cicd: {
						title: 'Guía para implementar CI/CD en Android con GitHub Actions',
						imageAlt: 'Infografía de un pipeline CI/CD razonable para Android con GitHub, Gradle y Google Play',
						date: '10 jul 2026',
						excerpt:
							'Separar merge y release en GitHub Actions: CI en el PR, firma segura, tags rc-* y revisión con IA. Guía con diagramas en bitdesal.com.',
					},
					insomnia: {
						title: 'Insomnio, agentes de IA y la función de 8 horas',
						imageAlt: 'Desarrollador dormido sobre el teclado tras una larga sesión de código',
						date: '11 jun 2026',
						excerpt:
							'Un selector de idioma con IA que debía llevar dos horas acabó en una maratón nocturna. Tres lecciones sobre criterios de aceptación y revisión automática.',
					},
					afford: {
						title: '¿Puedes permitirte el desarrollo asistido por IA? Sí, si lo haces con cabeza',
						imageAlt: 'Manos abriendo una cartera vacía',
						date: '1 jun 2026',
						excerpt:
							'Suscripciones, tokens y agentes: qué cuesta de verdad el desarrollo con IA y cuándo compensa. Flujo real y tres niveles de ayuda.',
					},
					manifesto: {
						title: 'Más allá del "Vibe Coding": manifiesto para una ingeniería de IA sostenible',
						imageAlt: 'Meme de Darth Vader: «encuentro perturbadora tu falta de fe»',
						date: '21 may 2026',
						excerpt:
							'La IA acelera el código; sin método, amplifica el caos. Seis principios: confianza, especificación, rigor, ingeniero al mando, tokens y ROAI.',
					},
				},
			},
		},
		iaPage: {
			hero: {
				badge: 'Consultoría de IA para empresas',
				title: 'Deja de perder horas en papeleo',
				subtitle:
					'Automatizamos los procesos de tu empresa con IA: presupuestos, citas, partes de trabajo, pedidos o facturas. Sabrás el precio exacto antes de empezar.',
			},
			painPoints: {
				title: '¿Te suena?',
				closing: 'Si te has reconocido en alguna, tu empresa puede ganar horas cada semana.',
				items: {
					budgets: {
						problem: 'Hago los presupuestos a mano o en Excel, por la noche',
						solution: 'Los generamos en minutos desde el móvil, con tus precios y tu formato.',
					},
					orders: {
						problem: 'Apunto los encargos en una libreta o en WhatsApp',
						solution: 'Todo queda registrado en un solo sitio, y lo encuentras cuando lo necesitas.',
					},
					appointments: {
						problem: 'Se me olvidan citas o no devuelvo llamadas',
						solution: 'Agenda con recordatorios automáticos y aviso de cada llamada perdida.',
					},
					quotes: {
						problem: 'Mando presupuestos y no sé quién ha contestado',
						solution: 'Seguimiento automático: el sistema les recuerda y te avisa.',
					},
					forms: {
						problem: 'Los partes de trabajo llegan en papel, o no llegan',
						solution: 'El parte se rellena en el móvil, con fotos y firma, y llega directo a la oficina.',
					},
					copy: {
						problem: 'Copio los mismos datos de un programa a otro',
						solution: 'Conectamos tus herramientas para que se pasen los datos solas.',
					},
					docs: {
						problem: 'Reviso albaranes, facturas y documentos uno a uno',
						solution: 'La IA los lee, extrae los datos y te avisa de lo importante.',
					},
				},
			},
			pricingSummary: {
				title: 'Precios orientativos',
				study: 'Estudio de procesos — 350 € + IVA (525 € + IVA si hay varios departamentos o sistemas). 100 % descontable si contratas la implementación en los 30 días siguientes.',
				express: 'Automatización exprés — 1.400–2.250 € + IVA · 2–3 semanas.',
				custom: 'Herramienta a medida — desde 3.500 € + IVA.',
				support: 'Soporte — desde 175 €/mes + IVA, sin permanencia.',
				details: 'Ver precios en detalle',
			},
			faq: {
				security: {
					q: '¿Es seguro meter IA con los datos de mi empresa?',
					a: 'Elegimos herramientas que cumplen el RGPD y te explicamos dónde van tus datos antes de empezar.',
				},
				tech: {
					q: '¿Necesito saber de informática?',
					a: 'No hace falta. Nos amoldamos a lo que ya usáis para que el cambio sea lo mínimo posible, y os enseñamos lo nuevo paso a paso.',
				},
			},
			...iaPageExtraEs,
		},
		androidConsultingPage,
		androidAuditPage,
		consultoriaPageExpanded,
		consultoriaPage: {
			hero: {
				title: consultoriaPageExpanded.hero.title,
				subtitle:
					'Desarrollo Android, arquitectura y calidad de código. Especificación clara, pruebas automáticas y entregas semanales.',
				kivraCase: 'Ver el caso Kivra',
			},
			services: {
				title: 'Servicios',
				android: {
					title: 'Desarrollo Android',
					description:
						'Kotlin, Jetpack Compose, KMP. Apps de producción, de la primera versión al mantenimiento.',
				},
				architecture: {
					title: 'Arquitectura y calidad',
					description: 'Clean Architecture, revisión de código, pruebas automáticas, CI/CD.',
				},
				ai: {
					title: 'Ingeniería asistida por IA',
					description:
						'Flujos de especificación, scaffolding, revisión y documentación con IA, sin perder calidad.',
				},
				mentoring: {
					title: 'Mentoría y equipos',
					description: 'Acompañamiento técnico que deja al equipo más fuerte, no dependiente.',
				},
			},
			kivraHighlight: {
				title: 'Caso Kivra Finlandia',
				text: 'Caye lideró el desarrollo Android de Kivra Finlandia de 2019 a 2025. Hoy Bitdesal da continuidad al producto.',
				stats: '100K+ descargas · 4,3★ · 5,1K reseñas · 7 años en producción · 99,9 % sin fallos',
				cta: 'Ver la ficha del caso',
			},
			pricing: {
				title: 'Modalidades y precio',
				hourly: 'Por horas: 35 €/h + IVA',
				bundles: 'Bolsas mensuales: 175 € / 350 € / 700 € + IVA (5/10/20 h).',
				fixed: 'Proyecto cerrado tras especificación.',
				international:
					'Empresas internacionales: 50 €/h (UE; el IVA lo gestiona el cliente) · 75 €/h (fuera de la UE).',
				details: 'Ver precios',
			},
		},
		methodology: {
			...makeTranslations.es.methodology,
			remoteFirst: {
				...makeTranslations.es.methodology.remoteFirst,
				title: 'Principalmente en remoto',
				description:
					'Trabajamos principalmente en remoto, con documentación clara, revisiones contigo cada semana y las herramientas que ya usa tu equipo. Atendemos a clientes en toda España e internacionalmente. Si estás en el entorno de Alicante, podemos acercarnos para la reunión de planificación. Para momentos importantes del proyecto, también nos desplazamos puntualmente al resto de España o a la UE.',
			},
			specDriven: {
				...makeTranslations.es.methodology.specDriven,
				title: 'Primero definimos, después construimos',
				description:
					'Empezamos con especificaciones claras que guían el desarrollo, las pruebas automáticas y la entrega.',
				requirements: {
					title: 'Requisitos claros',
					description: 'Documentamos funcionalidad, casos de uso y criterios de aceptación antes de programar.',
				},
				noSurprises: {
					title: 'Sin sorpresas',
					description: 'Sabes qué recibirás, cuándo y cómo funcionará.',
				},
				testing: {
					title: 'Base para pruebas',
					description: 'La especificación se convierte en pruebas automáticas que validan el comportamiento.',
				},
			},
			quality: {
				...makeTranslations.es.methodology.quality,
				title: 'Calidad técnica',
				description:
					'Primero definimos con especificaciones claras; después construimos con revisiones de código, pruebas automáticas y buenas prácticas en cada entrega.',
				codeReview: {
					title: 'Revisión de código obligatoria',
					description: 'Todo el código pasa por revisión antes de integrarse.',
				},
				comprehensiveTesting: {
					title: 'Pruebas automáticas',
					description: 'Unitarias, de integración y de interfaz con cobertura útil.',
				},
				cicd: {
					title: 'CI/CD automatizado',
					description: 'Pipeline que ejecuta pruebas y análisis en cada cambio.',
				},
				cleanCode: {
					title: 'Código mantenible',
					description: 'Arquitectura clara y convenciones alineadas con el ecosistema Android.',
				},
			},
		},
		projects: {
			hero: {
				title: 'Proyectos',
				subtitle: 'Algunos proyectos en los que hemos participado',
			},
			filter: {
				all: 'Todos',
				automation: 'IA y automatización',
				software: 'Software',
				web: 'Web',
				android: 'Android',
			},
			lineLabel: {
				automation: 'IA y automatización',
				software: 'Software',
			},
			kivra: {
				name: 'Kivra Finland',
				tag: 'Android · Productividad',
				updated: '2026',
				description:
					'App de correo digital usada por cientos de miles de personas en Finlandia para recibir facturas, cartas, entradas y documentos oficiales de forma segura.',
			},
			weelPlanner: {
				name: 'Weel Planner',
				tag: 'Android · Calendario',
				updated: '2026',
				description:
					'App de calendario que transforma la agenda diaria en una imagen clara y unificada, con una intuitiva esfera analógica de 24 horas que ofrece una visión completa del tiempo. Es especialmente útil para personas con TDAH, discalculia o dificultad para percibir el tiempo; incluso si eres neurotípico, Weel Planner ofrece una forma visual y novedosa de gestionar el tiempo de forma efectiva.',
			},
			amarteVitalFlow: {
				name: "Am'Arte Vital Flow",
				tag: 'Web · Bienestar',
				updated: '2026',
				description:
					'Web en amartevitalflow.com para acompañamiento integrativo en Elche: naturopatía, Movimiento Flow y talleres — Bitdesal la diseñó y desarrolló en Astro.',
			},
			muixeranga: {
				name: "Muixeranga d'Elx",
				tag: 'Web · Cultura',
				updated: '2026',
				description:
					'Web oficial de la colla más meridional del País Valencià: trilingüe (única con inglés), agenda en Firebase y mejora continua con Bitdesal.',
			},
			regalosKawaii: {
				name: 'Regalos Kawaii',
				tag: 'Web · Tiendas',
				updated: '2026',
				description:
					'Catálogo web en regaloskawaii.es con enlaces de afiliado a Amazon y AliExpress: Bitdesal desarrolló Astro, la sincronización de productos y el panel editorial EmDash.',
			},
			yossa: {
				name: 'Yössä',
				tag: 'Android · Ocio nocturno',
				updated: '2015',
				description:
					'App para salir de noche: bares, conciertos y eventos a tu alrededor, con ofertas de bebidas que se activan cuando estás lo bastante cerca para usarlas.',
			},
			viewProject: 'Ver proyecto',
			playStore: 'Ver en Google Play',
			kivraDetail: {
				back: 'Volver a casos y precios',
				tag: 'APLICACIÓN MÓVIL',
				title: 'Kivra',
				titleAccent: 'Correo digital',
				heroDescription:
					'Kivra es una app móvil gratuita que reúne facturas, cartas y documentos de cientos de empresas y organismos públicos en un solo lugar seguro y cómodo.',
				androidConsultingBefore: 'Ese mismo enfoque de calidad en producción es lo que ofrecemos en ',
				androidConsultingAfter: ' para tu equipo.',
				website: 'Visitar web',
				playStore: 'Ver en Google Play',
				case: {
					challenge: 'El reto',
					role: 'El papel de Bitdesal',
					result: 'El resultado',
					testimonial: 'Testimonio',
					challengeText:
						'Digitalizar el correo oficial y las facturas para cientos de miles de personas en Finlandia, con seguridad bancaria y versiones mensuales estables.',
					roleText:
						'Caye lideró el desarrollo Android de Kivra Finlandia durante 7 años, de 2019 a 2025, como Lead Android Developer. Hoy Bitdesal sigue dando continuidad al producto.',
					resultText:
						'Más de 100.000 descargas, 4,3★ en Play Store, más del 99,9 % de sesiones sin fallos y versiones mensuales durante 7 años.',
					nextCase: 'Siguiente caso →',
				},
				metrics: {
					users: '100K+',
					usersLabel: 'Descargas',
					rating: '4,3★',
					ratingLabel: 'Valoración en Play Store',
					reviews: '5,1K+',
					reviewsLabel: 'Reseñas en Play Store',
					years: '7+',
					yearsLabel: 'Años en producción',
				},
				screensTitle: 'Pantallas de la app',
				screens: {
					login: 'Inicio de sesión',
					home: 'Pantalla principal',
					invoices: 'Facturas',
					documents: 'Mis documentos',
					shared: 'Buzón compartido',
				},
				featuresTitle: 'Qué incluye',
				features: {
					mailbox: {
						title: 'Buzón digital',
						description: 'Recibe cartas, facturas y entradas como correo digital de emisores verificados.',
					},
					invoices: {
						title: 'Facturas y pagos',
						description: 'Consulta y paga facturas con credenciales bancarias, al momento o programadas.',
					},
					documents: {
						title: 'Mis documentos',
						description: 'Sube, organiza y archiva documentos importantes en un solo lugar.',
					},
					categories: {
						title: 'Categorías',
						description: 'Clasifica y encuentra documentos por temas: viajes, conciertos, mudanzas y más.',
					},
					shared: {
						title: 'Uso compartido',
						description: 'Comparte el acceso al buzón con otra persona de confianza.',
					},
					notifications: {
						title: 'Notificaciones',
						description: 'Avisos cuando llega correo nuevo o se acercan fechas de vencimiento.',
					},
				},
				playSection: {
					title: 'Publicada en Google Play Store',
					description:
						'Disponible en Android con identificación fuerte, emisores verificados y enfoque en privacidad: sin spam, solo correo para ti.',
					categoryLabel: 'Categoría',
					category: 'Productividad',
					updatedLabel: 'Actualizada',
					updated: '2026',
					companyLabel: 'Empresa',
					company: 'Kivra Oy',
					countryLabel: 'País',
					country: 'Finlandia / Suecia',
				},
				cta: {
					title: '¿Hablamos de tu proyecto?',
					subtitle:
						'Si tienes un proceso repetitivo o una idea de producto, cuéntanoslo en 30 minutos y vemos si encaja.',
					button: 'Agenda 30 min gratis',
				},
				copyright: '© 2026 Bitdesal. Todos los derechos reservados.',
			},
			weelPlannerDetail: {
				back: 'Volver a casos y precios',
				tag: 'APLICACIÓN MÓVIL',
				title: 'Weel Planner',
				titleAccent: 'Calendario para personas con TDAH',
				heroDescription:
					'Weel Planner dibuja tu día entero en una esfera de 24 horas, como un reloj. Cada evento ocupa el trozo que le toca según lo que dura, una aguja marca la hora y en el centro ves cuánto falta para lo siguiente. Está pensada para personas con TDAH, discalculia o dificultad para percibir el tiempo, pero le sirve a cualquiera que prefiera ver las horas a calcularlas.',
				androidConsultingBefore: 'La versión de Android la hicimos nosotros. Si necesitas algo parecido, mira nuestro servicio de ',
				androidConsultingAfter: ' y cuéntanos tu caso.',
				website: 'Visitar weelplanner.app',
				playStore: 'Ver en Google Play',
				case: {
					challenge: 'El reto',
					role: 'El papel de Bitdesal',
					result: 'El resultado',
					challengeText:
						'Weel ya existía en iPhone y faltaba la app de Android. La primera versión tenía que incluir la esfera de 24 horas, las vistas de semana y mes, los dos anillos y los calendarios de Google del teléfono, y entenderse tan bien como la original.',
					roleText:
						'Desarrollamos la app para Executive Functioning Oy, la empresa finlandesa que está detrás de Weel. Nos encargamos de la arquitectura, de conectarla con los calendarios del teléfono y de publicarla en Google Play.',
					resultText:
						'La app está en Google Play desde noviembre de 2026, en inglés, alemán y español. Tiene vistas de día, semana y mes, los dos anillos de calendario y ajustes de tema y formato de hora.',
				},
				metrics: {
					hours: '24 h',
					hoursLabel: 'El día completo en una esfera',
					rating: '4,4★',
					ratingLabel: 'Nota de la app de iPhone (App Store, EE. UU.)',
					languages: '3',
					languagesLabel: 'Idiomas: inglés, alemán y español',
					launch: '2026',
					launchLabel: 'Lanzamiento en Google Play',
				},
				screensTitle: 'Pantallas de la app',
				screens: {
					day: 'Vista del día',
					week: 'Vista de la semana',
					month: 'Vista del mes',
					timezone: 'Zonas horarias',
					event: 'Nuevo evento',
				},
				featuresTitle: 'Qué incluye',
				features: {
					dial: {
						title: 'Esfera de 24 horas',
						description:
							'Todo el día en un círculo, con cada evento de su color. La app te dice cuánto queda para el siguiente, sin que tengas que hacer cuentas.',
					},
					rings: {
						title: 'Dos anillos de calendario',
						description:
							'Tus calendarios van en el anillo de fuera y los de otras personas, en el de dentro. Puedes ocultar los que no necesites.',
					},
					views: {
						title: 'Semana y mes',
						description:
							'Cada día es una esfera pequeña, con la lista de eventos debajo. Aunque veas el mes entero, cada evento sigue ocupando lo que dura.',
					},
					calendars: {
						title: 'Tus calendarios de Google',
						description:
							'Usa los calendarios que ya tienes en el teléfono. No hay que pasar eventos de un sitio a otro.',
					},
					customize: {
						title: 'A tu manera',
						description:
							'Eliges el formato de hora, el modo claro u oscuro y qué hora va arriba en la esfera. También puedes añadir a cada evento lo que tardas en llegar.',
					},
					privacy: {
						title: 'Sin crear cuenta',
						description:
							'Tus eventos se quedan en el teléfono y en tu servicio de calendario. Weel no guarda tu agenda.',
					},
				},
				playSection: {
					title: 'Publicada en Google Play',
					description:
						'Es la primera versión para Android y, de momento, tiene menos funciones que la de iPhone. Van llegando más con cada actualización. La descarga es gratuita. Weel Pro añade más calendarios y eventos recurrentes, con 7 días de prueba.',
					categoryLabel: 'Categoría',
					category: 'Productividad',
					updatedLabel: 'Publicada',
					updated: 'Noviembre de 2026',
					companyLabel: 'Empresa',
					company: 'Executive Functioning Oy',
					countryLabel: 'País',
					country: 'Finlandia',
				},
				cta: {
					title: '¿Hablamos de tu proyecto?',
					subtitle:
						'Si quieres llevar tu app a Android o mejorar la que ya tienes, cuéntanoslo en una llamada de 30 minutos y te decimos si podemos ayudarte.',
					button: 'Reserva 30 minutos gratis',
				},
				copyright: 'Weel Planner es una marca de Executive Functioning Oy. © 2026 Bitdesal.',
			},
			regalosKawaiiDetail: {
				back: 'Volver a casos y precios',
				tag: 'WEB · TIENDAS',
				title: 'Regalos Kawaii',
				titleAccent: 'Ideas bonitas para regalar',
				heroDescription:
					'Regalos Kawaii (regaloskawaii.es) es un catálogo editorial en español que agrupa ideas de regalo kawaii de AliExpress y Amazon en un solo sitio. Ofrece squishies, peluches, papelería, moda, hogar, gaming y más, con navegación por categorías, tramos de precio (menos de 10 €, 10–20 €, 20–40 €), personajes y colecciones destacadas.',
				website: 'Visitar regaloskawaii.es',
				case: {
					challenge: 'El reto',
					role: 'El papel de Bitdesal',
					result: 'El resultado',
					challengeText:
						'Construir un catálogo agradable y mantenible sin ser tienda: importar y refrescar datos de producto (precios, imágenes), soportar curación editorial y enlaces de afiliado transparentes.',
					roleText:
						'Diseño del sitio, front en Astro, integración EmDash en el build, automatización de importación y actualización, y publicación en Cloudflare Pages. EmDash permite gestionar qué productos salen a producción y cómo se organizan las taxonomías.',
					resultText:
						'Más de 200 productos en vivo, fichas con etiqueta oficial / genérico / no oficial, y compra siempre en la tienda externa. Parte de los enlaces son de afiliado (incluido el programa de Afiliados de Amazon), sin coste extra para el visitante.',
					contactPrompt: 'Contacto del sitio para sugerencias:',
					contactEmail: 'hola@regaloskawaii.es',
				},
				metrics: {
					products: '217+',
					productsLabel: 'Productos indexados',
					collections: '5',
					collectionsLabel: 'Colecciones editoriales',
					taxonomies: '4',
					taxonomiesLabel: 'Ejes de exploración',
					year: '2026',
					yearLabel: 'En producción',
				},
				screensTitle: 'Recorrido por el sitio',
				screens: {
					home: 'Página de inicio',
					collections: 'Colecciones',
					categories: 'Categorías',
					characters: 'Personajes',
					stores: 'Tiendas',
					brands: 'Marcas',
					emdashProducts: 'EmDash · Productos',
					emdashCollections: 'EmDash · Colecciones',
				},
				featuresTitle: 'Qué incluye el sitio',
				features: {
					catalog: {
						title: 'Fichas de producto',
						description:
							'Fichas con precios e imágenes sincronizados, distinción oficial / genérico / no oficial y enlace saliente a la tienda.',
					},
					collections: {
						title: 'Colecciones curadas',
						description:
							'Listas por precio, tendencias y temática; el flujo editorial apoya la revisión periódica del catálogo.',
					},
					taxonomy: {
						title: 'Taxonomías',
						description:
							'Ejes de categoría, marca, personaje y tienda para acotar el catálogo sin depender solo de la búsqueda global.',
					},
					search: {
						title: 'Búsqueda y filtros',
						description: 'Búsqueda en cabecera y filtros por facetas en las vistas de catálogo.',
					},
					emdash: {
						title: 'Panel EmDash',
						description:
							'CMS con el que el equipo del proyecto gestiona productos, colecciones y taxonomías antes de cada build.',
					},
					static: {
						title: 'Sitio estático',
						description: 'Generación estática con Astro en Cloudflare Pages; el contenido se versiona en CI.',
					},
				},
				playSection: {
					title: 'En producción con EmDash',
					description:
						'En cada despliegue, un snapshot de EmDash alimenta el build de Astro; las credenciales de API no llegan al navegador.',
					categoryLabel: 'Tipo',
					category: 'Web · tiendas afiliadas',
					updatedLabel: 'Actualizado',
					updated: '2026',
					companyLabel: 'Desarrollo',
					company: 'Bitdesal',
					countryLabel: 'Mercado',
					country: 'España',
				},
				cta: {
					title: '¿Montamos tu catálogo o web editorial?',
					titleAccent: '',
					subtitle:
						'Si necesitas un sitio estático con CMS y taxonomías a medida, cuéntanoslo en 30 minutos y vemos si encaja.',
					button: 'Agenda 30 min gratis',
				},
				copyright: '© 2026 Bitdesal. Todos los derechos reservados.',
			},
			muixerangaDetail: {
				back: 'Volver a casos y precios',
				tag: 'WEB · CULTURA',
				title: "Muixeranga d'Elx",
				titleAccent: 'Hacer piña también en internet',
				heroDescription:
					'La Muixeranga d\'Elx es la colla de muixeranga más al sur del territorio valenciano: unas cincuenta personas, de bebés a jubilados, que ensayan en el CEIP Clara Campoamor y llevan las torres humanas por las calles de Elche. La web no era solo presencia en internet: una herramienta para explicar la tradición, atraer gente a los ensayos y proyectar imagen seria ante ayuntamientos, organizadores y patrocinadores.',
				website: 'Visitar muixerangadelx.com',
				case: {
					challenge: 'El reto',
					role: 'Qué es la web',
					result: 'El resultado',
					build: 'Cómo se ha hecho',
					roadmap: 'Lo que viene',
					challengeText:
						'Cuando la colla encargó la web a Bitdesal, el objetivo iba más allá de tener una URL. Hacía falta explicar qué es una muixeranga a quien nunca ha visto una, facilitar que la gente viniera a probar a los ensayos y dar una imagen cuidada ante instituciones y medios en una ciudad castellanohablante y turística como Elche.',
					roleText:
						'muixerangadelx.com es la web oficial en valenciano, castellano e inglés. Entre las colles con web propia es una rareza: de las trece del listado, solo otra ofrece castellano y ninguna tiene inglés. Incluye portada con el lema «Hacemos piña como una tabala», próximos eventos y vídeo; historia de la colla; agenda con calendario filtrable y ficha por evento; blog de crónicas en primera persona; página Únete con FAQ; contacto con formulario clasificado; y documentación (autorizaciones, prensa). La identidad visual sale del escudo de Elx — rojo, amarillo y azul marino — con fotos en filtro amarillo y maquetación usable en móvil y escritorio.',
					resultText:
						'En octubre de 2026, una auditoría comparó la web con las veinticinco colles de la Federació en escritorio y móvil. Conclusión: ya estaba entre las tres o cuatro mejores del mundo muixeranguer, pero orientada sobre todo a quien conocía la tradición. A partir de ahí el trabajo priorizó convertir visitas en personas: Únete enlazada desde «Conócenos» y «Ven a probar», formulario más simple, portada sin eventos pasados, jerarquía de títulos para buscadores y mejoras de historia — con decisiones compartidas con la colla (el lema se mantiene; las crónicas siguen siendo personales porque es lo que más se comparte).',
					buildText:
						'La web está hecha con Astro: páginas ligeras y rápidas, importantes cuando el tráfico llega desde el móvil tras una actuación o un enlace de WhatsApp. Los eventos de la agenda se cargan desde Firebase, así la colla añade ensayos y actuaciones sin tocar código. Bitdesal trata el proyecto como vivo: la auditoría generó un plan de treinta y dos mejoras ordenadas por impacto y esfuerzo, con tabla de seguimiento.',
					roadmapText:
						'Firebase cubre bien los eventos, pero la colla gestiona mucho más. Está planificada la migración a Tabala, backend propio en Kotlin con Ktor y SQLite, parte de un proyecto Kotlin Multiplatform donde web y herramientas comparten modelos, alojado en servidor propio por menos de 5 € al mes. El acceso seguirá en Firebase, solo por invitación. Tabala reunirá miembros, eventos, figuras, contrataciones, inventario y documentos; una app de gestión para editar y la web Astro solo lo público. Privacidad por diseño: nadie aparece sin consentimiento, los menores nunca, y no se publican importes ni notas internas. En marcha: páginas sobre la muixeranga y las figuras (Campana, Retaule, Senyeta…), contratación de actuaciones, patrocinio y traducción completa de eventos.',
					contactPrompt: 'Contacto de la colla:',
					contactEmail: 'contacte@muixerangadelx.com',
				},
				metrics: {
					languages: '3',
					languagesLabel: 'VA · ES · EN (única colla con inglés)',
					members: '~50',
					membersLabel: 'Personas en la pinya',
					improvements: '32',
					improvementsLabel: 'Mejoras tras auditoría 2026',
					year: 'Top 4',
					yearLabel: 'Entre las mejores webs muixerangeres',
				},
				screensTitle: 'Recorrido por el sitio',
				screens: {
					home: 'Portada',
					history: 'Nuestra historia',
					agenda: 'Agenda',
					blog: 'Blog',
					join: 'Únete',
					contact: 'Contacto',
					docs: 'Documentación',
				},
				featuresTitle: 'Qué incluye la web',
				features: {
					home: {
						title: 'Portada',
						description: 'Lema de la colla, próximos eventos y vídeo de actuaciones; punto de entrada tras WhatsApp o una diada.',
					},
					history: {
						title: 'Nuestra historia',
						description: 'Quiénes son, de dónde vienen y qué es la muixeranga para el visitante que llega sin contexto.',
					},
					agenda: {
						title: 'Agenda',
						description: 'Calendario filtrable por ensayos, actuaciones y otras actividades; cada evento con fecha, hora y ubicación (Firebase).',
					},
					blog: {
						title: 'Blog',
						description: 'Crónicas en primera persona, con humor y detalle real — el contenido que más se comparte.',
					},
					join: {
						title: 'Únete',
						description: 'Captación con FAQ y enlace desde los botones «Conócenos» y «Ven a probar».',
					},
					i18n: {
						title: 'Tres idiomas',
						description: 'Valenciano, castellano e inglés: imprescindible en Elche y excepcional frente al resto de colles.',
					},
				},
				playSection: {
					title: 'Stack y contacto',
					description:
						'Sitio estático con Astro; agenda viva en Firebase. Formularios de contacto y documentación con descargas para familias y prensa archivada sobre la colla.',
					categoryLabel: 'Stack',
					category: 'Astro · Firebase',
					updatedLabel: 'Evolución',
					updated: '2026 (auditoría + Tabala)',
					companyLabel: 'Desarrollo',
					company: 'Bitdesal',
					countryLabel: 'Cliente',
					country: "Muixeranga d'Elx · Elche",
				},
				cta: {
					title: '¿Montamos la web de tu entidad o proyecto?',
					titleAccent: '',
					subtitle:
						'Para Bitdesal, esta web es una muixeranga más: cada pieza sostiene a la siguiente. Si te encaja ese enfoque, cuéntanoslo en 30 minutos.',
					button: 'Agenda 30 min gratis',
				},
				copyright: '© 2026 Bitdesal. Todos los derechos reservados.',
			},
			amarteVitalFlowDetail: {
				back: 'Volver a casos y precios',
				tag: 'WEB · BIENESTAR',
				title: "Am'Arte Vital Flow",
				titleAccent: 'Volver a habitarte',
				heroDescription:
					"Am'Arte Vital Flow es la consulta de Alize en Elche: naturopatía, movimiento consciente y talleres de bienestar. La web explica los tres caminos — comprender, experimentar y expresar — y facilita el primer contacto sin perder un tono cercano y calmado.",
				website: 'Visitar amartevitalflow.com',
				case: {
					challenge: 'El reto',
					role: 'El papel de Bitdesal',
					result: 'El resultado',
					challengeText:
						'Hacía falta una presencia digital que transmitiera acompañamiento integrativo de verdad: no un listado clínico ni una plantilla genérica de «salud», sino un sitio que invite a pedir cita, entender naturopatía, Movimiento Flow y talleres, y generar confianza antes del primer encuentro.',
					roleText:
						'Bitdesal diseñó y desarrolló amartevitalflow.com en Astro: arquitectura multi-página (inicio, naturopatía, movimiento, talleres, tienda y contacto), paleta terracota–salvia–crema, tipografías serif y sans, carrusel de testimonios, bloques editoriales sobre hábitos y cuerpo, navegación móvil con tarjetas desplegables y páginas legales con metadatos para buscadores.',
					resultText:
						'Sitio en producción que presenta las tres líneas de servicio con copy alineado al enfoque de la consulta, testimonios de clientas, vías de contacto claras (correo, teléfono y ubicación en Elche) y maquetación usable en móvil y escritorio.',
					contactPrompt: 'Contacto de la consulta:',
					contactEmail: 'info.amartevitalflow@gmail.com',
				},
				metrics: {
					services: '3',
					servicesLabel: 'Líneas · comprender, experimentar, expresar',
					pages: '6+',
					pagesLabel: 'Páginas principales de servicio',
					city: 'Elche',
					cityLabel: 'Alicante · consulta presencial',
					year: '2026',
					yearLabel: 'En producción',
				},
				screensTitle: 'Recorrido por el sitio',
				screens: {
					home: 'Portada',
					naturopathy: 'Naturopatía',
					movement: 'Movimiento Flow',
					workshops: 'Talleres y charlas',
					shop: 'Tienda',
					contact: 'Sobre mí y contacto',
				},
				featuresTitle: 'Qué incluye la web',
				features: {
					home: {
						title: 'Portada integrativa',
						description:
							'Hero con las tres vías de acompañamiento, mensaje de bienestar corporal y llamada a contactar; fotografía de ambiente en desktop.',
					},
					naturopathy: {
						title: 'Naturopatía',
						description:
							'Página dedicada al acompañamiento individual: hábitos, fitoterapia, aromaterapia y complementos desde una visión global de la persona.',
					},
					movement: {
						title: 'Movimiento Flow',
						description:
							'Sesiones de movimiento consciente: movilidad, fuerza, respiración y confianza corporal explicadas con el mismo tono calmado.',
					},
					workshops: {
						title: 'Talleres y charlas',
						description:
							'Encuentros formativos sobre alimentación, plantas, aromaterapia, movimiento y expresión creativa vinculada a la arteterapia.',
					},
					shop: {
						title: 'Tienda',
						description: 'Espacio para productos o recursos complementarios al acompañamiento, integrado en la misma identidad visual.',
					},
					testimonials: {
						title: 'Testimonios',
						description:
							'Carrusel con experiencias reales de consulta, Flow y talleres — prueba social sin sobrecargar la portada.',
					},
				},
				playSection: {
					title: 'Stack y contacto',
					description:
						'Sitio estático con Astro, tipografías web y despliegue ligero; formulario y datos de contacto visibles en pie y página dedicada.',
					categoryLabel: 'Tipo',
					category: 'Web · bienestar integrativo',
					updatedLabel: 'Publicado',
					updated: '2026',
					companyLabel: 'Desarrollo',
					company: 'Bitdesal',
					countryLabel: 'Cliente',
					country: "Am'Arte Vital Flow · Elche",
				},
				cta: {
					title: '¿Montamos la web de tu consulta o proyecto?',
					titleAccent: '',
					subtitle:
						'Si necesitas un sitio serio que explique tu método y convierta visitas en conversaciones, cuéntanoslo en 30 minutos.',
					button: 'Agenda 30 min gratis',
				},
				copyright: '© 2026 Bitdesal. Todos los derechos reservados.',
			},
			yossaDetail: {
				back: 'Volver a casos y precios',
				tag: 'APLICACIÓN MÓVIL',
				title: 'Yössä',
				titleAccent: 'Tu guía en la noche',
				heroDescription:
					'App de ocio nocturno para descubrir bares, conciertos y eventos especiales a tu alrededor, con ofertas de bebidas que se activan cuando estás lo bastante cerca para canjearlas.',
				discontinued:
					'La app ya no está disponible en Google Play. Esta página conserva el producto como caso de estudio.',
				metrics: {
					rating: '4★',
					ratingLabel: 'Valoración en Play Store',
					city: 'Helsinki',
					cityLabel: 'Mercado de lanzamiento',
					offers: 'GPS',
					offersLabel: 'Ofertas por proximidad',
					platform: 'Android',
					platformLabel: 'Plataforma',
				},
				screensTitle: 'Pantallas de la app',
				screens: {
					onboarding: 'Bienvenida',
					timeline: 'Timeline',
					filters: 'Filtros',
					offer: 'Ofertas',
					map: 'Mapa de locales',
				},
				featuresTitle: 'Qué incluía',
				features: {
					nearby: {
						title: 'Bares y locales cercanos',
						description: 'Lista y mapa de venues a tu alrededor con distancia y estado.',
					},
					events: {
						title: 'Eventos y conciertos',
						description: 'Fiestas, DJ sets y eventos especiales en la timeline.',
					},
					offers: {
						title: 'Ofertas de bebidas',
						description: 'Promociones de bares visibles en el feed de ofertas.',
					},
					proximity: {
						title: 'Activación por proximidad',
						description: 'La oferta se desbloquea al acercarte lo suficiente al local.',
					},
					filters: {
						title: 'Filtros de preferencias',
						description: 'Filtra por género musical y tipo de experiencia.',
					},
					timeline: {
						title: 'Timeline unificada',
						description: 'Ofertas, eventos y novedades en un solo flujo.',
					},
				},
				playSection: {
					title: 'Legado del producto',
					description:
						'Lanzada en Helsinki para conectar la vida nocturna con personas cercanas. Ofertas y eventos en timeline y mapa, con canje ligado a la ubicación.',
					categoryLabel: 'Categoría',
					category: 'Entretenimiento',
					updatedLabel: 'Actualizada',
					updated: '2015',
					companyLabel: 'Empresa',
					company: 'Sankarimedia Oy',
					countryLabel: 'País',
					country: 'Finlandia',
				},
				cta: {
					title: 'Producto de ocio nocturno,',
					titleAccent: 'pensado para el mundo real.',
					subtitle:
						'Bitdesal ayudó a dar forma a la experiencia Android para descubrir locales, eventos y ofertas por ubicación en Helsinki.',
					button: 'Agenda 30 min gratis',
				},
				copyright: '© 2026 Bitdesal. Todos los derechos reservados.',
			},
		},
		notFound: {
			code: '404',
			title: 'Página no encontrada',
			description: 'Lo sentimos, la página que buscas no existe o ha sido movida.',
			home: 'Ir al inicio',
			back: 'Volver atrás',
		},
		cta: {
			title: '¿Hablamos?',
			subtitle:
				'Cuéntanos qué te quita tiempo o qué quieres construir. En 30 minutos te decimos si podemos ayudarte y cuánto costaría.',
			button: 'Agenda 30 min gratis',
			ia: {
				title: '¿Qué tarea te roba más horas cada semana?',
				subtitle:
					'Cuéntanosla en 30 minutos y te decimos si se puede automatizar y cuánto costaría.',
				button: 'Agenda 30 min gratis',
			},
			software: {
				title: '¿Necesitas reforzar tu equipo o sacar adelante un desarrollo?',
				subtitle: 'Hablemos.',
				button: 'Agenda 30 min gratis',
			},
		},
		about: {
			pageTitle: 'Nosotros',
			company: {
				p1: 'Bitdesal nace de una idea sencilla: la buena ingeniería no debería estar reservada a las grandes empresas.',
				p2: 'Empezamos desarrollando software y formando a equipos de desarrollo. Por el camino vimos algo que se repetía: empresas con un buen oficio y buenos clientes, pero que pierden cada semana horas en presupuestos a mano, papeles que van y vienen y tareas que nadie debería hacer dos veces. No les falta voluntad, les falta alguien que entienda su forma de trabajar y les dé una solución a su medida, a un precio que puedan asumir.',
				p3: 'Para eso existimos: para quitar burocracia y devolver ese tiempo a lo que de verdad hace crecer un negocio.',
				p4: 'Somos ingenieros informáticos superiores, y abordamos cada proyecto como un problema de ingeniería: primero entendemos el proceso, después diseñamos la solución y solo entonces la construimos, con pruebas y con documentación que tu equipo pueda seguir.',
				p5: 'La IA es una de nuestras herramientas, y muy potente, pero no es el fin. El fin es que tu empresa funcione mejor.',
				androidConsultingBefore: 'Si te interesa el mismo nivel de exigencia en tu producto, mira nuestra ',
				androidConsultingAfter: ' con servicios, precios y preguntas frecuentes.',
			},
			team: {
				title: 'Equipo',
				cayeBio:
					'Ingeniero superior en Informática por la Universidad Alfonso X el Sabio. Lleva 20 años haciendo software en España, Suiza y Finlandia, de backend a front-end y móvil, y fundó Bitdesal en 2025.',
				ramiro: {
					name: 'Ramiro Santamaría',
					title: 'Automatización con IA e IT',
					// TODO(caye): confirmar redacción con Ramiro
					bio: 'Informático con experiencia en España, Estados Unidos y Australia, en desarrollo de apps móviles, web y en operaciones de IT y seguridad de redes. Se ha especializado en la orquestación de agentes de IA.',
				},
			},
			hero: {
				role: 'Caye Ruiz · Software e Ingeniería con IA',
			},
			stats: {
				line: 'Ingeniero superior en Informática · 20 años · backend, front-end y móvil · 30+ desarrolladores formados · 5 países',
			},
			caye: {
				androidConsultingBefore: 'Hoy ofrezco ese criterio a empresas en España con la ',
				androidConsultingAfter: ' de Bitdesal: Kotlin, releases y rescates con precio claro.',
			},
			bio: {
				name: 'Caye Ruiz',
				title: 'Software e Ingeniería con IA',
			},
			profiles: {
				linkedin: 'LinkedIn',
				github: 'GitHub',
				website: 'Web',
				shakers: 'Shakers',
			},
			ramiro: {
				journey: {
					title: 'Trayectoria de Ramiro',
					aiAgents: {
						role: 'Orquestador de agentes de IA',
						company: 'Freelance',
						location: '',
						dates: '2026 – actualidad',
						item1:
							'Diseña sistemas multiagente y flujos de automatización de operaciones IT para clientes.',
					},
					ininin: {
						role: 'Operaciones IT y seguridad',
						company: 'INININ Group',
						location: '',
						dates: '2021 – actualidad',
						item1:
							'Gestiona Microsoft 365, dispositivos, red, soporte de segundo nivel e implantaciones ERP en España, EE. UU., Latinoamérica y Asia.',
						item2: 'Desarrolla extensiones en AL para Microsoft Dynamics 365 Business Central.',
					},
					mobileFreelance: {
						role: 'Desarrollador de apps móviles',
						company: 'Freelance',
						location: '',
						dates: '2018 – actualidad',
						item1: 'Desarrolla apps Android e iOS con React Native y backend Node.js, MongoDB y GraphQL.',
					},
					webFreelance: {
						role: 'Desarrollador de aplicaciones web',
						company: 'Freelance',
						location: '',
						dates: '2017 – actualidad',
						item1:
							'Desarrolla aplicaciones web a medida con React, Firebase y WordPress, incluida una tienda online.',
					},
					alphaBiosciences: {
						role: 'Consultor IT',
						company: 'Alpha Biosciences',
						location: 'EE. UU.',
						dates: '2018 – 2021',
						item1:
							'Administra Windows Server y dominio, red y web corporativa.',
					},
					bilbaoShopping: {
						role: 'Fundador',
						company: 'Bilbao Shopping on Foot',
						location: '',
						dates: '2012 – 2015',
						item1: 'Fundó una startup con app móvil para encontrar comercios locales.',
					},
					awimbaweJava: {
						role: 'Desarrollador Java',
						company: 'Awimbawe LLC',
						location: '',
						dates: '2010',
						item1: 'Desarrolló software Java en producción.',
					},
					citef: {
						role: 'Desarrollador C++',
						company: 'CITEF',
						location: '',
						dates: '2006 – 2008',
						item1:
							'Desarrolló la interfaz de un simulador de tren para formar a conductores del Metro de Madrid.',
					},
					otherExperiences: {
						role: 'Otras experiencias',
						company: '',
						location: '',
						dates: '',
						summary:
							'Técnico de trabajos verticales en Asaken (2014–2016, jefe de equipo), profesor de inglés para empresas (2009–2012) y route setter en gimnasios de escalada en EE. UU. (2018–2021).',
					},
				},
				education: {
					title: 'Formación',
					licenciatura: {
						degree: 'Licenciatura en Informática',
						institution: 'Universidad Alfonso X el Sabio (Madrid)',
						dates: '2000 – 2005',
					},
					windowsServer: {
						degree: 'Administración de Windows Server 2016',
						institution: '',
						dates: '2018',
					},
					irata: {
						degree: 'Certificaciones IRATA nivel 2 y GWO',
						institution: 'Trabajos verticales y aerogeneradores',
						dates: '2014 – 2016',
					},
				},
				skills: {
					title: 'Competencias',
					aiAutomation: {
						title: 'Automatización con IA',
						description:
							'Sistemas multiagente y flujos que automatizan operaciones IT y tareas repetitivas.',
					},
					businessCentral: {
						title: 'Business Central y AL',
						description:
							'Extensiones para Dynamics 365 Business Central: tablas, informes, flujos e integraciones.',
					},
					webDev: {
						title: 'Desarrollo web',
						description: 'Aplicaciones con React, Node.js, GraphQL y WordPress para tiendas online.',
					},
					mobileApps: {
						title: 'Apps móviles',
						description: 'Apps Android e iOS con React Native y Firebase.',
					},
					itOps: {
						title: 'Operaciones IT',
						description: 'Microsoft 365, gestión de dispositivos, parches, DNS y soporte a usuarios.',
					},
					security: {
						title: 'Seguridad',
						description:
							'Firewalls, antivirus, políticas de red y protección del correo (DMARC, DKIM, SPF).',
					},
				},
				languages: {
					title: 'Idiomas',
					spanish: { label: 'Castellano (nativo)' },
					english: { label: 'Inglés (C2)' },
				},
			},
			journey: {
				title: 'Trayectoria de Caye',
				bitdesal: {
					role: 'Consultor Android independiente',
					company: 'Bitdesal',
					location: 'Elche, España',
					dates: 'oct 2025 – actualidad',
					item1: 'Consultoría senior de arquitectura Android y calidad de código; continuidad del producto Kivra Finlandia en su fase de crecimiento.',
					item2: 'Flujos de trabajo con IA (code review, scaffolding y documentación) para acelerar la entrega y el onboarding.',
				},
				kivra: {
					role: 'Lead Android Developer',
					company: 'Kivra Oy',
					location: 'Espoo, Finlandia',
					dates: 'may 2019 – sep 2025',
					item1: 'Construí la app Android finlandesa de extremo a extremo (Pagos, Login, Documentos offline, Buzones compartidos).',
					item2: 'Más del 99,9 % sin crashes, releases mensuales durante 7 años; más de 100K descargas y 4,3★.',
					item3: 'Features y code reviews para Kivra Suecia (más de 1M de descargas); mentoricé a un junior hasta senior.',
				},
				optiscan: {
					role: 'Senior Software Developer',
					company: 'Optiscan Group',
					location: 'Helsinki, Finlandia',
					dates: 'may 2017 – may 2019',
					item1: 'Mantuve soluciones Java críticas para clientes de logística industrial.',
					item2: 'PoC de escaneo de paquetes con IA (OCR y visión por computador) para una nueva línea de producto.',
				},
				frosmo: {
					role: 'Senior Web Developer y Competence Coach',
					company: 'Frosmo Oy',
					location: 'Helsinki, Finlandia',
					dates: 'ene 2015 – may 2017',
					item1: 'Creé el equipo de Competence Coach; lideré a 4 coaches que apoyaban a más de 30 desarrolladores.',
					item2: 'Onboarding técnico de 15–20 clientes grandes al año.',
				},
				sankarimedia: {
					role: 'Lead Android Developer',
					company: 'Sankarimedia Oy',
					location: 'Helsinki, Finlandia',
					dates: 'jul 2013 – dic 2014',
					item1: 'Hoja de ruta técnica de la plataforma de ocio nocturno (Finlandia y España; 4★).',
					item2: 'CI/CD y tests automatizados desde cero; contribución a Node.js y Angular.',
				},
				awimbawe: {
					role: 'Fundador y CTO',
					company: 'Awimbawe',
					location: 'Madrid, España',
					dates: 'nov 2011 – jun 2013',
					item1: 'Startup mobile-first; asumí la entrega web y móvil.',
					item2: 'Producto de ocio nocturno que abrió el mercado finlandés — continuado en Sankarimedia.',
				},
				sicpa: {
					role: 'Software Engineer (Lead)',
					company: 'Sicpa Security Solutions',
					location: 'Madrid / Lausana',
					dates: 'jul 2009 – jun 2013',
					item1: 'Uno de los 5 ingenieros fundadores del hub español (de 5 a más de 100 personas).',
					item2: 'Framework web estandarizado para la división de sector privado.',
					item3: 'Track & Trace de alta velocidad para clientes grandes (antifraude a escala nacional e internacional).',
				},
				entropia: {
					role: 'Solution Architect',
					company: 'Entropia Oy',
					location: 'Helsinki, Finlandia',
					dates: 'dic 2006 – jun 2009',
					item1: 'Red de información propia para 3 aerolíneas privadas y una empresa de seguridad.',
				},
				comeks: {
					role: 'Web Developer',
					company: 'Comeks Oy',
					location: 'Helsinki, Finlandia',
					dates: 'may 2007 – may 2008',
					item1: 'Funcionalidades de la app web insignia de visualización de SMS enriquecidos.',
				},
			},
			education: {
				title: 'Formación',
				degree: 'Ingeniería Superior en Informática (Ingeniería del Software)',
				institution: 'Universidad Alfonso X el Sabio — Villanueva de la Cañada, España',
				dates: '2000 – 2006',
			},
			skills: {
				title: 'Competencias',
				kotlin: {
					title: 'Kotlin y Android',
					description: 'Kotlin experto, Java y desarrollo Android de producción.',
				},
				compose: {
					title: 'Jetpack Compose',
					description: 'Interfaces modernas con Compose, Coroutines y Flow.',
				},
				architecture: {
					title: 'Arquitectura',
					description: 'Clean Architecture, MVVM y diseño de SDKs y APIs.',
				},
				testing: {
					title: 'Testing y entrega',
					description: 'Tests automatizados, BDD y CI/CD (GitHub Actions, Jenkins).',
				},
				ai: {
					title: 'Ingeniería asistida por IA',
					description: 'Flujos de prototipado, specs, scaffolding, review y documentación.',
				},
				mentoring: {
					title: 'Mentoría y liderazgo',
					description: 'Escalado de equipos y coaching de más de 30 desarrolladores.',
				},
			},
			languages: {
				title: 'Idiomas',
				spanish: { label: 'Castellano (nativo)' },
				english: { label: 'Inglés (C1)' },
				valencian: { label: 'Valenciano/Catalán (B1)' },
				finnish: { label: 'Finés (B2)' },
			},
		},
	},
	en: {
		androidConsultingPage: androidConsultingPageEn,
		consultoriaPageExpanded: consultoriaPageExpandedEn,
		...makeTranslations.en,
		services: {
			...makeTranslations.en.services,
			ai: {
				title: 'AI-assisted development',
				description:
					'We integrate agents and tools (Cursor workflows, automated reviews, test generation, Figma Make → code) to ship faster and raise quality—without “selling AI products”.',
				agentsTitle: 'Agents & automation for delivery',
				agent1: 'Agent-assisted code reviews',
				agent2: 'Unit + UI test generation',
				agent3: 'Spec Driven Development from planning to design, implementation, testing and release',
				agent4: 'Guided refactors, docs and QA assistance',
			},
			mentorship: {
				...makeTranslations.en.services.mentorship,
				topic5: 'AI assisted development',
			},
		},
		nav: {
			home: 'Home',
			iaService: 'AI consulting',
			softwareService: 'Software development',
			about: 'About',
			pricing: 'Pricing',
			workAndPricing: 'Work & pricing',
			blog: 'Blog',
			projects: 'Projects',
			contact: 'Contact',
			language: 'Language',
		},
		workAndPricing: {
			title: 'Work & pricing',
			subtitle: 'What we have shipped and what it costs to work with us, without small print.',
			tabCases: 'Cases',
			tabPricing: 'Pricing',
		},
		footer: {
			tagline: 'Android Development, AI and High-Level Consulting',
			servicesTitle: 'Services',
			iaService: 'AI consulting for business',
			softwareService: 'Software development and consulting',
			androidDev: 'Android Development',
			ai: 'Artificial Intelligence',
			mentorship: 'Mentorship',
			consulting: 'Consulting',
			companyTitle: 'Company',
			aboutUs: 'About us',
			androidConsulting: 'Android consulting',
			pricing: 'Pricing',
			workAndPricing: 'Work & pricing',
			blog: 'Blog',
			projects: 'Projects',
			contactTitle: 'Contact',
			contact: 'Contact',
			location: 'Elche · Valencian Community',
			officeLine: 'Bitdesal · Elche (Alicante)',
			localIaLink: 'AI consulting in Elche and Alicante',
			linkedin: 'LinkedIn',
			rights: 'All rights reserved.',
			legalNotice: 'Legal notice',
			privacy: 'Privacy',
		},
		blog: {
			...makeTranslations.en.blog,
			hero: {
				title: 'Blog',
				subtitle: 'Articles from Bitdesal on LinkedIn and Medium about Android, AI and engineering',
			},
			filters: {
				all: 'All',
				business: 'For business',
				technical: 'Technical',
			},
			onSite: 'On bitdesal.com',
			external: 'Also on LinkedIn',
			back: '← Blog',
			published: 'Published',
			updated: 'Updated',
			reading: 'min read',
			related: 'Related articles',
			by: 'By',
		},
		pricing: {
			hero: {
				badge: 'Transparent pricing',
				title: 'Know what you will pay before we start',
				lead: 'AI consulting and software development with a clear price from the start.',
				subtitle:
					'We work in phases so you know what we are solving, how long it takes and what it will cost before development begins.',
				cta: 'Book a free 30-minute call',
				details: 'See the approach',
			},
			blocks: {
				study: {
					title: 'Process study',
					price: 'Fixed price from €350 + VAT',
					note: '≈10 h; €525 + VAT if multiple departments or systems.',
					description: 'Requirements review, process mapping, proposed solution, phased plan and fixed estimate.',
					discount: 'Fully credited if you hire implementation within 30 days.',
				},
				implementation: {
					title: 'Implementation',
					price: 'Fixed price',
					description: 'Based on the study: redesign, technology, build, testing and training.',
				},
				support: {
					title: 'Support',
					price: 'Monthly bundles',
					description: '€175 / €350 / €700 + VAT (5/10/20 h). Billed for time used. No lock-in.',
				},
			},
			sections: {
				ia: 'AI consulting for business',
				software: 'Software development and consulting',
			},
			softwareBlock: {
				title: 'Software development and consulting',
				hourly: '€35/h + VAT. Reference rate for development, architecture and mentoring.',
				bundles: 'Monthly bundles: €175 / €350 / €700 + VAT (5/10/20 h). No lock-in.',
				fixed: 'Fixed-price project after specification and phased plan.',
				international:
					'International clients (software development and consulting): €50/h for EU companies (VAT handled by the client). €75/h for companies outside the EU.',
			},
			breakdownToggle: 'See phase breakdown',
			packages: {
				title: 'Indicative packages',
				express: {
					title: 'Focused automation',
					price: '€1,400–2,250 + VAT',
					time: '2–3 weeks',
					description: 'One concrete workflow: documents, approvals, reporting or similar.',
				},
				custom: {
					title: 'Custom tool / app',
					price: 'From €3,500 + VAT',
					description: 'Software tailored to your workflow with integrations and training.',
				},
				maintenance: {
					title: 'Maintenance',
					price: 'From €175/month + VAT',
					description: 'Support bundles for fixes and improvements.',
				},
			},
			faq: {
				title: 'Pricing FAQ',
				overrun: {
					q: 'What if the project runs long?',
					a: 'Fixed price holds unless we agree a scope change in writing.',
				},
				payment: {
					q: 'How do you invoice?',
					a: 'By bank transfer, PayPal or Bizum — whichever suits you. You always receive an invoice with VAT itemised.',
				},
				commitment: {
					q: 'Any lock-in?',
					a: 'None. You stay with us because it pays off, not because a contract forces you to. You can stop support whenever you want — no penalties and no explanations required.',
				},
			},
			rate: {
				unit: '/hour + VAT',
				note: 'All amounts shown are + VAT.',
			},
			included: {
				estimate: 'Initial estimate from day one',
				time: 'Only dedicated time is billed',
				training: 'Training on implemented tools included',
				handoff: 'Code and documentation ready for continuity',
				support: 'Post-launch support through monthly hour bundles',
			},
			approach: {
				eyebrow: 'The approach',
				title: 'Three principles behind the process',
				subtitle:
					'A method designed to make the investment visible in daily operations, not only in a presentation.',
				strategy:
					'Consulting to digitize how a company works and integrate AI where it cuts bureaucracy: approvals, documents, reporting and the tasks that still move by hand.',
			},
			principles: {
				find: {
					title: 'Find the bureaucracy',
					description:
						'We map the approvals, documents and handoffs that slow the company down, and estimate the work before development starts.',
				},
				connect: {
					title: 'Digitize and connect AI',
					description:
						'We turn that process into software and place AI where it removes repetition, inside the tools the team already uses.',
				},
				operate: {
					title: 'Leave it in daily use',
					description:
						'Training, code and documentation stay with your team. After launch, support continues through monthly hour bundles.',
				},
			},
			phases: {
				eyebrow: 'The process',
				title: 'Service phases',
				subtitle:
					'Hours are indicative; the final scope and fixed estimate are confirmed after the initial assessment.',
				coreLabel: 'Core idea:',
				core: 'diagnosing and redesigning before building prevents technology from merely accelerating an inefficient process.',
				items: {
					processStudy: {
						title: 'Process study (assessment + study)',
						description: 'Requirements review plus process and systems study. Closed price.',
						short: 'Process study (assessment + study)',
					},
					assessment: {
						title: 'Assessment and requirements',
						description: 'Goals, constraints and the underlying problem we need to solve.',
						short: 'Assessment',
					},
					study: {
						title: 'Process and systems study',
						description: 'Interviews, real workflows, exceptions and existing integrations.',
						short: 'Process study',
					},
					redesign: {
						title: 'Solution redesign',
						description: 'We define how the process should work before automating it.',
						short: 'Redesign',
					},
					technology: {
						title: 'Technology selection',
						description: 'Architecture, tools, integrations and security criteria.',
						short: 'Technology',
					},
					plan: {
						title: 'Phased implementation plan',
						description: 'A prioritized roadmap that starts with the highest-value work.',
						short: 'Phased plan',
					},
					delivery: {
						title: 'Implementation, training and delivery',
						description: 'Development, testing, launch and hands-on team training.',
						short: 'Implementation',
					},
				},
			},
			investment: {
				eyebrow: 'Investment',
				title: 'Clear rates, no surprises',
				subtitle:
					'Everything is calculated at €35/hour + VAT. This table shows an indicative project for a small or medium-sized company.',
				phase: 'Phase',
				hours: 'Hours (approx.)',
				amount: 'Amount',
				total: 'Complete project',
				footnote:
					'Indicative project for a small or medium-sized company. The process study is fully credited if you hire implementation within the following 30 days.',
			},
			bundles: {
				title: 'Support hour bundles',
				subtitle: 'For incidents, adjustments and improvements after launch. Only consumed time is billed.',
				h5: '5 h / month',
				h10: '10 h / month',
				h20: '20 h / month',
				note: 'No long-term commitment. Adjust the bundle to your actual needs.',
			},
		},
		common: {
			bookCta: 'Book a free 30-minute call',
			seeHowIWork: 'See what we do',
			seePrices: 'See pricing',
			meetUs: 'Meet us',
			meetMe: 'Meet us',
		},
		theme: {
			switchToLight: 'Light mode',
			switchToDark: 'Dark mode',
		},
		contact: {
			title: "Let's talk about your project",
			lead: 'Tell us what you need. We reply within one business day.',
			name: 'Name',
			company: 'Company',
			topicLabel: 'How can we help?',
			topicIa: 'AI consulting — automate processes',
			topicSoftware: 'Software development or consulting',
			topicOther: 'Other',
			message: 'What do you want to automate or improve?',
			emailOrPhone: 'Email or phone',
			submit: 'Send',
			successTitle: 'Message sent',
			success: 'Thanks for reaching out. We will reply within one business day.',
			error: 'Could not send. Email us at caye@bitdesal.com.',
			captchaError: 'Complete the anti-spam check before sending.',
			alternatives: 'Or:',
			book: 'Book a free 30-minute call',
			whatsapp: 'WhatsApp',
			location:
				'Elche · Valencian Community · Mostly remote; planning meetings around Alicante; occasional travel elsewhere in Spain or the EU',
			consentBefore: 'I have read the ',
			privacyPolicy: 'privacy policy',
			consentAfter: ' and I agree that you may process my data to respond to my request.',
			dataNotice:
				'Controller: Bitdesal S.L. (Bitdesal). Purpose: to respond to your contact request. Legal basis: your consent and pre-contractual steps. Recipients: Formspree, form provider (United States), and Cloudflare Turnstile for anti-spam verification. Rights: access, rectification, erasure and others, as explained in the privacy policy.',
		},
		home: {
			...makeTranslations.en.home,
			hero: {
				// TODO(caye): revisar traducciones
				title: "You focus on your business. We'll take care of the technology.",
				subtitle: 'AI consulting and software development. Fixed prices, no surprises.',
				imageAlt:
					'An image that reflects the serenity we want to convey to our clients at Bitdesal',
				viewProjects: 'View projects',
				contact: 'Book a free 30-minute call',
			},
			serviceCards: {
				ia: {
					title: 'AI consulting for business',
					description:
						'Quotes by hand, notes on paper or WhatsApp, appointments that slip? We study how you work and automate what eats your hours.',
					priceHint: 'From €1,400 + VAT',
					cta: 'See AI consulting',
				},
				software: {
					title: 'Software development and consulting',
					description:
						'Android development, architecture and quality for technical teams. Production apps with hundreds of thousands of users.',
					priceHint: '€35/h + VAT',
					cta: 'See software development',
				},
			},
			stats: {
				years: { value: '20 years', label: 'building software' },
				downloads: { value: '100K+', label: 'downloads on apps we have led' },
				uptime: { value: '99.9%', label: 'crash-free sessions in production' },
				countries: {
					value: '5 countries',
					label: 'where we have lived and worked: Spain, Switzerland, Finland, the United States and Australia',
				},
			},
			entryOffer: {
				badge: 'Fixed price, no surprises',
				text: 'We start with a €350 + VAT process study, fully credited if we do the project together. You get a diagnosis, the proposed solution and a fixed quote.',
				line: 'Projects from €1,400 + VAT · Reference rate: €35/h + VAT',
			},
			whyBitdesal: {
				title: 'Why Bitdesal?',
				subtitle: 'Clear specs, production-quality Android, and a handover your team can keep.',
				fixedPrice: {
					title: 'Fixed scope options',
					description: 'Phased delivery with estimates confirmed before development starts.',
				},
				direct: {
					title: 'You work with the builder',
					description: 'No account layers — senior engineering end to end.',
				},
				independence: {
					title: 'No lock-in',
					description: 'Code, documentation and team enablement stay with you.',
				},
				ai: {
					title: 'Practical AI',
					description: 'AI where it speeds delivery and quality, not for show.',
				},
			},
			android: {
				title: 'Android you can release every month',
				description:
					'From architecture to Play Store cadence: Kotlin, Compose, tests and CI that keep crash-free rates high.',
				item1: 'MVVM/MVI architecture with Clean Architecture',
				item2: 'Comprehensive testing with JUnit, Espresso and Compose Testing',
				item3: 'Automated CI/CD with GitHub Actions',
			},
			ai: {
				title: 'AI that shortens the path to a spec',
				description:
					'Review, scaffolding and documentation agents wired into a spec-driven workflow — not vibe coding.',
				item1: 'Agents with Claude and Gemini',
				item2: 'AI-assisted design',
				item3: 'Process automation with AI',
			},
			howIWork: {
				title: 'How we work',
				subtitle:
					'Specs first, quality built in, mostly remote with planning around Alicante and occasional travel in Spain or the EU.',
				core: 'Diagnose and redesign before building so technology does not only speed up a broken process.',
				steps: {
					call: {
						title: 'Free discovery call',
						description: '30 minutes to understand your goals and constraints.',
					},
					study: {
						title: 'Process study',
						description: 'Map the workflow and agree scope, plan and estimate.',
					},
					build: {
						title: 'Build',
						description: 'Iterative delivery with regular demos.',
					},
					handoff: {
						title: 'Handover and support',
						description: 'Documentation, training and optional support bundles.',
					},
				},
			},
			behind: {
				title: 'Who is behind Bitdesal',
				text: 'We are a team of engineers with experience in five countries: Spain, Switzerland, Finland, the United States and Australia. Caye Ruiz, the founder, holds an M.S. in Computer Science and has spent twenty years building every kind of software: backend, front-end and mobile apps. Ramiro Santamaría combines app development, IT operations and AI agent orchestration. Today we work with businesses that want technology that works, without unnecessary complexity.',
			},
			logos: {
				title: 'Experience at companies such as',
			},
			faq: {
				title: 'FAQ',
				items: {
					duration: {
						q: 'How long does a project take?',
						a: 'Depends on scope — from a few weeks for a focused improvement to months for a full product.',
					},
					tools: {
						q: 'Do we have to replace our stack?',
						a: 'Not necessarily. Integrations with existing tools are preferred when they fit.',
					},
					worth: {
						q: 'What if it is not worth it?',
						a: 'We will say so in the study. If it is not worth investing, we will not sell it to you.',
					},
					after: {
						q: 'What happens after delivery?',
						a: 'You keep the code and docs. Optional monthly support bundles are available.',
					},
					remote: {
						q: 'Remote only?',
						a: 'We work mostly remotely with clients across Spain and internationally. If you are around Alicante, we can meet for the planning session. For important project milestones, we can also travel occasionally elsewhere in Spain or within the EU.',
					},
				},
			},
			projects: {
				title: 'Projects',
				subtitle: 'Selected client and product work',
				viewAll: 'View all projects',
			},
			blog: {
				title: 'Blog',
				subtitle: 'Latest articles from Bitdesal on LinkedIn',
				viewAll: 'View all articles',
				readOnLinkedIn: 'Read on LinkedIn',
				readOnMedium: 'Read the full article on Medium',
				posts: {
					europeanLabour: {
						title: "The market we still haven't built: towards a real European labour market",
						imageAlt: 'Cover image for the European labour market article on LinkedIn',
						date: 'September 7, 2026',
						excerpt:
							'Europeans can live in any member state — but hiring someone across a border is still a maze. Why the EU labour market stopped halfway and what a cross-border framework could fix.',
					},
					cicd: {
						title: 'A guide on how to implement CI/CD for Android using Github Actions',
						imageAlt: 'Infographic of a reasonable CI/CD pipeline for Android',
						date: 'July 10, 2026',
						excerpt:
							'Split "Can we merge this?" from "Can testers install it?" — three GitHub Actions workflows for fast PRs and automated release candidates to Play internal track.',
					},
					insomnia: {
						title: 'Insomnia, AI agents, and the 8-hour simple feature',
						imageAlt: 'Developer asleep on keyboard after a long coding session',
						date: 'June 11, 2026',
						excerpt:
							'A language switcher that should take two hours turned into an overnight AI marathon. Three lessons on acceptance criteria and automated review.',
					},
					afford: {
						title: 'Can you afford AI-assisted development? Yes, if you do it thoughtfully',
						imageAlt: 'Hands opening an empty wallet',
						date: 'June 1, 2026',
						excerpt:
							'Everyone talks about building with AI. Fewer talk honestly about making it work without burning through your budget or patience — and what our workflow looks like in practice.',
					},
					manifesto: {
						title: 'Beyond "Vibe Coding": A Manifesto for Sustainable AI Engineering',
						imageAlt: 'Darth Vader meme: "I find your lack of faith disturbing"',
						date: 'May 21, 2026',
						excerpt:
							'AI is a powerful tool, but without rigorous methodology it leads to chaos. The engineering principles we follow at Bitdesal.',
					},
				},
			},
		},
		projects: {
			hero: {
				title: 'Projects',
				subtitle: 'A selection of Android and software work delivered by Bitdesal',
			},
			filter: {
				all: 'All',
				automation: 'AI and automation',
				software: 'Software',
				web: 'Web',
				android: 'Android',
			},
			lineLabel: {
				automation: 'AI and automation',
				software: 'Software',
			},
			kivra: {
				name: 'Kivra Finland',
				tag: 'Android · Productivity',
				updated: '2026',
				description:
					'Digital mail app used by hundreds of thousands of people in Finland to receive invoices, letters, tickets and official documents securely.',
			},
			weelPlanner: {
				name: 'Weel Planner',
				tag: 'Android · Calendar',
				updated: '2026',
				description:
					'A calendar app that turns your daily schedule into one clear picture, with an intuitive 24-hour analog dial that shows your whole day at once. Especially helpful for ADHD, dyscalculia or time blindness — and a fresh visual way to manage time even if you are neurotypical.',
			},
			amarteVitalFlow: {
				name: "Am'Arte Vital Flow",
				tag: 'Web · Wellness',
				updated: '2026',
				description:
					'Site at amartevitalflow.com for integrative wellness in Elche — naturopathy, Movement Flow and workshops; Bitdesal designed and built it in Astro.',
			},
			muixeranga: {
				name: "Muixeranga d'Elx",
				tag: 'Web · Culture',
				updated: '2026',
				description:
					'Official site of the southernmost Valencian colla: trilingual (the only one with English), Firebase agenda and ongoing evolution with Bitdesal.',
			},
			regalosKawaii: {
				name: 'Regalos Kawaii',
				tag: 'Web · Stores',
				updated: '2026',
				description:
					'Affiliate kawaii gift catalog at regaloskawaii.es: Bitdesal built the Astro front end, product sync pipelines and the EmDash editorial panel.',
			},
			yossa: {
				name: 'Yössä',
				tag: 'Android · Nightlife',
				updated: '2015',
				description:
					'Nightlife app to find bars, events and drink offers around you — offers unlock when you are close enough to redeem them.',
			},
			viewProject: 'View project',
			playStore: 'View on Google Play',
			kivraDetail: {
				back: 'Back to work & pricing',
				tag: 'MOBILE APPLICATION',
				title: 'Kivra',
				titleAccent: 'Digital Mail',
				heroDescription:
					'Kivra is a free mobile app that collects your invoices and documents from hundreds of companies and public organizations in one safe and easy place.',
				website: 'Visit website',
				playStore: 'View on Google Play',
				case: {
					challenge: 'The challenge',
					role: 'Bitdesal’s role',
					result: 'The result',
					testimonial: 'Testimonial',
					challengeText:
						'Digitise official mail and invoices for hundreds of thousands of people in Finland, with bank-grade security and stable monthly releases.',
					roleText:
						'Caye led Android development for Kivra Finland for seven years, from 2019 to 2025, as Lead Android Developer. Bitdesal continues the product today.',
					resultText:
						'More than 100,000 downloads, 4.3★ on the Play Store, over 99.9% crash-free sessions and monthly releases for seven years.',
					nextCase: 'Next case →',
				},
				metrics: {
					users: '100K+',
					usersLabel: 'Active users',
					rating: '4.3★',
					ratingLabel: 'Play Store rating',
					reviews: '5.1K+',
					reviewsLabel: 'Reviews on Play Store',
					years: '7+',
					yearsLabel: 'Years in production',
				},
				screensTitle: 'Sample screens from the app',
				screens: {
					login: 'Login',
					home: 'Home',
					invoices: 'Invoices',
					documents: 'My documents',
					shared: 'Shared mailbox',
				},
				featuresTitle: "What's included",
				features: {
					mailbox: {
						title: 'Digital mailbox',
						description: 'Receive letters, invoices and tickets as digital mail from verified senders.',
					},
					invoices: {
						title: 'Invoices and payments',
						description: 'View and pay bills with online banking, immediately or scheduled for the due date.',
					},
					documents: {
						title: 'My documents',
						description: 'Upload, organize and archive important documents in one place.',
					},
					categories: {
						title: 'Categories',
						description: 'Sort and find documents by topic: travel, concerts, moving and more.',
					},
					shared: {
						title: 'Shared use',
						description: 'Share mailbox access with another trusted Kivra user.',
					},
					notifications: {
						title: 'Notifications',
						description: 'Alerts when new mail arrives or due dates are approaching.',
					},
				},
				playSection: {
					title: 'Published on Google Play Store',
					description:
						'Available on Android with strong authentication, verified senders and a privacy-first approach — no spam, only mail meant for you.',
					categoryLabel: 'Category',
					category: 'Productivity',
					updatedLabel: 'Updated',
					updated: '2026',
					companyLabel: 'Company',
					company: 'Kivra Oy',
					countryLabel: 'Country',
					country: 'Finland / Sweden',
				},
				cta: {
					title: 'Project delivered.',
					titleAccent: 'Ready for production.',
					subtitle:
						'Bitdesal contributed with development from inception to maintenance for 7 years in a product used by hundreds of thousands in Finland.',
					button: 'Work with us',
				},
				copyright: '© 2026 Bitdesal. All rights reserved.',
			},
			weelPlannerDetail: {
				back: 'Back to work & pricing',
				tag: 'MOBILE APPLICATION',
				title: 'Weel Planner',
				titleAccent: 'ADHD calendar',
				heroDescription:
					'Weel Planner shows your entire day on a 24-hour dial instead of a scrollable grid. Each event takes its real share of the circle, a hand marks now, and the centre counts down to what’s next — built for ADHD, time blindness and dyscalculia, and useful for anyone who wants time at a glance.',
				website: 'Visit weelplanner.app',
				playStore: 'View on Google Play',
				case: {
					challenge: 'The challenge',
					role: 'Bitdesal’s role',
					result: 'The outcome',
					challengeText:
						'Ship Weel on Android as version 1 on Google Play — 24-hour dial, week and month views, two calendar rings and on-device Google calendars — with the same proportional-time clarity as the iPhone app.',
					roleText:
						'Bitdesal built and released Android version 1 of Weel Planner for Executive Functioning Oy: app engineering, device calendar integration and Play Store launch.',
					resultText:
						'Weel Planner on Google Play from November 2026: day, week and month dials, inner and outer rings, theme and format options, and English, German and Spanish on Android.',
				},
				metrics: {
					hours: '24 h',
					hoursLabel: 'Full day on one dial',
					rating: '4.4★',
					ratingLabel: 'US App Store rating',
					languages: '3',
					languagesLabel: 'Languages on Android',
					launch: '2026',
					launchLabel: 'Google Play launch',
				},
				screensTitle: 'App screens',
				screens: {
					day: 'Day view',
					week: 'Week view',
					month: 'Month view',
					timezone: 'Time zones',
					event: 'New event',
				},
				featuresTitle: 'What’s included',
				features: {
					dial: {
						title: '24-hour dial',
						description:
							'Your whole day in one circle: colour-coded events, a now hand and time until the next item — without mental arithmetic.',
					},
					rings: {
						title: 'Two calendar rings',
						description:
							'Your calendars on the outer ring, other people’s on the inner ring — hide what you do not need.',
					},
					views: {
						title: 'Week and month',
						description:
							'Each day as a small dial with events listed underneath — zoom out without losing proportional time.',
					},
					calendars: {
						title: 'Your Google calendars',
						description:
							'Shows calendars already on the phone; nothing to migrate and no extra Weel account.',
					},
					customize: {
						title: 'Make it yours',
						description:
							'Time format, light or dark mode, dial orientation and travel time — tuned to how you read time.',
					},
					privacy: {
						title: 'No Weel account',
						description:
							'Events stay on your device and with your calendar provider; Weel does not store your schedule.',
					},
				},
				playSection: {
					title: 'On Google Play',
					description:
						'Android version 1 has fewer features than iPhone for now, with more arriving each release. Free to download; Weel Pro adds calendars and recurring events with a 7-day trial.',
					categoryLabel: 'Category',
					category: 'Productivity',
					updatedLabel: 'Released',
					updated: 'Nov 2026',
					companyLabel: 'Company',
					company: 'Executive Functioning Oy',
					countryLabel: 'Country',
					country: 'Finland',
				},
				cta: {
					title: 'Shall we talk about your project?',
					subtitle:
						'If you are shipping Android with calendars, permissions and demanding UX, tell us in a 30-minute call and we’ll see if it fits.',
					button: 'Book 30 min free',
				},
				copyright: 'Weel Planner is a trademark of Executive Functioning Oy. © 2026 Bitdesal.',
			},
			regalosKawaiiDetail: {
				back: 'Back to work & pricing',
				tag: 'WEB · STORES',
				title: 'Regalos Kawaii',
				titleAccent: 'Pretty gift ideas',
				heroDescription:
					'Regalos Kawaii (regaloskawaii.es) is a Spanish editorial catalog that groups kawaii gift ideas from AliExpress and Amazon in one place. It covers squishies, plushies, stationery, fashion, homeware, gaming and more, with browsing by category, price bands (under €10, €10–20, €20–40), characters and featured collections.',
				website: 'Visit regaloskawaii.es',
				case: {
					challenge: 'The challenge',
					role: 'Bitdesal’s role',
					result: 'The result',
					challengeText:
						'Ship a browsable, maintainable catalog without running a shop: ingest and refresh product data (prices, images), support editorial curation and clear affiliate links.',
					roleText:
						'Site design, Astro front end, EmDash integration at build time, automated import and refresh pipelines, and Cloudflare Pages deployment. EmDash lets the project team decide what ships and how taxonomies are organized.',
					resultText:
						'200+ live products, pages labeled official / generic / unofficial, and checkout always on the external shop. Some links are affiliate links (including Amazon Associates), with no extra cost to visitors.',
					contactPrompt: 'Site contact for suggestions:',
					contactEmail: 'hola@regaloskawaii.es',
				},
				metrics: {
					products: '217+',
					productsLabel: 'Indexed products',
					collections: '5',
					collectionsLabel: 'Editorial collections',
					taxonomies: '4',
					taxonomiesLabel: 'Browse dimensions',
					year: '2026',
					yearLabel: 'In production',
				},
				screensTitle: 'Site tour',
				screens: {
					home: 'Home',
					collections: 'Collections',
					categories: 'Categories',
					characters: 'Characters',
					stores: 'Stores',
					brands: 'Brands',
					emdashProducts: 'EmDash · Products',
					emdashCollections: 'EmDash · Collections',
				},
				featuresTitle: 'What the site includes',
				features: {
					catalog: {
						title: 'Product pages',
						description: 'Synced prices and images, official / generic / unofficial labels and outbound shop links.',
					},
					collections: {
						title: 'Curated collections',
						description: 'Price, trend and themed lists; the editorial workflow supports periodic catalog review.',
					},
					taxonomy: {
						title: 'Taxonomies',
						description: 'Category, brand, character and store axes to narrow the catalog beyond global search.',
					},
					search: {
						title: 'Search and filters',
						description: 'Header search and facet filters on catalog views.',
					},
					emdash: {
						title: 'EmDash admin',
						description: 'CMS the project team uses to manage products, collections and taxonomies before each build.',
					},
					static: {
						title: 'Static site',
						description: 'Static generation with Astro on Cloudflare Pages; content is versioned in CI.',
					},
				},
				playSection: {
					title: 'Live with EmDash',
					description:
						'Each deploy pulls a snapshot from EmDash into the Astro build; API credentials never reach the browser.',
					categoryLabel: 'Type',
					category: 'Website · affiliate stores',
					updatedLabel: 'Updated',
					updated: '2026',
					companyLabel: 'Built by',
					company: 'Bitdesal',
					countryLabel: 'Market',
					country: 'Spain',
				},
				cta: {
					title: 'Need an editorial catalog or static site?',
					titleAccent: '',
					subtitle: 'If you want a static site with a custom CMS and taxonomies, tell us in 30 minutes and we’ll see if it fits.',
					button: 'Book 30 min free',
				},
				copyright: '© 2026 Bitdesal. All rights reserved.',
			},
			muixerangaDetail: {
				back: 'Back to work & pricing',
				tag: 'WEB · CULTURE',
				title: "Muixeranga d'Elx",
				titleAccent: 'Building the pinya online too',
				heroDescription:
					'Muixeranga d\'Elx is the southernmost human-tower colla in the Valencian Country — about fifty people from babies to retirees who rehearse at CEIP Clara Campoamor and perform in Elche\'s streets. The site was meant to do more than exist online: explain the tradition, bring people to rehearsals and look credible to councils, organisers and sponsors.',
				website: 'Visit muixerangadelx.com',
				case: {
					challenge: 'The challenge',
					role: 'What the site is',
					result: 'The outcome',
					build: 'How it was built',
					roadmap: 'What’s next',
					challengeText:
						'When the colla asked Bitdesal for a website, the goal went beyond a URL. It had to explain muixeranga to complete newcomers, make it easy to come and try a rehearsal, and project a serious image to institutions and media in mostly Spanish-speaking, tourist-facing Elche.',
					roleText:
						'muixerangadelx.com is the official trilingual site (Valencian, Spanish, English). Among collas with their own site it is unusual: of thirteen in the list, only one other offers Spanish and none offers English. It includes a home page with the motto “Hacemos piña como una tabala”, upcoming events and video; our history; a filterable agenda with per-event details; first-person blog chronicles; a Join page with FAQ; contact with a classified form; and downloads (minor authorisations, press). Visual identity comes from Elche\'s crest — red, yellow and navy — with a yellow photo treatment and layout that works on phone and desktop.',
					resultText:
						'In October 2026 an audit compared the site with twenty-five collas from the Federació on desktop and mobile. Conclusion: it was already among the top three or four muixeranga sites worldwide, but aimed mainly at people who already knew the tradition. Work then focused on turning visits into people: Join linked from “Get to know us” and “Come and try”, a simpler form, no past events on the home page, heading hierarchy for SEO and history improvements — with shared decisions (the motto stays; chronicles stay personal because they are what gets shared most).',
					buildText:
						'Built with Astro for light, fast pages — important when traffic comes from phones after a performance or a WhatsApp link. Agenda events load from Firebase so the colla can add rehearsals and shows without touching code. Bitdesal treats it as a living project: the audit produced a roadmap of thirty-two improvements ranked by impact and effort, with a tracking table.',
					roadmapText:
						'Firebase works well for events, but the colla manages much more. A move to Tabala is planned — a custom Kotlin/Ktor/SQLite backend, part of a Kotlin Multiplatform project where web and tools share models, hosted on owned hardware for under €5/month. Sign-in stays on Firebase, invite-only. Tabala will unite members, events, figures, bookings, inventory and documents; a management app for editing and the Astro site for public content only. Privacy by design: no one appears without consent, never minors, and fees or internal notes stay private. In progress: pages on muixeranga and the colla\'s figures (Campana, Retaule, Senyeta…), booking performances, sponsorship and full event translations.',
					contactPrompt: 'Colla contact:',
					contactEmail: 'contacte@muixerangadelx.com',
				},
				metrics: {
					languages: '3',
					languagesLabel: 'VA · ES · EN (only colla with English)',
					members: '~50',
					membersLabel: 'People in the pinya',
					improvements: '32',
					improvementsLabel: 'Items after 2026 audit',
					year: 'Top 4',
					yearLabel: 'Among best muixeranga sites',
				},
				screensTitle: 'Site tour',
				screens: {
					home: 'Home',
					history: 'Our history',
					agenda: 'Agenda',
					blog: 'Blog',
					join: 'Join us',
					contact: 'Contact',
					docs: 'Downloads',
				},
				featuresTitle: 'What the site includes',
				features: {
					home: {
						title: 'Home',
						description: 'Colla motto, upcoming events and performance video — typical entry after WhatsApp or a show.',
					},
					history: {
						title: 'Our history',
						description: 'Who they are, where they come from and what muixeranga means for visitors with no context.',
					},
					agenda: {
						title: 'Agenda',
						description: 'Calendar filtered by rehearsals, performances and other activities; each event with time and place (Firebase).',
					},
					blog: {
						title: 'Blog',
						description: 'First-person chronicles with humour and real detail — the content that gets shared most.',
					},
					join: {
						title: 'Join us',
						description: 'Recruitment with FAQ, linked from “Get to know us” and “Come and try”.',
					},
					i18n: {
						title: 'Three languages',
						description: 'Valencian, Spanish and English — essential in Elche and exceptional among collas.',
					},
				},
				playSection: {
					title: 'Stack and contact',
					description:
						'Static Astro site; live agenda in Firebase. Contact forms and documentation with downloads for families and archived press about the colla.',
					categoryLabel: 'Stack',
					category: 'Astro · Firebase',
					updatedLabel: 'Evolution',
					updated: '2026 (audit + Tabala)',
					companyLabel: 'Built by',
					company: 'Bitdesal',
					countryLabel: 'Client',
					country: "Muixeranga d'Elx · Elche",
				},
				cta: {
					title: 'Need a site for your organisation?',
					titleAccent: '',
					subtitle:
						'For Bitdesal, this site is another muixeranga: each piece holds up the next. If that approach fits you, tell us in 30 minutes.',
					button: 'Book 30 min free',
				},
				copyright: '© 2026 Bitdesal. All rights reserved.',
			},
			amarteVitalFlowDetail: {
				back: 'Back to work & pricing',
				tag: 'WEB · WELLNESS',
				title: "Am'Arte Vital Flow",
				titleAccent: 'Live in your body again',
				heroDescription:
					"Am'Arte Vital Flow is Alize's practice in Elche: naturopathy, conscious movement and wellbeing workshops. The site explains the three paths — understand, experience and express — and makes first contact easy while keeping a calm, human tone.",
				website: 'Visit amartevitalflow.com',
				case: {
					challenge: 'The challenge',
					role: 'Bitdesal’s role',
					result: 'The outcome',
					challengeText:
						'The practice needed a digital presence that felt like integrative support — not a cold clinic listing or a generic “wellness” template — but a site that helps visitors book, understand naturopathy, Movement Flow and workshops, and trust the approach before the first session.',
					roleText:
						'Bitdesal designed and built amartevitalflow.com in Astro: multi-page architecture (home, naturopathy, movement, workshops, shop and contact), terracotta–sage–cream palette, serif and sans type, testimonial carousel, editorial blocks on habits and embodiment, mobile navigation with expandable service cards, legal pages and SEO metadata.',
					resultText:
						'A live site presenting three service lines with copy aligned to the practice, client testimonials, clear contact paths (email, phone and Elche location) and layouts that work on phone and desktop.',
					contactPrompt: 'Practice contact:',
					contactEmail: 'info.amartevitalflow@gmail.com',
				},
				metrics: {
					services: '3',
					servicesLabel: 'Paths · understand, experience, express',
					pages: '6+',
					pagesLabel: 'Main service pages',
					city: 'Elche',
					cityLabel: 'Alicante · in-person practice',
					year: '2026',
					yearLabel: 'In production',
				},
				screensTitle: 'Tour of the site',
				screens: {
					home: 'Home',
					naturopathy: 'Naturopathy',
					movement: 'Movement Flow',
					workshops: 'Workshops & talks',
					shop: 'Shop',
					contact: 'About & contact',
				},
				featuresTitle: 'What the site includes',
				features: {
					home: {
						title: 'Integrative home',
						description:
							'Hero with the three paths, embodied wellbeing messaging and a contact call-to-action; atmosphere photography on desktop.',
					},
					naturopathy: {
						title: 'Naturopathy',
						description:
							'Dedicated page for individual support: habits, phytotherapy, aromatherapy and supplements from a whole-person view.',
					},
					movement: {
						title: 'Movement Flow',
						description:
							'Conscious movement sessions — mobility, strength, breath and body confidence — explained in the same calm voice.',
					},
					workshops: {
						title: 'Workshops & talks',
						description:
							'Learning events on food, plants, aromatherapy, movement and creative expression inspired by art therapy.',
					},
					shop: {
						title: 'Shop',
						description: 'Room for products or resources that complement the practice, within the same visual identity.',
					},
					testimonials: {
						title: 'Testimonials',
						description:
							'Carousel with real stories from consultations, Flow and workshops — social proof without cluttering the home page.',
					},
				},
				playSection: {
					title: 'Stack & contact',
					description:
						'Static Astro site with web fonts and a light deploy; contact details on the footer and a dedicated contact page.',
					categoryLabel: 'Type',
					category: 'Website · integrative wellness',
					updatedLabel: 'Launched',
					updated: '2026',
					companyLabel: 'Built by',
					company: 'Bitdesal',
					countryLabel: 'Client',
					country: "Am'Arte Vital Flow · Elche",
				},
				cta: {
					title: 'Need a site for your practice?',
					titleAccent: '',
					subtitle:
						'If you need a credible site that explains your method and turns visits into conversations, tell us in 30 minutes.',
					button: 'Book 30 min free',
				},
				copyright: '© 2026 Bitdesal. All rights reserved.',
			},
			yossaDetail: {
				back: 'Back to work & pricing',
				tag: 'MOBILE APPLICATION',
				title: 'Yössä',
				titleAccent: 'Your guide in the night',
				heroDescription:
					'A nightlife app to discover bars, concerts and special events around you — with drink offers that unlock when you are close enough to use them.',
				discontinued:
					'The app is no longer available on Google Play. This page preserves the product as a case study.',
				metrics: {
					rating: '4★',
					ratingLabel: 'Play Store rating',
					city: 'Helsinki',
					cityLabel: 'Launch market',
					offers: 'GPS',
					offersLabel: 'Proximity offers',
					platform: 'Android',
					platformLabel: 'Platform',
				},
				screensTitle: 'Sample screens from the app',
				screens: {
					onboarding: 'Welcome',
					timeline: 'Timeline',
					filters: 'Filters',
					offer: 'Offers',
					map: 'Venues map',
				},
				featuresTitle: "What's included",
				features: {
					nearby: {
						title: 'Nearby bars and venues',
						description: 'List and map of venues around you with distance and status.',
					},
					events: {
						title: 'Events and concerts',
						description: 'Parties, DJ sets and special events on the timeline.',
					},
					offers: {
						title: 'Drink offers',
						description: 'Bar promotions surfaced in the offers feed.',
					},
					proximity: {
						title: 'Proximity activation',
						description: 'Offers unlock when you are close enough to the venue.',
					},
					filters: {
						title: 'Preference filters',
						description: 'Filter by music genre and the kind of night you want.',
					},
					timeline: {
						title: 'Unified timeline',
						description: 'Offers, events and updates in one scrollable feed.',
					},
				},
				playSection: {
					title: 'Product legacy',
					description:
						'Launched in Helsinki to connect nightlife venues with people nearby. Offers and events on a timeline and map, with redemption tied to your location.',
					categoryLabel: 'Category',
					category: 'Entertainment',
					updatedLabel: 'Updated',
					updated: '2015',
					companyLabel: 'Company',
					company: 'Sankarimedia Oy',
					countryLabel: 'Country',
					country: 'Finland',
				},
				cta: {
					title: 'Nightlife product,',
					titleAccent: 'built for the real world.',
					subtitle:
						'Bitdesal helped shape the Android experience for discovering venues, events and location-based offers in Helsinki.',
					button: 'Work with us',
				},
				copyright: '© 2026 Bitdesal. All rights reserved.',
			},
		},
		notFound: {
			code: '404',
			title: 'Page not found',
			description: "Sorry, the page you're looking for doesn't exist or has been moved.",
			home: 'Go to home',
			back: 'Go back',
		},
		cta: {
			title: "Let's work together",
			subtitle:
				"If you're looking for international experience, technical quality and measurable results, let's talk about your project",
			button: 'Book a free consultation',
			ia: {
				title: 'Which task steals the most hours every week?',
				subtitle: 'Tell us in 30 minutes and we will say whether it can be automated and what it would cost.',
				button: 'Book a free 30-minute call',
			},
			software: {
				title: 'Need to strengthen your team or ship a build?',
				subtitle: "Let's talk.",
				button: 'Book a free 30-minute call',
			},
		},
		iaPage: {
			hero: {
				badge: 'AI consulting for business',
				title: 'Stop losing hours to paperwork',
				subtitle:
					'We automate your company’s processes with AI: quotes, appointments, job sheets, orders or invoices. You know the exact price before we start.',
			},
			painPoints: {
				title: 'Sound familiar?',
				closing: 'If you recognised yourself in any of these, your company can win back hours every week.',
				items: {
					budgets: {
						problem: 'I do quotes by hand or in Excel, at night',
						solution: 'We generate them in minutes from your phone, with your prices and your format.',
					},
					orders: {
						problem: 'I jot orders in a notebook or on WhatsApp',
						solution: 'Everything is recorded in one place, and you can find it when you need it.',
					},
					appointments: {
						problem: 'I forget appointments or don’t return calls',
						solution: 'A calendar with automatic reminders and an alert for every missed call.',
					},
					quotes: {
						problem: 'I send quotes and don’t know who replied',
						solution: 'Automatic follow-up: the system reminds them and lets you know.',
					},
					forms: {
						problem: 'Job sheets arrive on paper, or they don’t arrive',
						solution: 'The sheet is filled in on the phone, with photos and a signature, and goes straight to the office.',
					},
					copy: {
						problem: 'I copy the same data from one program to another',
						solution: 'We connect your tools so the data moves on its own.',
					},
					docs: {
						problem: 'I review delivery notes, invoices and documents one by one',
						solution: 'AI reads them, extracts the data and flags what matters.',
					},
				},
			},
			pricingSummary: {
				title: 'Indicative prices',
				study: 'Process study — €350 + VAT (€525 + VAT if several departments or systems are involved). 100% credited if you hire the implementation within the next 30 days.',
				express: 'Express automation — €1,400–2,250 + VAT · 2–3 weeks.',
				custom: 'Custom tool — from €3,500 + VAT.',
				support: 'Support — from €175/month + VAT, no lock-in.',
				details: 'See pricing in detail',
			},
			faq: {
				security: {
					q: 'Is it safe to use AI with my company’s data?',
					a: 'We choose tools that comply with the GDPR and explain where your data goes before we start.',
				},
				tech: {
					q: 'Do I need to know about computers?',
					a: 'No. We fit what you already use so the change stays small, and we teach you the new parts step by step.',
				},
			},
			...iaPageExtraEn,
		},
		consultoriaPage: {
			hero: {
				title: consultoriaPageExpandedEn.hero.title,
				subtitle:
					'Android development, architecture and code quality. Clear specs, automated tests and weekly delivery.',
				kivraCase: 'See the Kivra case',
			},
			services: {
				title: 'Services',
				android: {
					title: 'Android development',
					description: 'Kotlin, Jetpack Compose, KMP. Production apps, from the first release to maintenance.',
				},
				architecture: {
					title: 'Architecture and quality',
					description: 'Clean Architecture, code review, automated tests, CI/CD.',
				},
				ai: {
					title: 'AI-assisted engineering',
					description: 'Specification, scaffolding, review and documentation workflows with AI, without losing quality.',
				},
				mentoring: {
					title: 'Mentoring and teams',
					description: 'Technical coaching that leaves the team stronger, not dependent.',
				},
			},
			kivraHighlight: {
				title: 'Kivra Finland case',
				text: 'Caye led Android development for Kivra Finland from 2019 to 2025. Bitdesal continues the product today.',
				stats: '100K+ downloads · 4.3★ · 5.1K reviews · 7 years in production · 99.9% crash-free',
				cta: 'See the case study',
			},
			pricing: {
				title: 'Ways of working and price',
				hourly: 'Hourly: €35/h + VAT',
				bundles: 'Monthly bundles: €175 / €350 / €700 + VAT (5/10/20 h).',
				fixed: 'Fixed-price project after specification.',
				international:
					'International companies: €50/h (EU; the client handles VAT) · €75/h (outside the EU).',
				details: 'See pricing',
			},
		},
		about: {
			pageTitle: 'About us',
			hero: {
				role: 'Caye Ruiz · Founder of Bitdesal',
			},
			stats: {
				line: 'M.S. in Computer Science · 20 years · backend, front-end and mobile · 30+ developers trained · 5 countries',
			},
			company: {
				p1: 'Bitdesal was born from a simple idea: good engineering shouldn’t be reserved for big companies.',
				p2: 'We started out building software and training development teams. Along the way, we kept seeing the same thing: businesses that are great at what they do and have good clients, yet lose hours every week to hand-made quotes, paperwork going back and forth, and tasks nobody should have to do twice. They don’t lack the will. What they lack is someone who understands how they work and gives them a tailored solution, at a price they can afford.',
				p3: 'That’s why we exist: to cut the red tape and give that time back to what really makes a business grow.',
				p4: 'We are qualified computer engineers, and we approach every project as an engineering problem: first we understand the process, then we design the solution, and only then do we build it, with tests and with documentation your team can follow.',
				p5: 'AI is one of our tools, and a very powerful one, but it isn’t the goal. The goal is for your business to work better.',
			},
			bio: {
				name: 'Caye Ruiz',
				title: 'Founder',
			},
			profiles: {
				linkedin: 'LinkedIn',
				github: 'GitHub',
				website: 'Website',
				shakers: 'Shakers',
			},
			team: {
				title: 'Team',
				cayeBio:
					'M.S. in Computer Science from Universidad Alfonso X el Sabio. Caye has spent 20 years building software in Spain, Switzerland and Finland, from backend to front-end and mobile, and founded Bitdesal in 2025.',
				ramiro: {
					name: 'Ramiro Santamaría',
					title: 'AI automation and IT',
					// TODO(caye): confirmar redacción con Ramiro
					bio: 'IT professional with experience in Spain, the United States and Australia, in mobile and web app development and in IT and network security operations. He specializes in AI agent orchestration.',
				},
			},
			ramiro: {
				journey: {
					title: "Ramiro's work experience",
					aiAgents: {
						role: 'AI agent orchestrator',
						company: 'Freelance',
						location: '',
						dates: '2026 – Present',
						item1: 'Designs multi-agent systems and IT operations automation flows for clients.',
					},
					ininin: {
						role: 'IT operations and security',
						company: 'INININ Group',
						location: '',
						dates: '2021 – Present',
						item1:
							'Manages Microsoft 365, devices, networking, second-line support and ERP rollouts across Spain, the US, Latin America and Asia.',
						item2: 'Builds AL extensions for Microsoft Dynamics 365 Business Central.',
					},
					mobileFreelance: {
						role: 'Mobile app developer',
						company: 'Freelance',
						location: '',
						dates: '2018 – Present',
						item1: 'Builds Android and iOS apps with React Native and Node.js, MongoDB and GraphQL backends.',
					},
					webFreelance: {
						role: 'Web application developer',
						company: 'Freelance',
						location: '',
						dates: '2017 – Present',
						item1: 'Delivers custom web apps with React, Firebase and WordPress, including an online store.',
					},
					alphaBiosciences: {
						role: 'IT consultant',
						company: 'Alpha Biosciences',
						location: 'United States',
						dates: '2018 – 2021',
						item1: 'Administered Windows Server and domain, network and corporate web.',
					},
					bilbaoShopping: {
						role: 'Founder',
						company: 'Bilbao Shopping on Foot',
						location: '',
						dates: '2012 – 2015',
						item1: 'Founded a startup with a mobile app to find local shops.',
					},
					awimbaweJava: {
						role: 'Java developer',
						company: 'Awimbawe LLC',
						location: '',
						dates: '2010',
						item1: 'Delivered production Java software.',
					},
					citef: {
						role: 'C++ developer',
						company: 'CITEF',
						location: '',
						dates: '2006 – 2008',
						item1:
							'Built the interface for a train simulator used to train Madrid Metro drivers.',
					},
					otherExperiences: {
						role: 'Other experience',
						company: '',
						location: '',
						dates: '',
						summary:
							'Rope-access technician at Asaken (2014–2016, team lead), corporate English teacher (2009–2012) and route setter at climbing gyms in the US (2018–2021).',
					},
				},
				education: {
					title: 'Education',
					licenciatura: {
						degree: 'Bachelor’s degree in Computer Science',
						institution: 'Universidad Alfonso X el Sabio (Madrid)',
						dates: '2000 – 2005',
					},
					windowsServer: {
						degree: 'Windows Server 2016 administration',
						institution: '',
						dates: '2018',
					},
					irata: {
						degree: 'IRATA level 2 and GWO certifications',
						institution: 'Rope access and wind turbines',
						dates: '2014 – 2016',
					},
				},
				skills: {
					title: 'Skills',
					aiAutomation: {
						title: 'AI automation',
						description: 'Multi-agent systems and workflows that automate IT operations and repetitive tasks.',
					},
					businessCentral: {
						title: 'Business Central & AL',
						description:
							'Extensions for Dynamics 365 Business Central: tables, reports, workflows and integrations.',
					},
					webDev: {
						title: 'Web development',
						description: 'Applications with React, Node.js, GraphQL and WordPress for online stores.',
					},
					mobileApps: {
						title: 'Mobile apps',
						description: 'Android and iOS apps with React Native and Firebase.',
					},
					itOps: {
						title: 'IT operations',
						description: 'Microsoft 365, device management, patching, DNS and user support.',
					},
					security: {
						title: 'Security',
						description: 'Firewalls, antivirus, network policies and email protection (DMARC, DKIM, SPF).',
					},
				},
				languages: {
					title: 'Languages',
					spanish: { label: 'Spanish (native)' },
					english: { label: 'English (C2)' },
				},
			},
			journey: {
				title: "Caye's work experience",
				bitdesal: {
					role: 'Independent Android Consultant',
					company: 'Bitdesal',
					location: 'Elche, Spain',
					dates: 'Oct 2025 – Present',
					item1: 'Senior Android architecture and code-quality consulting; product continuity for Kivra Finland through their growth phase.',
					item2: 'AI-integrated workflows (code review, scaffolding, documentation) to speed delivery and onboarding.',
				},
				kivra: {
					role: 'Lead Android Developer',
					company: 'Kivra Oy',
					location: 'Espoo, Finland',
					dates: 'May 2019 – Sep 2025',
					item1: 'Built the Finnish Android app end-to-end (Payments, Login, Offline Documents, Shared Inboxes).',
					item2: '99.9%+ crash-free, monthly releases over 7 years; 100K+ downloads, 4.3★.',
					item3: 'Features and reviews for Kivra Sweden (1M+ downloads); mentored a junior to senior.',
				},
				optiscan: {
					role: 'Senior Software Developer',
					company: 'Optiscan Group',
					location: 'Helsinki, Finland',
					dates: 'May 2017 – May 2019',
					item1: 'Maintained critical Java solutions for industrial-logistics clients.',
					item2: 'PoC AI package-scanning (OCR + computer vision) for a new product line.',
				},
				frosmo: {
					role: 'Senior Web Developer & Competence Coach',
					company: 'Frosmo Oy',
					location: 'Helsinki, Finland',
					dates: 'Jan 2015 – May 2017',
					item1: 'Created the Competence Coach team; led 4 coaches supporting 30+ developers.',
					item2: 'Technical onboarding for 15–20 major new clients per year.',
				},
				sankarimedia: {
					role: 'Lead Android Developer',
					company: 'Sankarimedia Oy',
					location: 'Helsinki, Finland',
					dates: 'Jul 2013 – Dec 2014',
					item1: 'Technical roadmap for the nightlife and events platform (Finland and Spain; 4★).',
					item2: 'CI/CD and automated testing from scratch; Node.js and Angular contribution.',
				},
				awimbawe: {
					role: 'Founder & CTO',
					company: 'Awimbawe',
					location: 'Madrid, Spain',
					dates: 'Nov 2011 – Jun 2013',
					item1: 'Mobile-first startup; owned web and mobile delivery.',
					item2: 'Nightlife product that opened the Finnish market — continued at Sankarimedia.',
				},
				sicpa: {
					role: 'Software Engineer (Lead)',
					company: 'Sicpa Security Solutions',
					location: 'Madrid / Lausanne',
					dates: 'Jul 2009 – Jun 2013',
					item1: 'One of 5 founding engineers of the Spanish hub (grew 5 → 100+).',
					item2: 'Standardized web-app framework for the private-sector division.',
					item3: 'High-speed Track & Trace for major clients (anti-fraud, national and international scale).',
				},
				entropia: {
					role: 'Solution Architect',
					company: 'Entropia Oy',
					location: 'Helsinki, Finland',
					dates: 'Dec 2006 – Jun 2009',
					item1: 'Proprietary Info Network for 3 private airlines and a security firm.',
				},
				comeks: {
					role: 'Web Developer',
					company: 'Comeks Oy',
					location: 'Helsinki, Finland',
					dates: 'May 2007 – May 2008',
					item1: 'Features for the flagship SMS-visualization web app.',
				},
			},
			education: {
				title: 'Education',
				degree: 'M.S. in Computer Science (Software Engineering)',
				institution: 'Universidad Alfonso X el Sabio — Villanueva de la Cañada, Spain',
				dates: '2000 – 2006',
			},
			skills: {
				title: 'Skills',
				kotlin: {
					title: 'Kotlin & Android',
					description: 'Expert Kotlin, Java and production Android development.',
				},
				compose: {
					title: 'Jetpack Compose',
					description: 'Modern UI with Compose, Coroutines and Flow.',
				},
				architecture: {
					title: 'Architecture',
					description: 'Clean Architecture, MVVM, and SDK and API design.',
				},
				testing: {
					title: 'Testing & delivery',
					description: 'Automated testing, BDD and CI/CD (GitHub Actions, Jenkins).',
				},
				ai: {
					title: 'AI-assisted engineering',
					description: 'Workflows from prototyping and specs to scaffolding, review and docs.',
				},
				mentoring: {
					title: 'Mentoring & leadership',
					description: 'Team scaling and coaching of 30+ developers.',
				},
			},
			languages: {
				title: 'Languages',
				spanish: { label: 'Spanish (native)' },
				english: { label: 'English (C1)' },
				valencian: { label: 'Valencian/Catalan (B1)' },
				finnish: { label: 'Finnish (B2)' },
			},
		},
	},
	fi: {
		androidConsultingPage: androidConsultingPageFi,
		consultoriaPageExpanded: consultoriaPageExpandedFi,
		...makeTranslations.fi,
		services: {
			...makeTranslations.fi.services,
			ai: {
				title: 'Tekoälyavusteinen kehitys',
				description:
					'Hyödynnämme agentteja ja työkaluja (Cursor-työnkulut, automaattiset katselmoinnit, testien generointi, Figma Make → koodi) nopeuttaaksemme toimitusta ja parantaaksemme laatua.',
				agentsTitle: 'Agentit ja automaatio kehityksen tukena',
				agent1: 'Agenttien tukemat code reviewt',
				agent2: 'Unit- ja UI-testien generointi',
				agent3: 'Spec Driven Development suunnittelusta designiin, toteutukseen, testaukseen ja julkaisuun',
				agent4: 'Ohjatut refaktoroinnit, dokumentaatio ja QA-avustus',
			},
			mentorship: {
				...makeTranslations.fi.services.mentorship,
				topic5: 'Tekoälyavusteinen kehitys',
			},
		},
		theme: {
			switchToLight: 'Vaalea tila',
			switchToDark: 'Tumma tila',
		},
		nav: {
			home: 'Etusivu',
			iaService: 'Tekoälykonsultointi',
			softwareService: 'Ohjelmistokehitys',
			about: 'Meistä',
			pricing: 'Hinnat',
			workAndPricing: 'Referenssit ja hinnat',
			blog: 'Blogi',
			projects: 'Projektit',
			contact: 'Ota yhteyttä',
			language: 'Kieli',
		},
		workAndPricing: {
			title: 'Referenssit ja hinnat',
			subtitle: 'Mitä olemme tehneet ja mitä meidän kanssamme työskentely maksaa, ilman pientä pränttiä.',
			tabCases: 'Referenssit',
			tabPricing: 'Hinnat',
		},
		footer: {
			tagline: 'Android-kehitys, tekoäly ja korkean tason konsultointi',
			servicesTitle: 'Palvelut',
			iaService: 'Tekoälykonsultointi yrityksille',
			softwareService: 'Ohjelmistokehitys ja konsultointi',
			androidDev: 'Android-kehitys',
			ai: 'Tekoäly',
			mentorship: 'Mentorointi',
			consulting: 'Konsultointi',
			companyTitle: 'Yritys',
			aboutUs: 'Tietoa meistä',
			androidConsulting: 'Android-konsultointi',
			pricing: 'Hinnat',
			workAndPricing: 'Referenssit ja hinnat',
			blog: 'Blogi',
			projects: 'Projektit',
			contactTitle: 'Yhteystiedot',
			contact: 'Ota yhteyttä',
			location: 'Elche · Valencia',
			officeLine: 'Bitdesal · Elche (Alicante)',
			localIaLink: 'Tekoälykonsultointi Elchessä ja Alicantessa',
			linkedin: 'LinkedIn',
			rights: 'Kaikki oikeudet pidätetään.',
			legalNotice: 'Oikeudellinen ilmoitus',
			privacy: 'Tietosuoja',
		},
		blog: {
			...makeTranslations.fi.blog,
			hero: {
				title: 'Blogi',
				subtitle: 'Bitdesalin artikkelit LinkedInissä ja Mediumissa Androidista, tekoälystä ja insinöörityöstä',
			},
			filters: {
				all: 'Kaikki',
				business: 'Yrityksille',
				technical: 'Tekninen',
			},
			onSite: 'Bitdesal.comissa',
			external: 'Myös LinkedInissä',
			back: '← Blogi',
			published: 'Julkaistu',
			updated: 'Päivitetty',
			reading: 'min lukuaika',
			related: 'Aiheeseen liittyvät artikkelit',
			by: 'Kirjoittaja',
		},
		pricing: {
			hero: {
				badge: 'Läpinäkyvä hinnoittelu',
				title: 'Ohjelmisto ja tekoäly ilman yllätyksiä',
				lead: 'Tekoälykonsultointia ja ohjelmistokehitystä selkeällä hinnalla alusta alkaen.',
				subtitle:
					'Työskentelemme vaiheittain, jotta tiedät mitä ratkaisemme, kauanko se kestää ja mitä se maksaa ennen kehityksen alkua.',
				cta: 'Pyydä alustava arvio',
				details: 'Katso lähestymistapa',
			},
			rate: {
				unit: '/tunti',
				note: 'Yksi hinta. ALV ei sisälly.',
			},
			included: {
				estimate: 'Alustava arvio ensimmäisestä päivästä',
				time: 'Laskutamme vain käytetyn ajan',
				training: 'Koulutus käyttöön otetuista työkaluista sisältyy',
				handoff: 'Koodi ja dokumentaatio valmiina jatkamaan',
				support: 'Julkaisun jälkeinen tuki kuukausittaisina tuntipaketteina',
			},
			approach: {
				eyebrow: 'Lähestymistapa',
				title: 'Kolme periaatetta prosessin takana',
				subtitle: 'Menetelmä, jolla investointi näkyy arjen työssä, ei vain esityksessä.',
				strategy:
					'Konsultointia, jolla digitalisoidaan yrityksen toiminta ja tuodaan tekoäly sinne, missä se keventää byrokratiaa: hyväksynnät, asiakirjat, raportointi ja työ, joka liikkuu yhä käsin.',
			},
			principles: {
				find: {
					title: 'Löydä byrokratia',
					description:
						'Käymme läpi hyväksynnät, asiakirjat ja siirrot, jotka hidastavat yritystä, ja arvioimme työn ennen kehityksen alkua.',
				},
				connect: {
					title: 'Digitalisoi ja kytke tekoäly',
					description:
						'Muutamme prosessin ohjelmistoksi ja viemme tekoälyn sinne, missä se poistaa toistoa — työkaluihin, joita tiimi jo käyttää.',
				},
				operate: {
					title: 'Jätä se arkeen',
					description:
						'Koulutus, koodi ja dokumentaatio jäävät tiimillesi. Julkaisun jälkeen tuki jatkuu kuukausittaisina tuntipaketteina.',
				},
			},
			phases: {
				eyebrow: 'Prosessi',
				title: 'Palvelun vaiheet',
				subtitle:
					'Tunnit ovat suuntaa antavia; lopullinen laajuus ja kiinteä arvio vahvistetaan alustavan arvion jälkeen.',
				coreLabel: 'Ydinajatus:',
				core: 'diagnosointi ja uudelleensuunnittelu ennen rakentamista estää teknologiaa vain nopeuttamasta tehotonta prosessia.',
				items: {
					processStudy: {
						title: 'Prosessitutkimus (arviointi + kartoitus)',
						description: 'Sisältää vaatimusten arvioinnin sekä prosessien ja järjestelmien kartoituksen. Kiinteä hinta.',
						short: 'Prosessitutkimus (arviointi + kartoitus)',
					},
					assessment: {
						title: 'Arviointi ja vaatimukset',
						description: 'Tavoitteet, reunaehdot ja varsinainen ongelma, joka pitää ratkaista.',
						short: 'Arviointi',
					},
					study: {
						title: 'Prosessien ja järjestelmien kartoitus',
						description: 'Haastattelut, todelliset työnkulut, poikkeukset ja nykyiset integraatiot.',
						short: 'Prosessikartoitus',
					},
					redesign: {
						title: 'Ratkaisun uudelleensuunnittelu',
						description: 'Määritämme, miten prosessin pitäisi toimia, ennen kuin sitä automatisoidaan.',
						short: 'Uudelleensuunnittelu',
					},
					technology: {
						title: 'Teknologian valinta',
						description: 'Arkkitehtuuri, työkalut, integraatiot ja tietoturvakriteerit.',
						short: 'Teknologia',
					},
					plan: {
						title: 'Vaiheittainen toteutussuunnitelma',
						description: 'Priorisoitu tiekartta, joka alkaa arvokkaimmasta työstä.',
						short: 'Vaiheittainen suunnitelma',
					},
					delivery: {
						title: 'Toteutus, koulutus ja luovutus',
						description: 'Kehitys, testaus, julkaisu ja käytännön koulutus tiimille.',
						short: 'Toteutus',
					},
				},
			},
			investment: {
				eyebrow: 'Investointi',
				title: 'Selkeät hinnat, ei yllätyksiä',
				subtitle:
					'Kaikki lasketaan hintaan 35 €/tunti. Taulukko näyttää suuntaa antavan projektin pienelle tai keskisuurelle yritykselle.',
				phase: 'Vaihe',
				hours: 'Tunnit (noin)',
				amount: 'Summa',
				total: 'Koko projekti',
				footnote:
					'Suuntaa antava projekti pienelle tai keskisuurelle yritykselle. Prosessitutkimus vähennetään 100 %, jos ostat toteutuksen seuraavien 30 päivän kuluessa.',
			},
			bundles: {
				title: 'Tukituntipaketit',
				subtitle: 'Häiriöihin, säätöihin ja parannuksiin julkaisun jälkeen. Laskutamme vain käytetyn ajan.',
				h5: '5 h / kk',
				h10: '10 h / kk',
				h20: '20 h / kk',
				note: 'Ei pitkää sitoumusta. Sovita paketti todelliseen tarpeeseen.',
			},
			blocks: {
				study: {
					title: 'Prosessitutkimus',
					price: '350 € + ALV (kiinteä hinta)',
					note: '≈10 h; 525 € + ALV, jos osastoja tai järjestelmiä on useita.',
					description:
						'Sisältää vaatimusten arvioinnin sekä prosessien ja järjestelmien tutkimuksen. Toimitus: diagnoosi, ehdotettu ratkaisu, vaiheittainen suunnitelma ja kiinteä tarjous.',
					discount: '100 % hyvitetään, jos tilaat toteutuksen seuraavien 30 päivän aikana.',
				},
				implementation: {
					title: 'Toteutus',
					price: 'Kiinteä hinta',
					description: 'Tutkimuksen mukaan: uudelleensuunnittelu, teknologia, suunnitelma, kehitys, testit ja koulutus.',
				},
				support: {
					title: 'Tuki',
					price: 'Kuukausipaketit',
					description: '175 € / 350 € / 700 € + ALV (5/10/20 h). Laskutetaan vain käytetty aika. Ei sitoutumista.',
				},
			},
			sections: {
				ia: 'Tekoälykonsultointi yrityksille',
				software: 'Ohjelmistokehitys ja konsultointi',
			},
			softwareBlock: {
				title: 'Ohjelmistokehitys ja konsultointi',
				hourly: '35 €/h + ALV. Vertailuhinta kehitykselle, arkkitehtuurille ja mentoroinnille.',
				bundles: 'Kuukausipaketit: 175 € / 350 € / 700 € + ALV (5/10/20 h), ilman sitoutumista.',
				fixed: 'Kiinteähintainen projekti spesifikaation ja vaiheittaisen suunnitelman jälkeen.',
				international:
					'Ohjelmistokehitys ja konsultointi kansainvälisille yrityksille: 50 €/h EU-yrityksille (asiakas hoitaa ALV:n). 75 €/h EU:n ulkopuolisille yrityksille.',
			},
			breakdownToggle: 'Näytä vaiheittainen erittely',
			packages: {
				title: 'Suuntaa antavat paketit',
				express: {
					title: 'Pika-automaatio',
					price: '1 400–2 250 € + ALV',
					time: '2–3 viikkoa',
					description: 'Yksi konkreettinen prosessi: tarjoukset, laskut, tapaamiset, työselosteet tai asiakirjat tekoälyllä.',
				},
				custom: {
					title: 'Räätälöity työkalu / sovellus',
					price: 'Alkaen 3 500 € + ALV',
					description: 'Ohjelmisto, joka sopii tapaasi työskennellä, integraatioineen ja koulutuksineen.',
				},
				maintenance: {
					title: 'Ylläpito',
					price: 'Alkaen 175 €/kk + ALV',
					description: 'Tuntipaketteja häiriöihin, säätöihin ja parannuksiin.',
				},
			},
			faq: {
				title: 'Kysymyksiä hinnoista',
				overrun: {
					q: 'Mitä jos projekti venyy?',
					a: 'Kiinteä hinta ei muutu, ellei laajuus muutu, ja siitä sovitaan aina kirjallisesti etukäteen.',
				},
				payment: {
					q: 'Miten maksetaan?',
					a: 'Tilisiirrolla, PayPalilla tai Bizumilla, kumpi sinulle sopii. Saat aina laskun, jossa ALV on eritelty.',
				},
				commitment: {
					q: 'Onko sitoutumisaikaa?',
					a: 'Ei. Jäät asiakkaaksi, koska se kannattaa, ei siksi että sopimus pakottaisi. Voit lopettaa tuen milloin tahansa ilman sanktioita ja ilman selityksiä.',
				},
			},
		},
		common: {
			bookCta: 'Varaa 30 min ilmaiseksi',
			seeHowIWork: 'Katso mitä teemme',
			seePrices: 'Katso hinnat',
			meetUs: 'Tutustu meihin',
			meetMe: 'Tutustu meihin',
		},
		contact: {
			title: 'Puhutaan projektistasi',
			lead: 'Kerro mitä tarvitset. Vastaamme alle 24 työtunnin kuluessa.',
			name: 'Nimi',
			company: 'Yritys',
			topicLabel: 'Miten voimme auttaa?',
			topicIa: 'Tekoälykonsultointi — prosessien automatisointi',
			topicSoftware: 'Ohjelmistokehitys tai konsultointi',
			topicOther: 'Muu',
			message: 'Viesti',
			emailOrPhone: 'Sähköposti tai puhelin',
			submit: 'Lähetä',
			successTitle: 'Viesti lähetetty',
			success: 'Kiitos yhteydenotosta. Vastaamme alle 24 työtunnin kuluessa.',
			error: 'Lähetys epäonnistui. Kirjoita osoitteeseen caye@bitdesal.com.',
			captchaError: 'Suorita roskapostin tarkistus ennen lähettämistä.',
			alternatives: 'Tai jos haluat:',
			book: 'Varaa 30 min ilmaiseksi',
			whatsapp: 'WhatsApp',
			location:
				'Elche · Valencia · Pääasiassa etänä; suunnittelu Alicanten seudulla; satunnaiset matkat muualla Espanjassa tai EU:ssa',
			consentBefore: 'Olen lukenut ',
			privacyPolicy: 'tietosuojakäytännön',
			consentAfter: ' ja hyväksyn, että käsittelette tietojani vastataksenne pyyntööni.',
			dataNotice:
				'Rekisterinpitäjä: Bitdesal S.L. (Bitdesal). Tarkoitus: vastata yhteydenottopyyntöösi. Oikeusperuste: suostumuksesi ja esisopimukselliset toimenpiteet. Vastaanottajat: Formspree, lomakkeen palveluntarjoaja (Yhdysvallat), ja Cloudflare Turnstile roskapostin tarkistukseen. Oikeudet: pääsy, oikaisu, poisto ja muut, kuten tietosuojakäytännössä selitetään.',
		},
		home: {
			...makeTranslations.fi.home,
			hero: {
				// TODO(caye): revisar traducciones
				title: 'Sinä keskityt liiketoimintaasi. Me hoidamme teknologian.',
				subtitle: 'Tekoälykonsultointia ja ohjelmistokehitystä. Kiinteä hinta, ei yllätyksiä.',
				imageAlt:
					'Kuva, joka heijastaa rauhallisuutta, jota haluamme välittää Bitdesalin asiakkaille',
				viewProjects: 'Katso projektit',
				contact: 'Ota yhteyttä',
			},
			serviceCards: {
				ia: {
					title: 'Tekoälykonsultointi yrityksille',
					description:
						'Tarjouksia käsin, muistiinpanoja paperilla tai WhatsAppissa, tapaamisia jotka unohtuvat? Tutkimme miten työskentelette ja automatisoimme sen, mikä vie tunteja.',
					priceHint: 'Alkaen 1 400 € + ALV',
					cta: 'Katso tekoälykonsultointi',
				},
				software: {
					title: 'Ohjelmistokehitys ja konsultointi',
					description:
						'Android-kehitystä, arkkitehtuuria ja laatua teknisille tiimeille. Tuotantosovelluksia sadoilletuhansille käyttäjille.',
					priceHint: '35 €/h + ALV',
					cta: 'Katso ohjelmistokehitys',
				},
			},
			stats: {
				years: { value: '20 vuotta', label: 'kokemusta ohjelmistoista' },
				downloads: { value: '100K+', label: 'latausta sovelluksissa, joita olemme johtaneet' },
				uptime: { value: '99,9 %', label: 'istuntoja ilman kaatumisia tuotannossa' },
				countries: {
					value: '5 maata',
					label: 'joissa olemme asuneet ja työskennelleet: Espanja, Sveitsi, Suomi, Yhdysvallat ja Australia',
				},
			},
			entryOffer: {
				badge: 'Kiinteä hinta, ei yllätyksiä',
				text: 'Aloitamme 350 € + ALV prosessitutkimuksella, joka vähennetään kokonaisuudessaan, jos teemme projektin yhdessä. Saat diagnoosin, ehdotetun ratkaisun ja kiinteän tarjouksen.',
				line: 'Projektit alkaen 1 400 € + ALV · Vertailuhinta: 35 €/h + ALV',
			},
			behind: {
				title: 'Kuka on taustalla',
				text: 'Olemme insinööritiimi, jolla on kokemusta viidestä maasta: Espanja, Sveitsi, Suomi, Yhdysvallat ja Australia. Perustaja Caye Ruiz on tietojenkäsittelytieteen maisteri ja on tehnyt kaksikymmentä vuotta kaikenlaisia ohjelmistoja: backendiä, front-endiä ja mobiilisovelluksia. Ramiro Santamaría yhdistää sovelluskehityksen, IT-operaatiot ja tekoälyagenttien orkestraation. Tänään autamme yrityksiä, jotka haluavat teknologian toimivan ilman turhaa monimutkaisuutta.',
			},
			whyBitdesal: {
				title: 'Miksi Bitdesal?',
				subtitle: 'Puhumme selkeästi ja pidämme sen, mistä sovimme.',
				fixedPrice: {
					title: 'Kiinteä hinta',
					description: 'Tiedät mitä maksat ennen kuin aloitamme.',
				},
				direct: {
					title: 'Suora yhteys tekijään',
					description: 'Ei välikäsiä eikä myyntikerroksia.',
				},
				independence: {
					title: 'Ei riippuvuutta',
					description: 'Jätämme koodin, dokumentaation ja koulutetun tiimin.',
				},
				ai: {
					title: 'Tekoälyä siellä missä se säästää, ei siellä missä se näyttää',
					description: 'Käytämme sitä vain, kun se poistaa toistuvaa työtä.',
				},
				modernStack: {
					title: 'Moderni stack',
					description:
						'Kotlin, KMP, Jetpack Compose ja Astro arkkitehtuurissa, jonka tiimisi omistaa luovutuksen jälkeen.',
				},
				practicalAI: {
					title: 'Käytännön tekoäly',
					description:
						'Tekoälyä sinne, missä se keventää yrityksen byrokratiaa, ja kehitykseen ilman laatutappiota.',
				},
				mentorship: {
					title: 'Mentorointi',
					description: 'Valmennus, joka jättää tiimin vahvemmaksi, ei riippuvaiseksi yhdestä konsultista.',
				},
				experience: {
					title: '20 vuotta',
					description: 'Sovelluksia, SDK:ita ja tiimejä Espanjassa, Sveitsissä ja Suomessa.',
				},
			},
			android: {
				title: 'Android, jonka voit julkaista joka kuukausi',
				description:
					'Arkkitehtuurista Play Store -rytmiin: Kotlin, Compose, testit ja CI, jotka pitävät crash-free-luvun korkealla.',
				item1: 'MVVM/MVI ja Clean Architecture',
				item2: 'Kattava testaus: JUnit, Espresso ja Compose Testing',
				item3: 'Automaattinen CI/CD GitHub Actionsilla',
			},
			ai: {
				title: 'Tekoäly, joka lyhentää matkaa speksiin',
				description:
					'Katselmus-, scaffolding- ja dokumentaatioagentit spec-driven-työnkulussa — ei vibe codingia.',
				item1: 'Agentit Claudella ja Geminillä',
				item2: 'Tekoälyavusteinen suunnittelu',
				item3: 'Prosessien automatisointi tekoälyllä',
			},
			howIWork: {
				title: 'Miten työskentelemme',
				subtitle: 'Ensin ymmärrämme. Sitten rakennamme kunnolla.',
				core: 'Diagnosointi ennen rakentamista estää teknologiaa vain nopeuttamasta tehotonta prosessia.',
				steps: {
					call: {
						title: 'Maksuton keskustelu',
						description: '30 minuuttia, jotta ymmärrämme ongelmasi ja näemme voimmeko auttaa.',
					},
					study: {
						title: 'Tutkimus',
						description: 'Käymme läpi miten työskentelette nyt ja toimitamme ratkaisun, suunnitelman ja kiinteän tarjouksen.',
					},
					build: {
						title: 'Rakentaminen',
						description: 'Kehitämme vaiheittain ja näytämme demon joka viikko, jotta näet etenemisen.',
					},
					handoff: {
						title: 'Koulutus ja tuki',
						description: 'Koulutamme tiimisi ja, jos haluat, jatkamme kuukausittaisilla tuntipaketeilla.',
					},
				},
			},
			logos: {
				title: 'Kokemusta yrityksistä kuten',
			},
			faq: {
				title: 'Usein kysytyt kysymykset',
				items: {
					duration: {
						q: 'Kuinka kauan projekti kestää?',
						a: 'Yksi konkreettinen automaatio, 2–3 viikkoa. Räätälöity työkalu, 1–3 kuukautta.',
					},
					tools: {
						q: 'Pitääkö minun vaihtaa ohjelmat, joita jo käytän?',
						a: 'Ei välttämättä. Aina kun mahdollista, kytkemme uuden siihen mitä sinulla jo on.',
					},
					worth: {
						q: 'Entä jos se ei loppujen lopuksi kannata?',
						a: 'Sanomme sen tutkimuksessa. Jos investointi ei ole järkevä, emme yritä myydä sitä.',
					},
					after: {
						q: 'Mitä tapahtuu luovutuksen jälkeen?',
						a: 'Sinulle jää koodi ja koulutus. Jos tarvitset tukea, on tuntipaketteja ilman sitoutumista.',
					},
					remote: {
						q: 'Työskentelettekö vain etänä?',
						a: 'Työskentelemme pääasiassa etänä asiakkaiden kanssa koko Espanjassa ja kansainvälisesti. Jos olet Alicanten seudulla, voimme tulla suunnittelutapaamiseen. Projektin tärkeissä vaiheissa voimme myös matkustaa satunnaisesti muualle Espanjassa tai EU:han.',
					},
				},
			},
			projects: {
				title: 'Projektit',
				subtitle: 'Valikoima asiakas- ja tuotetyöstämme',
				viewAll: 'Näytä kaikki projektit',
			},
			blog: {
				title: 'Blogi',
				subtitle: 'Uusimmat artikkelit Bitdesalilta LinkedInissä',
				viewAll: 'Näytä kaikki artikkelit',
				readOnLinkedIn: 'Lue LinkedInissä',
				readOnMedium: 'Lue koko artikkeli Mediumissa',
				posts: {
					europeanLabour: {
						title: 'Markkina, jota emme ole vielä rakentaneet: kohti aitoa eurooppalaista työmarkkinaa',
						imageAlt: 'LinkedIn-artikkelin kansikuva eurooppalaisista työmarkkinoista',
						date: '7.9.2026',
						excerpt:
							'EU-kansalainen voi asua missä tahansa jäsenmaassa, mutta työntekijän palkkaaminen toisesta maasta on yhä sokkelo. Miksi työmarkkinat jäivät kesken ja mitä rajat ylittävä kehys voisi korjata.',
					},
					cicd: {
						title: 'Opas CI/CD:n toteuttamiseen Androidissa GitHub Actionsilla',
						imageAlt: 'Infografiikka kohtuullisesta Android CI/CD -putkesta',
						date: '10.7.2026',
						excerpt:
							'Erotetaan «voimmeko mergata?» ja «voivatko testaajat asentaa?» — kolme GitHub Actions -workflowta nopeisiin PR:ään ja automaattisiin release candidate -buildiin.',
					},
					insomnia: {
						title: 'Unettomuus, tekoälyagentit ja 8 tunnin ominaisuus',
						imageAlt: 'Kehittäjä nukkuu näppäimistöllä pitkän koodausmaratonin jälkeen',
						date: '11.6.2026',
						excerpt:
							'Kielivalitsin, jonka piti viedä kaksi tuntia, venyi yön yli tekoälyn kanssa. Kolme oppituntia hyväksymiskriteereistä ja automaattisesta tarkastuksesta.',
					},
					afford: {
						title: 'Voitko maksaa tekoälyavusteisen kehityksen? Kyllä, jos teet sen järkevästi',
						imageAlt: 'Kädet avaavat tyhjää lompakkoa',
						date: '1.6.2026',
						excerpt:
							'Kaikki puhuvat tekoälyllä rakentamisesta. Harvemmat puhuvat rehellisesti siitä, mitä se oikeasti vaatii ilman budjetin tai kärsivällisyyden loppumista — ja miltä työnkulku Bitdesalilla näyttää.',
					},
					manifesto: {
						title: 'Beyond "Vibe Coding": manifesti kestävälle tekoälyinsinöörityölle',
						imageAlt: 'Darth Vader -meemi: «häiritsee minua uskosi puute»',
						date: '21.5.2026',
						excerpt:
							'Tekoäly on mahtava työkalu, mutta ilman kurinalaista menetelmää se johtaa kaaokseen. Viisi periaatetta, joilla työskentelemme Bitdesalilla.',
					},
				},
			},
		},
		projects: {
			hero: {
				title: 'Projektit',
				subtitle: 'Valikoima Bitdesalin Android- ja ohjelmistotyöstä',
			},
			filter: {
				all: 'Kaikki',
				automation: 'Tekoäly ja automaatio',
				software: 'Ohjelmisto',
				web: 'Web',
				android: 'Android',
			},
			lineLabel: {
				automation: 'Tekoäly ja automaatio',
				software: 'Ohjelmisto',
			},
			kivra: {
				name: 'Kivra Finland',
				tag: 'Android · Tuottavuus',
				updated: '2026',
				description:
					'Digitaalinen postisovellus, jota satojatuhannet suomalaiset käyttävät laskujen, kirjeiden, lippujen ja virallisten asiakirjojen turvalliseen vastaanottamiseen.',
			},
			weelPlanner: {
				name: 'Weel Planner',
				tag: 'Android · Kalenteri',
				updated: '2026',
				description:
					'Kalenterisovellus, joka muuttaa päiväohjelman yhdeksi selkeäksi kuvaksi: intuitiivinen 24 tunnin analoginen taulu näyttää koko päivän kerralla. Erityisen hyödyllinen ADHD:lle, dyskalkulialle ja aikasokeudelle — ja tuore visuaalinen tapa hallita aikaa myös neurotyypillisille.',
			},
			amarteVitalFlow: {
				name: "Am'Arte Vital Flow",
				tag: 'Web · Hyvinvointi',
				updated: '2026',
				description:
					'Sivusto amartevitalflow.com integratiiviseen hyvinvointiin Elchessä — naturopatia, Movement Flow ja työpajat; Bitdesal suunnitteli ja rakensi Astron.',
			},
			muixeranga: {
				name: "Muixeranga d'Elx",
				tag: 'Web · Kulttuuri',
				updated: '2026',
				description:
					'Eteläisimmän valencianoryhmän virallinen sivusto: kolme kieltä (ainoa englannilla), Firebase-agenda ja jatkuva kehitys Bitdesalin kanssa.',
			},
			regalosKawaii: {
				name: 'Regalos Kawaii',
				tag: 'Web · Kaupat',
				updated: '2026',
				description:
					'Affiliate-kawaii-katalogi regaloskawaii.es:ssä: Bitdesal rakensi Astron, tuotesynkronoinnin ja EmDash-toimituspaneelin.',
			},
			yossa: {
				name: 'Yössä',
				tag: 'Android · Yöelämä',
				updated: '2015',
				description:
					'Yöelämäsovellus baarien, tapahtumien ja juomatarjousten löytämiseen lähelläsi — tarjoukset aktivoituvat, kun olet tarpeeksi lähellä lunastaaksesi ne.',
			},
			viewProject: 'Näytä projekti',
			playStore: 'Näytä Google Playssa',
			kivraDetail: {
				back: 'Takaisin referensseihin ja hintoihin',
				tag: 'MOBIILISOVELLUS',
				title: 'Kivra',
				titleAccent: 'Digitaalinen posti',
				heroDescription:
					'Kivra on ilmainen mobiilisovellus, joka kokoaa laskut ja asiakirjat satojen yritysten ja viranomaisten lähettämänä yhteen turvalliseen paikkaan.',
				website: 'Vieraile verkkosivulla',
				playStore: 'Näytä Google Playssa',
				case: {
					challenge: 'Haaste',
					role: 'Bitdesalin rooli',
					result: 'Tulos',
					testimonial: 'Suositus',
					challengeText:
						'Virallisen postin ja laskujen digitalisointi sadoilletuhansille ihmisille Suomessa, pankkitason turvallisuudella ja vakailla kuukausijulkaisuilla.',
					roleText:
						'Caye johti Kivra Suomen Android-kehitystä seitsemän vuotta, 2019–2025, Lead Android Developerina. Bitdesal jatkaa tuotetta tänään.',
					resultText:
						'Yli 100 000 latausta, 4,3★ Play Storessa, yli 99,9 % istunnoista ilman kaatumisia ja kuukausijulkaisut seitsemän vuoden ajan.',
					nextCase: 'Seuraava tapaus →',
				},
				metrics: {
					users: '100K+',
					usersLabel: 'Aktiivista käyttäjää',
					rating: '4,3★',
					ratingLabel: 'Play Store -arvio',
					reviews: '5,1K+',
					reviewsLabel: 'Arviota Play Storessa',
					years: '7+',
					yearsLabel: 'Vuotta tuotannossa',
				},
				screensTitle: 'Esimerkkinäyttöjä sovelluksesta',
				screens: {
					login: 'Kirjautuminen',
					home: 'Etusivu',
					invoices: 'Laskut',
					documents: 'Omat asiakirjat',
					shared: 'Jaettu postilaatikko',
				},
				featuresTitle: 'Mitä sovellus sisältää',
				features: {
					mailbox: {
						title: 'Digitaalinen postilaatikko',
						description: 'Vastaanota kirjeitä, laskuja ja lippuja digitaalisena postina varmennetuilta lähettäjiltä.',
					},
					invoices: {
						title: 'Laskut ja maksut',
						description: 'Tarkastele ja maksa laskuja verkkopankkitunnuksilla heti tai eräpäivänä.',
					},
					documents: {
						title: 'Omat asiakirjat',
						description: 'Lataa, järjestä ja arkistoi tärkeitä asiakirjoja yhteen paikkaan.',
					},
					categories: {
						title: 'Kategoriat',
						description: 'Lajittele ja löydä asiakirjat aiheittain: matkat, konsertit, muutot ja muut.',
					},
					shared: {
						title: 'Jaettu käyttö',
						description: 'Jaa postilaatikon käyttöoikeus toiselle luotetulle Kivra-käyttäjälle.',
					},
					notifications: {
						title: 'Ilmoitukset',
						description: 'Hälytykset uudesta postista ja lähestyvistä eräpäivistä.',
					},
				},
				playSection: {
					title: 'Julkaistu Google Play Storessa',
					description:
						'Saatavilla Androidille vahvalla tunnistautumisella, varmennetuilla lähettäjillä ja yksityisyyteen keskittyen — ei roskapostia, vain sinulle tarkoitettu posti.',
					categoryLabel: 'Kategoria',
					category: 'Tuottavuus',
					updatedLabel: 'Päivitetty',
					updated: '2026',
					companyLabel: 'Yritys',
					company: 'Kivra Oy',
					countryLabel: 'Maa',
					country: 'Suomi / Ruotsi',
				},
				cta: {
					title: 'Projekti toimitettu.',
					titleAccent: 'Valmis tuotantoon.',
					subtitle:
						'Bitdesal osallistui kehitykseen alusta ylläpitoon seitsemän vuoden ajan tuotteessa, jota satoja tuhansia suomalaisia käyttää.',
					button: 'Tee yhteistyötä kanssamme',
				},
				copyright: '© 2026 Bitdesal. Kaikki oikeudet pidätetään.',
			},
			weelPlannerDetail: {
				back: 'Takaisin referensseihin ja hintoihin',
				tag: 'MOBIILISOVELLUS',
				title: 'Weel Planner',
				titleAccent: 'ADHD-kalenteri',
				heroDescription:
					'Weel Planner näyttää koko päivän 24 tunnin taululla ruudukon sijaan. Jokainen tapahtuma vie oikean osuutensa ympyrästä, viisari kertoo nyt-hetken ja keskellä lasketaan aikaa seuraavaan — tehty ADHD:lle, aikasokeudelle ja dyskalkulialle, hyödyllinen kaikille, jotka haluavat nähdä ajan yhdellä silmäyksellä.',
				website: 'Vieraile weelplanner.app',
				playStore: 'Näytä Google Playssa',
				case: {
					challenge: 'Haaste',
					role: 'Bitdesalin rooli',
					result: 'Tulos',
					challengeText:
						'Toimittaa Weel Androidille versiona 1 Google Playhin — 24 h taulu, viikko- ja kuukausinäkymät, kaksi kalenterirengasta ja puhelimen Google-kalenterit — sama suhteellisen ajan selkeys kuin iPhone-sovelluksessa.',
					roleText:
						'Bitdesal kehitti ja julkaisi Weel Plannerin Android-version 1 Executive Functioning Oy:lle: sovellusarkkitehtuuri, laitekalenterien integraatio ja Play Store -julkaisu.',
					resultText:
						'Weel Planner Google Playssa marraskuusta 2026: päivä-, viikko- ja kuukausinäkymät, sisä- ja ulkorengas, teema- ja muotoasetukset sekä englanti, saksa ja espanja Androidilla.',
				},
				metrics: {
					hours: '24 h',
					hoursLabel: 'Koko päivä yhdellä taululla',
					rating: '4,4★',
					ratingLabel: 'App Store -arvio (USA)',
					languages: '3',
					languagesLabel: 'Kieltä Androidilla',
					launch: '2026',
					launchLabel: 'Julkaisu Google Playssa',
				},
				screensTitle: 'Sovelluksen näytöt',
				screens: {
					day: 'Päivänäkymä',
					week: 'Viikkonäkymä',
					month: 'Kuukausinäkymä',
					timezone: 'Aikavyöhykkeet',
					event: 'Uusi tapahtuma',
				},
				featuresTitle: 'Mitä sisältää',
				features: {
					dial: {
						title: '24 tunnin taulu',
						description:
							'Koko päivä yhdessä ympyrässä: värikoodatut tapahtumat, nyt-viisari ja aika seuraavaan ilman päässälaskua.',
					},
					rings: {
						title: 'Kaksi kalenterirengasta',
						description:
							'Omat kalenterit ulommassa renkaassa, muiden sisimmässä — piilota mitä et tarvitse.',
					},
					views: {
						title: 'Viikko ja kuukausi',
						description:
							'Jokainen päivä pienenä tauluna ja tapahtumalista alla — loitonna kuvaa säilyttäen suhteellinen aika.',
					},
					calendars: {
						title: 'Google-kalenterisi',
						description:
							'Näyttää puhelimessa jo olevat kalenterit; ei siirtoa eikä erillistä Weel-tiliä.',
					},
					customize: {
						title: 'Säädä itsellesi',
						description:
							'Aikamuoto, vaalea tai tumma teema, taulun suunta ja matka-aika — miten sinä luet aikaa.',
					},
					privacy: {
						title: 'Ei Weel-tiliä',
						description:
							'Tapahtumat pysyvät laitteella ja kalenteripalvelussasi; Weel ei tallenna ohjelmaasi.',
					},
				},
				playSection: {
					title: 'Google Playssa',
					description:
						'Android-version 1:ssä on toistaiseksi vähemmän toimintoja kuin iPhonessa; lisää tulee julkaisuittain. Ilmainen lataus; Weel Pro laajentaa kalentereita ja toistuvia tapahtumia 7 päivän kokeilulla.',
					categoryLabel: 'Kategoria',
					category: 'Tuottavuus',
					updatedLabel: 'Julkaistu',
					updated: 'marras 2026',
					companyLabel: 'Yritys',
					company: 'Executive Functioning Oy',
					countryLabel: 'Maa',
					country: 'Suomi',
				},
				cta: {
					title: 'Puhutaanko projektistasi?',
					subtitle:
						'Jos viimeistelet Androidia kalentereilla, käyttöoikeuksilla ja vaativalla UX:llä, kerro 30 minuutissa ja katsotaan sopiiko yhteistyö.',
					button: 'Varaa 30 min ilmaiseksi',
				},
				copyright: 'Weel Planner on Executive Functioning Oy:n tuotemerkki. © 2026 Bitdesal.',
			},
			regalosKawaiiDetail: {
				back: 'Takaisin referensseihin ja hintoihin',
				tag: 'WEB · KAUPAT',
				title: 'Regalos Kawaii',
				titleAccent: 'Ihania lahjaideoita',
				heroDescription:
					'Regalos Kawaii (regaloskawaii.es) on espanjankielinen toimituksellinen katalogi, joka kokoaa kawaii-lahjaideoita AliExpressistä ja Amazonista yhteen paikkaan. Mukana squishyt, pehmot, paperitarvikkeet, muoti, koti, gaming ja muuta; selaus kategorioittain, hintaluokittain (alle 10 €, 10–20 €, 20–40 €), hahmoittain ja kokoelmittain.',
				website: 'Vieraile regaloskawaii.es',
				case: {
					challenge: 'Haaste',
					role: 'Bitdesalin rooli',
					result: 'Tulos',
					challengeText:
						'Rakentaa miellyttävästi selattava ja ylläpidettävä katalogi ilman omaa kauppaa: tuonti ja päivitys (hinnat, kuvat), toimituksellinen kurointi ja selkeät affiliate-linkit.',
					roleText:
						'Sivuston suunnittelu, Astro-frontend, EmDash-integraatio buildissa, automatisoidut tuonti- ja päivitysputket ja julkaisu Cloudflare Pagesiin. EmDashin kautta projektitiimi päättää julkaisuista ja taksonomioista.',
					resultText:
						'Yli 200 julkaistua tuotetta, virallinen / geneerinen / epävirallinen -merkinnät ja osto aina ulkoisessa kaupassa. Osa linkeistä on affiliate-linkkejä (ml. Amazon Associates) ilman lisäkustannuksia kävijälle.',
					contactPrompt: 'Sivuston yhteys ehdotuksia varten:',
					contactEmail: 'hola@regaloskawaii.es',
				},
				metrics: {
					products: '217+',
					productsLabel: 'Indeksoituja tuotteita',
					collections: '5',
					collectionsLabel: 'Toimitukselliset kokoelmat',
					taxonomies: '4',
					taxonomiesLabel: 'Selausulottuvuudet',
					year: '2026',
					yearLabel: 'Tuotannossa',
				},
				screensTitle: 'Kierros sivustolla',
				screens: {
					home: 'Etusivu',
					collections: 'Kokoelmat',
					categories: 'Kategoriat',
					characters: 'Hahmot',
					stores: 'Kaupat',
					brands: 'Brändit',
					emdashProducts: 'EmDash · Tuotteet',
					emdashCollections: 'EmDash · Kokoelmat',
				},
				featuresTitle: 'Mitä sivusto sisältää',
				features: {
					catalog: {
						title: 'Tuotesivut',
						description: 'Synkronoidut hinnat ja kuvat, virallinen / geneerinen / epävirallinen -merkintä ja linkki ulkoiseen kauppaan.',
					},
					collections: {
						title: 'Kuratoidut kokoelmat',
						description: 'Hinta-, trendi- ja teemalistat; toimitusprosessi tukee säännöllistä katalogin tarkistusta.',
					},
					taxonomy: {
						title: 'Taksonomiat',
						description: 'Kategoria-, brändi-, hahmo- ja kauppa-akselit katalogin rajaukseen ilman pelkkää globaalihakua.',
					},
					search: {
						title: 'Haku ja suodattimet',
						description: 'Yläpalkin haku ja facet-suodattimet kataloginäkymissä.',
					},
					emdash: {
						title: 'EmDash-hallinta',
						description: 'CMS, jolla projektitiimi hallitsee tuotteita, kokoelmia ja taksonomioita ennen kutakin buildia.',
					},
					static: {
						title: 'Staattinen sivusto',
						description: 'Staattinen generointi Astrolla Cloudflare Pagesissa; sisältö versionhallinnassa CI:ssä.',
					},
				},
				playSection: {
					title: 'Tuotannossa EmDashin kanssa',
					description:
						'Jokainen julkaisu hakee EmDash-snapshotin Astro-buildiin; API-tunnuksia ei välitetä selaimeen.',
					categoryLabel: 'Tyyppi',
					category: 'Web · affiliate-kaupat',
					updatedLabel: 'Päivitetty',
					updated: '2026',
					companyLabel: 'Kehitys',
					company: 'Bitdesal',
					countryLabel: 'Markkina',
					country: 'Espanja',
				},
				cta: {
					title: 'Tarvitsetko toimituksellisen katalogin?',
					titleAccent: '',
					subtitle: 'Jos haluat staattisen sivuston CMS:llä ja taksonomioilla, kerro 30 minuutissa ja katsotaan sopivuus.',
					button: 'Varaa 30 min ilmaiseksi',
				},
				copyright: '© 2026 Bitdesal. Kaikki oikeudet pidätetään.',
			},
			muixerangaDetail: {
				back: 'Takaisin referensseihin ja hintoihin',
				tag: 'WEB · KULTTUURI',
				title: "Muixeranga d'Elx",
				titleAccent: 'Pinya myös verkossa',
				heroDescription:
					'Muixeranga d\'Elx on eteläisin ihmistorniryhmä Valencian maassa — noin viisikymmentä ihmistä vauvoista eläkeläisiin, harjoitukset CEIP Clara Campoamorilla ja esiintymiset Elchen kaduilla. Sivusto ei ollut vain netissä olemista: työkalu perinteen selittämiseen, uusien jäsenten houkuttelemiseen ja vakavan kuvan rakentamiseen viranomaisille ja sponsorille.',
				website: 'Vieraile muixerangadelx.com',
				case: {
					challenge: 'Haaste',
					role: 'Mitä sivusto on',
					result: 'Tulos',
					build: 'Miten se on tehty',
					roadmap: 'Mitä seuraavaksi',
					challengeText:
						'Kun ryhmä tilasi sivuston Bitdesalilta, tavoite oli enemmän kuin URL. Pitää selittää muixeranga täysin uusille, helpottaa tuloa kokeilemaan harjoituksiin ja näyttää uskottavalta lähinnä espanjankielisessä, matkailukaupungissa.',
					roleText:
						'muixerangadelx.com on virallinen kolmikielinen sivusto (valencia, espanja, englanti). Omia sivustoja omaavien joukossa se on harvinainen: kolmestatoista listan ryhmästä vain yhdellä muulla on espanja eikä kenelläkään englanti. Mukana etusivu tunnuslauseella, tulevat tapahtumat ja video; historia; suodatettava agenda tapahtumakohtaisin tietoineen; ensimmäisen persoonan blogikronikat; liity-sivu UKK:lla; yhteystiedot luokitellulla lomakkeella; ladattavat tiedostot. Visuaalinen ilme Elchen vaakunasta — punainen, keltainen, laivastonsininen — keltainen kuvasuodatin ja layout mobiiliin ja työpöytään.',
					resultText:
						'Lokakuussa 2026 auditointi verrasi sivustoa Federació:n 25 ryhmään työpöydällä ja mobiilissa. Jo kuuden parhaan joukossa maailmassa, mutta ennen kaikkea perinteestä jo tietäville. Sen jälkeen painopiste kävijöiden muuttamiseen jäseniksi: liity-linkit, yksinkertaisempi lomake, ei menneitä tapahtumia etusivulla, SEO-otsikkorakenne ja historian parannukset — päätökset yhdessä ryhmän kanssa.',
					buildText:
						'Rakennettu Arolla kevyiksi ja nopeiksi sivuiksi — tärkeää kun liikenne tulee puhelimesta esiintymisen tai WhatsApp-linkin jälkeen. Agendatapahtumat Firebasestä, jotta ryhmä lisää harjoituksia ilman koodimuutoksia. Bitdesal pitää projektia elävänä: auditointi tuotti 32 parannusta vaikutuksen ja vaivan mukaan järjestettynä.',
					roadmapText:
						'Tulossa Tabala — oma Kotlin/Ktor/SQLite-backend, osa Kotlin Multiplatform -kokonaisuutta, hosting alle 5 €/kk. Kirjautuminen Firebaseen, vain kutsulla. Tabala yhdistää jäsenet, tapahtumat, hahmot, keikat, inventaarion ja dokumentit; hallintasovellus muokkaukseen, Astro vain julkiseen. Tietosuoja suunnittelussa: ei kuvia ilman lupaa, ei alaikäisiä, ei sisäisiä summia. Työn alla: muixerangan ja hahmojen sivut, keikkavaraukset, sponsorointi ja täydet käännökset tapahtumille.',
					contactPrompt: 'Ryhmän yhteystiedot:',
					contactEmail: 'contacte@muixerangadelx.com',
				},
				metrics: {
					languages: '3',
					languagesLabel: 'VA · ES · EN (ainoa englannilla)',
					members: '~50',
					membersLabel: 'Ihmistä pinyassa',
					improvements: '32',
					improvementsLabel: 'Parannusta auditoinnin jälkeen',
					year: 'Top 4',
					yearLabel: 'Parhaiden muixeranga-sivujen joukossa',
				},
				screensTitle: 'Kierros sivustolla',
				screens: {
					home: 'Etusivu',
					history: 'Historiamme',
					agenda: 'Agenda',
					blog: 'Blogi',
					join: 'Liity mukaan',
					contact: 'Yhteystiedot',
					docs: 'Ladattavat',
				},
				featuresTitle: 'Mitä sivusto sisältää',
				features: {
					home: {
						title: 'Etusivu',
						description: 'Tunnuslause, tulevat tapahtumat ja video — tyypillinen sisääntulo WhatsAppista tai esiintymisestä.',
					},
					history: {
						title: 'Historiamme',
						description: 'Kuka he ovat ja mitä muixeranga on vierailijalle ilman taustaa.',
					},
					agenda: {
						title: 'Agenda',
						description: 'Kalenteri harjoituksille, esiintymisille ja muulle; aika ja paikka (Firebase).',
					},
					blog: {
						title: 'Blogi',
						description: 'Ensimmäisen persoonan kronikat — sisältöä, jota jaetaan eniten.',
					},
					join: {
						title: 'Liity mukaan',
						description: 'Rekrytointi UKK:lla ja linkit «tutustu» / «tule kokeilemaan» -painikkeista.',
					},
					i18n: {
						title: 'Kolme kieltä',
						description: 'Valencia, espanja ja englanti — välttämätön Elchessä ja poikkeuksellinen muihin ryhmiin verrattuna.',
					},
				},
				playSection: {
					title: 'Stack ja yhteystiedot',
					description:
						'Staattinen Astro-sivusto; elävä agenda Firebasessa. Yhteydenotto ja dokumentaatio perheille ja arkistoitu lehdistö.',
					categoryLabel: 'Stack',
					category: 'Astro · Firebase',
					updatedLabel: 'Kehitys',
					updated: '2026 (auditointi + Tabala)',
					companyLabel: 'Kehitys',
					company: 'Bitdesal',
					countryLabel: 'Asiakas',
					country: "Muixeranga d'Elx · Elche",
				},
				cta: {
					title: 'Tarvitsetko sivuston organisaatiollesi?',
					titleAccent: '',
					subtitle:
						'Bitdesalille tämä on toinen muixeranga: jokainen osa kantaa seuraavaa. Jos lähestymistapa sopii, kerro 30 minuutissa.',
					button: 'Varaa 30 min ilmaiseksi',
				},
				copyright: '© 2026 Bitdesal. Kaikki oikeudet pidätetään.',
			},
			amarteVitalFlowDetail: {
				back: 'Takaisin referensseihin ja hintoihin',
				tag: 'WEB · HYVINVOINTI',
				title: "Am'Arte Vital Flow",
				titleAccent: 'Asu kehossasi uudelleen',
				heroDescription:
					"Am'Arte Vital Flow on Alizen käytäntö Elchessä: naturopatia, tietoinen liike ja hyvinvointityöpajat. Sivusto esittelee kolme polkua — ymmärtää, kokea ja ilmaista — ja helpottaa ensiyhteyttä rauhallisella sävyllä.",
				website: 'Vieraile amartevitalflow.com',
				case: {
					challenge: 'Haaste',
					role: 'Bitdesalin rooli',
					result: 'Tulos',
					challengeText:
						'Käytännölle tarvittiin verkko-olemus, joka tuntuu integratiiviselta tuelta — ei kliiniseltä listaukselta eikä geneeriseltä «wellness»-pohjalta — vaan sivusto, joka auttaa varaamaan, ymmärtämään naturopatian, Movement Flow’n ja työpajat sekä luottamaan ennen ensitapaamista.',
					roleText:
						'Bitdesal suunnitteli ja rakensi amartevitalflow.comin Astroilla: monisivuinen rakenne (etusivu, naturopatia, liike, työpajat, kauppa ja yhteystiedot), terrakotta–salvia–kerma-paletti, serif- ja sans-fontit, testimoniaalikaruselli, toimitukselliset tekstit tavoista ja kehosta, mobiilinavigaatio laajennettavilla palvelukorteilla, juridiset sivut ja SEO-metatiedot.',
					resultText:
						'Tuotannossa oleva sivusto, jossa kolme palvelulinjaa, asiakastarinoita, selkeät yhteystiedot (sähköposti, puhelin ja Elche) sekä layout mobiiliin ja työpöytään.',
					contactPrompt: 'Käytännön yhteystiedot:',
					contactEmail: 'info.amartevitalflow@gmail.com',
				},
				metrics: {
					services: '3',
					servicesLabel: 'Polkua · ymmärtää, kokea, ilmaista',
					pages: '6+',
					pagesLabel: 'Pääpalvelusivut',
					city: 'Elche',
					cityLabel: 'Alicante · lähipalvelu',
					year: '2026',
					yearLabel: 'Tuotannossa',
				},
				screensTitle: 'Kierros sivustolla',
				screens: {
					home: 'Etusivu',
					naturopathy: 'Naturopatia',
					movement: 'Movement Flow',
					workshops: 'Työpajat ja luennot',
					shop: 'Kauppa',
					contact: 'Tietoa minusta ja yhteystiedot',
				},
				featuresTitle: 'Mitä sivusto sisältää',
				features: {
					home: {
						title: 'Integratiivinen etusivu',
						description:
							'Hero kolmella polulla, kehollisen hyvinvoinnin viesti ja yhteydenotto; tunnelmakuva työpöytänäkymässä.',
					},
					naturopathy: {
						title: 'Naturopatia',
						description:
							'Oma sivu yksilölliselle seuralle: tavat, fitoterapia, aromaterapia ja täydenteet kokonaisvaltaisesta näkökulmasta.',
					},
					movement: {
						title: 'Movement Flow',
						description:
							'Tietoisen liikkeen sessiot — liikkuvuus, voima, hengitys ja kehon luottamus — samalla rauhallisella äänellä.',
					},
					workshops: {
						title: 'Työpajat ja luennot',
						description:
							'Oppimistapahtumat ruuasta, kasveista, aromaterapiasta, liikkeestä ja luovasta ilmaisusta arteterapian hengessä.',
					},
					shop: {
						title: 'Kauppa',
						description: 'Tila tuotteille tai materiaaleille, jotka täydentävät seurantaa, sama visuaalinen ilme.',
					},
					testimonials: {
						title: 'Suositukset',
						description:
							'Karuselli aidoista kokemuksista konsultaatioista, Flow’sta ja työpajoista — sosiaalista todistetta ilman täytettä etusivulla.',
					},
				},
				playSection: {
					title: 'Stack ja yhteystiedot',
					description:
						'Staattinen Astro-sivusto web-fonteilla ja kevyellä julkaisulla; yhteystiedot alatunnisteessa ja omalla sivulla.',
					categoryLabel: 'Tyyppi',
					category: 'Web · integratiivinen hyvinvointi',
					updatedLabel: 'Julkaistu',
					updated: '2026',
					companyLabel: 'Kehitys',
					company: 'Bitdesal',
					countryLabel: 'Asiakas',
					country: "Am'Arte Vital Flow · Elche",
				},
				cta: {
					title: 'Tarvitsetko sivuston käytännöllesi?',
					titleAccent: '',
					subtitle:
						'Jos tarvitset uskottavan sivun, joka selittää menetelmäsi ja muuttaa kävijät keskusteluiksi, kerro 30 minuutissa.',
					button: 'Varaa 30 min ilmaiseksi',
				},
				copyright: '© 2026 Bitdesal. Kaikki oikeudet pidätetään.',
			},
			yossaDetail: {
				back: 'Takaisin referensseihin ja hintoihin',
				tag: 'MOBIILISOVELLUS',
				title: 'Yössä',
				titleAccent: 'Opas yöhön',
				heroDescription:
					'Yöelämäsovellus baarien, konserttien ja erityistapahtumien löytämiseen lähelläsi — juomatarjoukset aktivoituvat, kun olet tarpeeksi lähellä käyttääksesi ne.',
				discontinued:
					'Sovellus ei ole enää saatavilla Google Playssa. Tämä sivu säilyttää tuotteen case studyna.',
				metrics: {
					rating: '4★',
					ratingLabel: 'Play Store -arvio',
					city: 'Helsinki',
					cityLabel: 'Julkaisumarkkina',
					offers: 'GPS',
					offersLabel: 'Läheisyystarjoukset',
					platform: 'Android',
					platformLabel: 'Alusta',
				},
				screensTitle: 'Esimerkkinäyttöjä sovelluksesta',
				screens: {
					onboarding: 'Tervetuloa',
					timeline: 'Timeline',
					filters: 'Suodattimet',
					offer: 'Tarjoukset',
					map: 'Paikkakartta',
				},
				featuresTitle: 'Mitä sovellus sisälsi',
				features: {
					nearby: {
						title: 'Lähellä olevat baarit',
						description: 'Lista ja kartta paikoista ympärilläsi etäisyydellä ja tilalla.',
					},
					events: {
						title: 'Tapahtumat ja konsertit',
						description: 'Bileet, DJ-setit ja erikoistapahtumat timelinessä.',
					},
					offers: {
						title: 'Juomatarjoukset',
						description: 'Baarien kampanjat tarjousfeedissä.',
					},
					proximity: {
						title: 'Läheisyysaktivointi',
						description: 'Tarjous avautuu, kun olet tarpeeksi lähellä paikkaa.',
					},
					filters: {
						title: 'Suodattimet',
						description: 'Suodata musiikkigenren ja illan tyypin mukaan.',
					},
					timeline: {
						title: 'Yhtenäinen timeline',
						description: 'Tarjoukset, tapahtumat ja uutiset yhdessä feedissä.',
					},
				},
				playSection: {
					title: 'Tuotteen perintö',
					description:
						'Julkaistu Helsingissä yhdistämään yöelämä ja lähellä olevat käyttäjät. Tarjoukset ja tapahtumat timelinessä ja kartalla, lunastus sidottu sijaintiin.',
					categoryLabel: 'Kategoria',
					category: 'Viihde',
					updatedLabel: 'Päivitetty',
					updated: '2015',
					companyLabel: 'Yritys',
					company: 'Sankarimedia Oy',
					countryLabel: 'Maa',
					country: 'Suomi',
				},
				cta: {
					title: 'Yöelämätuote,',
					titleAccent: 'rakennettu arkeen.',
					subtitle:
						'Bitdesal auttoi muotoilemaan Android-kokemuksen paikkojen, tapahtumien ja sijaintiperusteisten tarjousten löytämiseen Helsingissä.',
					button: 'Tee yhteistyötä kanssamme',
				},
				copyright: '© 2026 Bitdesal. Kaikki oikeudet pidätetään.',
			},
		},
		notFound: {
			code: '404',
			title: 'Sivua ei löytynyt',
			description: 'Pahoittelemme, etsimääsi sivua ei ole tai se on siirretty.',
			home: 'Etusivulle',
			back: 'Takaisin',
		},
		cta: {
			title: 'Tehdään yhteistyötä',
			subtitle:
				'Jos etsit kansainvälistä kokemusta, teknistä laatua ja mitattavia tuloksia, keskustellaan projektistasi',
			button: 'Varaa maksuton konsultaatio',
			ia: {
				title: 'Mikä tehtävä vie eniten tunteja joka viikko?',
				subtitle: 'Kerro se 30 minuutissa, niin sanomme voidaanko se automatisoida ja mitä se maksaisi.',
				button: 'Varaa 30 min ilmaiseksi',
			},
			software: {
				title: 'Tarvitsetko vahvistusta tiimiin tai kehityksen maaliin?',
				subtitle: 'Puhutaan.',
				button: 'Varaa 30 min ilmaiseksi',
			},
		},
		iaPage: {
			hero: {
				badge: 'Tekoälykonsultointi yrityksille',
				title: 'Lopeta tuntien hukkaaminen paperityöhön',
				subtitle:
					'Automatisoimme yrityksesi prosessit tekoälyllä: tarjoukset, tapaamiset, työselosteet, tilaukset tai laskut. Tiedät tarkan hinnan ennen kuin aloitamme.',
			},
			painPoints: {
				title: 'Kuulostaako tutulta?',
				closing: 'Jos tunnistit itsesi jossakin, yrityksesi voi voittaa tunteja joka viikko.',
				items: {
					budgets: {
						problem: 'Teen tarjoukset käsin tai Excelissä, illalla',
						solution: 'Luomme ne minuuteissa puhelimesta, hinnoillasi ja muodollasi.',
					},
					orders: {
						problem: 'Kirjaan tilaukset vihkoon tai WhatsAppiin',
						solution: 'Kaikki tallentuu yhteen paikkaan, ja löydät sen kun tarvitset.',
					},
					appointments: {
						problem: 'Unohdan tapaamisia enkä soita takaisin',
						solution: 'Kalenteri automaattisilla muistutuksilla ja hälytys jokaisesta vastaamattomasta puhelusta.',
					},
					quotes: {
						problem: 'Lähetän tarjouksia enkä tiedä kuka on vastannut',
						solution: 'Automaattinen seuranta: järjestelmä muistuttaa heitä ja ilmoittaa sinulle.',
					},
					forms: {
						problem: 'Työselosteet tulevat paperilla, tai eivät tule',
						solution: 'Seloste täytetään puhelimessa, kuvineen ja allekirjoituksineen, ja menee suoraan toimistoon.',
					},
					copy: {
						problem: 'Kopioin samat tiedot ohjelmasta toiseen',
						solution: 'Kytkemme työkalusi niin, että tiedot siirtyvät itsestään.',
					},
					docs: {
						problem: 'Tarkistan lähetteet, laskut ja asiakirjat yksi kerrallaan',
						solution: 'Tekoäly lukee ne, poimii tiedot ja kertoo mikä on tärkeää.',
					},
				},
			},
			pricingSummary: {
				title: 'Suuntaa antavat hinnat',
				study: 'Prosessitutkimus — 350 € + ALV (525 € + ALV, jos osastoja tai järjestelmiä on useita). 100 % hyvitetään, jos tilaat toteutuksen seuraavien 30 päivän aikana.',
				express: 'Pika-automaatio — 1 400–2 250 € + ALV · 2–3 viikkoa.',
				custom: 'Räätälöity työkalu — alkaen 3 500 € + ALV.',
				support: 'Tuki — alkaen 175 €/kk + ALV, ilman sitoutumista.',
				details: 'Katso hinnat tarkemmin',
			},
			faq: {
				security: {
					q: 'Onko turvallista käyttää tekoälyä yritykseni tiedoilla?',
					a: 'Valitsemme GDPR:n mukaisia työkaluja ja kerromme minne tietosi menevät ennen kuin aloitamme.',
				},
				tech: {
					q: 'Pitääkö minun osata tietotekniikkaa?',
					a: 'Ei. Sopeudumme siihen mitä jo käytätte, jotta muutos jää pieneksi, ja opetamme uuden askel askeleelta.',
				},
			},
			...iaPageExtraFi,
		},
		consultoriaPage: {
			hero: {
				title: consultoriaPageExpandedFi.hero.title,
				subtitle:
					'Android-kehitystä, arkkitehtuuria ja koodin laatua. Selkeät speksit, automaattiset testit ja viikoittainen toimitus.',
				kivraCase: 'Katso Kivra-tapaus',
			},
			services: {
				title: 'Palvelut',
				android: {
					title: 'Android-kehitys',
					description: 'Kotlin, Jetpack Compose, KMP. Tuotantosovelluksia ensimmäisestä versiosta ylläpitoon.',
				},
				architecture: {
					title: 'Arkkitehtuuri ja laatu',
					description: 'Clean Architecture, koodikatselmukset, automaattiset testit, CI/CD.',
				},
				ai: {
					title: 'Tekoälyavusteinen insinöörityö',
					description: 'Spesifikaatio-, scaffolding-, katselmus- ja dokumentaatiotyönkulut tekoälyllä, laatua menettämättä.',
				},
				mentoring: {
					title: 'Mentorointi ja tiimit',
					description: 'Teknistä tukea, joka jättää tiimin vahvemmaksi, ei riippuvaiseksi.',
				},
			},
			kivraHighlight: {
				title: 'Kivra Suomi -tapaus',
				text: 'Caye johti Kivra Suomen Android-kehitystä 2019–2025. Bitdesal jatkaa tuotetta tänään.',
				stats: '100K+ latausta · 4,3★ · 5,1K arviota · 7 vuotta tuotannossa · 99,9 % ilman kaatumisia',
				cta: 'Katso tapaus',
			},
			pricing: {
				title: 'Toimintatavat ja hinta',
				hourly: 'Tuntihinta: 35 €/h + ALV',
				bundles: 'Kuukausipaketit: 175 € / 350 € / 700 € + ALV (5/10/20 h).',
				fixed: 'Kiinteähintainen projekti spesifikaation jälkeen.',
				international:
					'Kansainväliset yritykset: 50 €/h (EU; asiakas hoitaa ALV:n) · 75 €/h (EU:n ulkopuolella).',
				details: 'Katso hinnat',
			},
		},
		about: {
			pageTitle: 'Tietoa meistä',
			hero: {
				role: 'Caye Ruiz · Bitdesalin perustaja',
			},
			stats: {
				line: 'Tietojenkäsittelytieteen maisteri · 20 vuotta · backend, front-end ja mobiili · yli 30 koulutettua kehittäjää · 5 maata',
			},
			company: {
				p1: 'Bitdesal syntyi yksinkertaisesta ajatuksesta: hyvä insinöörityö ei saisi olla vain suurten yritysten etuoikeus.',
				p2: 'Aloitimme kehittämällä ohjelmistoja ja kouluttamalla kehitystiimejä. Matkan varrella huomasimme saman asian yhä uudelleen: yrityksiä, jotka osaavat työnsä ja joilla on hyviä asiakkaita, mutta jotka menettävät joka viikko tunteja käsin tehtyihin tarjouksiin, edestakaisin kulkeviin papereihin ja tehtäviin, joita kenenkään ei pitäisi tehdä kahdesti. Tahdosta ei ole puutetta. Puuttuu joku, joka ymmärtää, miten ne toimivat, ja tarjoaa juuri niille sopivan ratkaisun hintaan, joka on niille realistinen.',
				p3: 'Siksi olemme olemassa: karsimme byrokratiaa ja palautamme sen ajan siihen, mikä todella kasvattaa liiketoimintaa.',
				p4: 'Olemme koulutukseltamme tietotekniikan insinöörejä (ylempi korkeakoulututkinto), ja lähestymme jokaista projektia insinööriongelmana: ensin ymmärrämme prosessin, sitten suunnittelemme ratkaisun ja vasta sen jälkeen rakennamme sen, testattuna ja dokumentoituna niin, että tiimisi pystyy jatkamaan siitä.',
				p5: 'Tekoäly on yksi työkaluistamme, ja erittäin tehokas sellainen, mutta se ei ole itsetarkoitus. Tarkoitus on, että yrityksesi toimii paremmin.',
			},
			bio: {
				name: 'Caye Ruiz',
				title: 'Perustaja',
			},
			profiles: {
				linkedin: 'LinkedIn',
				github: 'GitHub',
				website: 'Verkkosivu',
				shakers: 'Shakers',
			},
			team: {
				title: 'Tiimi',
				cayeBio:
					'Tietojenkäsittelytieteen maisteri, Universidad Alfonso X el Sabio. Caye on tehnyt ohjelmistoja 20 vuotta Espanjassa, Sveitsissä ja Suomessa backendistä front-endiin ja mobiiliin, ja perusti Bitdesalin vuonna 2025.',
				ramiro: {
					name: 'Ramiro Santamaría',
					title: 'Tekoälyautomaatio ja IT',
					// TODO(caye): confirmar redacción con Ramiro
					bio: 'Tietotekniikan ammattilainen, jolla on kokemusta Espanjassa, Yhdysvalloissa ja Australiassa mobiili- ja web-sovelluskehityksestä sekä IT- ja verkkoturvallisuusoperaatioista. Hän on erikoistunut tekoälyagenttien orkestraatioon.',
				},
			},
			ramiro: {
				journey: {
					title: 'Ramiron työkokemus',
					aiAgents: {
						role: 'Tekoälyagenttien orkestraattori',
						company: 'Freelance',
						location: '',
						dates: '2026 – nykyinen',
						item1:
							'Suunnittelee moniagenttijärjestelmiä ja IT-toimintojen automatisointityönkulkuja asiakkaille.',
					},
					ininin: {
						role: 'IT-operaatiot ja tietoturva',
						company: 'INININ Group',
						location: '',
						dates: '2021 – nykyinen',
						item1:
							'Hallinnoi Microsoft 365 -ympäristöä, laitteita, verkkoa, toisen tason tukea ja ERP-käyttöönottoja Espanjassa, Yhdysvalloissa, Latinalaisessa Amerikassa ja Aasiassa.',
						item2: 'Kehittää AL-laajennuksia Microsoft Dynamics 365 Business Centraliin.',
					},
					mobileFreelance: {
						role: 'Mobiilisovelluskehittäjä',
						company: 'Freelance',
						location: '',
						dates: '2018 – nykyinen',
						item1:
							'Rakentaa Android- ja iOS-sovelluksia React Nativella sekä Node.js-, MongoDB- ja GraphQL-taustoilla.',
					},
					webFreelance: {
						role: 'Web-sovelluskehittäjä',
						company: 'Freelance',
						location: '',
						dates: '2017 – nykyinen',
						item1:
							'Toimittaa räätälöityjä web-sovelluksia Reactilla, Firebasella ja WordPressillä, mukaan lukien verkkokauppa.',
					},
					alphaBiosciences: {
						role: 'IT-konsultti',
						company: 'Alpha Biosciences',
						location: 'Yhdysvallat',
						dates: '2018 – 2021',
						item1: 'Hallinnoi Windows Server -ympäristöä ja toimialuetta, verkkoa ja yrityksen verkkosivustoa.',
					},
					bilbaoShopping: {
						role: 'Perustaja',
						company: 'Bilbao Shopping on Foot',
						location: '',
						dates: '2012 – 2015',
						item1: 'Perusti startupin mobiilisovelluksella paikallisten kauppojen löytämiseen.',
					},
					awimbaweJava: {
						role: 'Java-kehittäjä',
						company: 'Awimbawe LLC',
						location: '',
						dates: '2010',
						item1: 'Toimitti tuotantovalmista Java-ohjelmistoa.',
					},
					citef: {
						role: 'C++-kehittäjä',
						company: 'CITEF',
						location: '',
						dates: '2006 – 2008',
						item1:
							'Rakensi käyttöliittymän junasimulaattoriin Madridin metron kuljettajien koulutukseen.',
					},
					otherExperiences: {
						role: 'Muu kokemus',
						company: '',
						location: '',
						dates: '',
						summary:
							'Köysipääsyteknikko Asakenilla (2014–2016, tiiminvetäjä), yritysenglannin opettaja (2009–2012) ja reittien rakentaja kiipeilyhalleissa Yhdysvalloissa (2018–2021).',
					},
				},
				education: {
					title: 'Koulutus',
					licenciatura: {
						degree: 'Tietojenkäsittelytieteen kandidaatin tutkinto',
						institution: 'Universidad Alfonso X el Sabio (Madrid)',
						dates: '2000 – 2005',
					},
					windowsServer: {
						degree: 'Windows Server 2016 -hallinta',
						institution: '',
						dates: '2018',
					},
					irata: {
						degree: 'IRATA tason 2 ja GWO -sertifioinnit',
						institution: 'Köysipääsy ja tuulivoimalat',
						dates: '2014 – 2016',
					},
				},
				skills: {
					title: 'Osaaminen',
					aiAutomation: {
						title: 'Tekoälyautomaatio',
						description:
							'Moniagenttijärjestelmät ja työnkulut, jotka automatisoivat IT-toimintoja ja toistuvia tehtäviä.',
					},
					businessCentral: {
						title: 'Business Central ja AL',
						description:
							'Laajennukset Dynamics 365 Business Centraliin: taulut, raportit, työnkulut ja integraatiot.',
					},
					webDev: {
						title: 'Web-kehitys',
						description: 'Sovelluksia Reactilla, Node.js:llä, GraphQL:llä ja WordPressillä verkkokaupoille.',
					},
					mobileApps: {
						title: 'Mobiilisovellukset',
						description: 'Android- ja iOS-sovelluksia React Nativella ja Firebasella.',
					},
					itOps: {
						title: 'IT-operaatiot',
						description: 'Microsoft 365, laitehallinta, päivitykset, DNS ja käyttäjätuki.',
					},
					security: {
						title: 'Tietoturva',
						description: 'Palomuurit, virustorjunta, verkkokäytännöt ja sähköpostisuojaus (DMARC, DKIM, SPF).',
					},
				},
				languages: {
					title: 'Kielet',
					spanish: { label: 'Espanja (äidinkieli)' },
					english: { label: 'Englanti (C2)' },
				},
			},
			journey: {
				title: 'Työkokemus',
				bitdesal: {
					role: 'Riippumaton Android-konsultti',
					company: 'Bitdesal',
					location: 'Elche, Espanja',
					dates: 'loka 2025 – nykyinen',
					item1: 'Senior-tason Android-arkkitehtuuri- ja laatukonsultointi; Kivra Suomen tuotteen jatkuvuus kasvuvaiheessa.',
					item2: 'Tekoälyyn integroidut työnkulut (koodikatselmus, scaffolding, dokumentaatio) toimituksen ja onboardingin nopeuttamiseksi.',
				},
				kivra: {
					role: 'Lead Android Developer',
					company: 'Kivra Oy',
					location: 'Espoo, Suomi',
					dates: 'touko 2019 – syys 2025',
					item1: 'Rakensin Suomen Android-sovelluksen alusta loppuun (maksut, kirjautuminen, offline-dokumentit, jaetut postilaatikot).',
					item2: 'Yli 99,9 % crash-free, kuukausittaiset julkaisut 7 vuoden ajan; yli 100 000 latausta, 4,3★.',
					item3: 'Ominaisuuksia ja katselmuksia Kivra Ruotsille (yli 1M latausta); mentoroin juniorin senioriksi.',
				},
				optiscan: {
					role: 'Senior Software Developer',
					company: 'Optiscan Group',
					location: 'Helsinki, Suomi',
					dates: 'touko 2017 – touko 2019',
					item1: 'Ylläpidin kriittisiä Java-ratkaisuja teollisuuslogistiikan asiakkaille.',
					item2: 'Tekoälypohjainen paketinskannauksen PoC (OCR ja konenäkö) uutta tuotelinjaa varten.',
				},
				frosmo: {
					role: 'Senior Web Developer & Competence Coach',
					company: 'Frosmo Oy',
					location: 'Helsinki, Suomi',
					dates: 'tammi 2015 – touko 2017',
					item1: 'Perustin Competence Coach -tiimin; johdin 4 valmentajaa, jotka tukivat yli 30 kehittäjää.',
					item2: 'Tekninen onboarding 15–20 isolle uudelle asiakkaalle vuodessa.',
				},
				sankarimedia: {
					role: 'Lead Android Developer',
					company: 'Sankarimedia Oy',
					location: 'Helsinki, Suomi',
					dates: 'heinä 2013 – joulu 2014',
					item1: 'Yöelämä- ja tapahtuma-alustan tekninen roadmap (Suomi ja Espanja; 4★).',
					item2: 'CI/CD ja automaattiset testit tyhjästä; Node.js- ja Angular-kontribuutio.',
				},
				awimbawe: {
					role: 'Perustaja ja CTO',
					company: 'Awimbawe',
					location: 'Madrid, Espanja',
					dates: 'marras 2011 – kesä 2013',
					item1: 'Mobile-first-startup; vastasin web- ja mobiilitoimituksesta.',
					item2: 'Yöelämätuote, joka avasi Suomen markkinan — työ jatkui Sankarimediassa.',
				},
				sicpa: {
					role: 'Software Engineer (Lead)',
					company: 'Sicpa Security Solutions',
					location: 'Madrid / Lausanne',
					dates: 'heinä 2009 – kesä 2013',
					item1: 'Yksi Espanjan hubin 5 perustajainsinööristä (5 → yli 100).',
					item2: 'Yhtenäinen web-sovelluskehys yksityisen sektorin divisioonalle.',
					item3: 'Nopea Track & Trace isoille asiakkaille (petostentorjunta kansallisessa ja kansainvälisessä mittakaavassa).',
				},
				entropia: {
					role: 'Solution Architect',
					company: 'Entropia Oy',
					location: 'Helsinki, Suomi',
					dates: 'joulu 2006 – kesä 2009',
					item1: 'Oma Info Network kolmelle yksityiselle lentoyhtiölle ja yhdelle turvallisuusyritykselle.',
				},
				comeks: {
					role: 'Web Developer',
					company: 'Comeks Oy',
					location: 'Helsinki, Suomi',
					dates: 'touko 2007 – touko 2008',
					item1: 'Ominaisuuksia yhtiön SMS-visualisointisovellukseen.',
				},
			},
			education: {
				title: 'Koulutus',
				degree: 'Tietojenkäsittelytieteen maisteri (ohjelmistotuotanto)',
				institution: 'Universidad Alfonso X el Sabio — Villanueva de la Cañada, Espanja',
				dates: '2000 – 2006',
			},
			skills: {
				title: 'Osaaminen',
				kotlin: {
					title: 'Kotlin ja Android',
					description: 'Expert-tason Kotlin, Java ja tuotanto-Android.',
				},
				compose: {
					title: 'Jetpack Compose',
					description: 'Moderni UI Composella, Coroutinesilla ja Flow’lla.',
				},
				architecture: {
					title: 'Arkkitehtuuri',
					description: 'Clean Architecture, MVVM sekä SDK- ja API-suunnittelu.',
				},
				testing: {
					title: 'Testaus ja toimitus',
					description: 'Automaattiset testit, BDD ja CI/CD (GitHub Actions, Jenkins).',
				},
				ai: {
					title: 'Tekoälyavusteinen insinöörityö',
					description: 'Työnkulut prototyypistä spekseihin, scaffoldingiin, katselmukseen ja dokumentaatioon.',
				},
				mentoring: {
					title: 'Mentorointi ja johtaminen',
					description: 'Tiimien skaalaus ja yli 30 kehittäjän valmennus.',
				},
			},
			languages: {
				title: 'Kielet',
				spanish: { label: 'Espanja (äidinkieli)' },
				english: { label: 'Englanti (C1)' },
				valencian: { label: 'Valencia/Katalaani (B1)' },
				finnish: { label: 'Suomi (B2)' },
			},
		},
	},
	va: localeVa,
};


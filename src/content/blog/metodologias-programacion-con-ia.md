---
title: 'Metodologías de programación con IA: cuáles existen y cuál usamos'
description: 'Vibe coding, SDD, TDD con IA, BMAD y más: qué metodologías de programación con IA hay hoy, cuándo sirve cada una y por qué combinamos SDD con mockups.'
pubDate: 2026-12-28
audience: business
author: caye
layout: feature
tags:
  - ia
  - desarrollo
  - ingenieria
keyword: 'metodologías de programación con IA'
heroImage: /images/blog/metodologias-programacion-con-ia/hero.jpg
ogImage: /images/blog/metodologias-programacion-con-ia/hero.jpg
titleHighlight: 'cuáles existen y cuál usamos'
subtitle: 'En dos años se ha pasado del «pídeselo a la IA y a ver qué sale» a métodos con nombre propio. Estos son los que importan hoy y la mezcla que usamos en Bitdesal.'
faq:
  - q: '¿Qué metodologías de programación con IA existen?'
    a: 'Las más extendidas son el vibe coding, el desarrollo guiado por especificación (SDD), el TDD con IA o «augmented coding», el desarrollo guiado por contexto y los métodos con varios agentes como BMAD o los bucles autónomos. Todas caben dentro de lo que hoy se llama ingeniería agéntica.'
  - q: '¿Qué diferencia hay entre vibe coding y SDD?'
    a: 'En el vibe coding se describe lo que se quiere y se acepta lo que genera la IA sin planificar ni revisar a fondo. En SDD primero se escribe una especificación con criterios de aceptación, y la IA programa a partir de ella.'
  - q: '¿Qué metodología usa Bitdesal?'
    a: 'Una mezcla: SDD con criterios de aceptación por escrito, muchos mockups y prototipos visuales antes de programar, y comparación entre varias plataformas de IA para generar el código. Todo pasa por pruebas automáticas y revisión humana.'
  - q: '¿Importa la metodología si solo encargamos una aplicación?'
    a: 'Sí. De ella depende que el resultado se pueda mantener, que el precio no se dispare con cada cambio y que otra persona pueda continuar el trabajo. Preguntad siempre al proveedor cómo trabaja con IA.'
---

**El desarrollo de software asistido por IA** es programar con ayuda de asistentes y agentes que escriben código, pruebas y documentación. Para vuestra empresa, eso suele significar plazos más cortos. Pero solo si alguien con experiencia decide cómo se construye, revisa lo que propone la IA y responde del resultado.

Ese «cómo» es la metodología. En poco tiempo han aparecido varias con nombre propio, y no son intercambiables: unas valen para un prototipo de una tarde y otras para un proyecto que tiene que durar años.

<blockquote class="bf-pullquote">La IA escribe deprisa y puede generar algo que parezca más o menos aceptable en minutos. Pero lo importante está debajo: tal y como en un edificio lo importante no es el exterior solamente sino la estructura, en el software es igual; es tan o más importante lo que no se ve que la fachada exterior.</blockquote>

<h2 id="niveles" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Cómo hemos llegado</span> <span class="bf-section-accent">hasta aquí?</span></span>
</h2>

Inicialmente había tres niveles, y se definían en función de la capacidad de asistencia:

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Autocompletado</h3>
    <p>La IA sugiere la siguiente línea mientras alguien programa. Ahorra tecleo, no cambia el proyecto.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Asistente</h3>
    <p>Se le pide una función o una prueba y la escribe entera. Una persona la lee, la corrige y la integra.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Agentes</h3>
    <p>La IA hace tareas de varios pasos: cambia archivos, ejecuta pruebas y propone el resultado para revisión.</p>
  </div>
</div>

Con los agentes, el reto pasó a ser cómo organizar el trabajo con la IA. En febrero de 2026, Andrej Karpathy, el mismo que acuñó el término *vibe coding*, propuso llamar **ingeniería agéntica** a la forma profesional de hacerlo: las personas casi no escriben código, dirigen y supervisan agentes, y eso exige oficio y disciplina ([The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)). Las metodologías de abajo son distintas maneras de poner en práctica esa idea.

<h2 id="metodologias" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué metodologías</span> <span class="bf-section-accent">existen hoy?</span></span>
</h2>

Nos quedamos con las seis más citadas. Una buena comparativa de casi todas está en [este análisis de Bruce (heyuan110.com)](https://www.heyuan110.com/posts/ai/2026-03-11-ai-development-methodologies-compared/).

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">01 · Vibe coding</p>
    <h3>Pedir, mirar, repetir</h3>
    <p>Se describe lo que se quiere, se prueba lo que sale y se itera conversando, sin plan ni revisión del código. Muy rápido para un prototipo o una demo; se rompe cuando el proyecto crece.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">02 · SDD</p>
    <h3>Primero la especificación</h3>
    <p>Se escribe qué debe hacer el software y cómo se comprueba, y la IA programa a partir de ese documento. Herramientas como Kiro de Amazon o spec-kit de GitHub siguen este flujo.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">03 · TDD con IA</p>
    <h3>Las pruebas mandan</h3>
    <p>Kent Beck lo llama <a href="https://www.kentbeck.com/summaries/augmented-coding-beyond-the-vibes/">«augmented coding»</a>: primero la prueba, después el código, y no se acepta nada que desactive pruebas o añada lo que no se pidió.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">04 · Guiado por contexto</p>
    <h3>Dar a la IA lo que necesita</h3>
    <p>En lugar de un documento fijo, se le pasa en cada paso el código, los errores y las capturas relevantes. Flexible, pero depende mucho de quien lo dirige.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">05 · BMAD</p>
    <h3>Un equipo de agentes</h3>
    <p>Varios agentes con papeles distintos (analista, producto, arquitectura, desarrollo) generan cada documento del proceso. Mucha trazabilidad; demasiado pesado para proyectos pequeños.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--dark">
    <p class="bf-bento-label">06 · Bucles autónomos</p>
    <h3>Trabajo durante la noche</h3>
    <p>Como el «Ralph Wiggum loop»: cada sesión del agente empieza de cero y el avance se guarda en archivos y commits. Útil para tareas largas y repetitivas, no para decisiones de diseño.</p>
  </div>
</div>

<h2 id="sdd" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Por qué la especificación</span> <span class="bf-section-accent">no basta sola?</span></span>
</h2>

Para proyectos profesionales, el SDD es hoy lo más sólido y es nuestra base, aunque tiene límites conocidos. Birgitta Böckeler, de Thoughtworks, probó Kiro, spec-kit y Tessl y distinguió tres grados: la especificación que se usa para una tarea y se olvida, la que se mantiene junto al código y la que sustituye al código ([martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)).

<div class="bf-highlight">
  Sus conclusiones: para un error pequeño, una herramienta generó <strong>cuatro historias de usuario con 16 criterios de aceptación</strong>; revisar tanto texto cansa más que revisar código; y los agentes a veces ignoran la especificación. El radar de Thoughtworks dejó el SDD en «evaluar» en noviembre de 2025 por esos motivos (<a href="https://www.thoughtworks.com/radar/techniques/spec-driven-development">Thoughtworks Technology Radar</a>).
</div>

Escribir mucho tampoco asegura que la IA entienda lo mismo que vosotros. Un documento largo admite varias lecturas, y una pantalla dibujada deja mucho menos margen. Por eso los mockups pesan tanto en nuestra forma de trabajar.

<h2 id="bitdesal" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué mezcla</span> <span class="bf-section-accent">usamos en Bitdesal?</span></span>
</h2>

Nosotros trabajamos así a diario. Por eso, y porque tenemos una formación y experiencia amplias, sabemos dónde la IA ahorra tiempo de verdad y dónde puede acabar estropeando un proyecto. Nuestra forma de trabajar combina tres cosas:

<ol class="bf-steps">
  <li><strong>Especificación corta y verificable.</strong> Antes de programar, cada tarea tiene por escrito qué debe hacer y cómo comprobamos que está terminada. La mantenemos corta para que de verdad se lea.</li>
  <li><strong>Muchos mockups y ayuda visual.</strong> Dibujamos las pantallas y los flujos y os los enseñamos antes de escribir código. Corregir un mockup cuesta minutos; corregir una aplicación hecha, días.</li>
  <li><strong>Comparar plataformas para generar el código.</strong> No nos casamos con una sola herramienta: probamos la misma tarea con varios asistentes y modelos y nos quedamos con el mejor resultado y el coste más razonable. Lo contamos con números en <a href="/blog/coste-modelos-ia-programar/">el coste de los modelos de IA para programar</a>.</li>
  <li><strong>Pruebas y revisión humana siempre.</strong> Ningún cambio llega a vuestro proyecto sin pruebas automáticas y sin que una persona lo lea.</li>
</ol>

<div class="bf-idea">
  <p class="bf-idea-label">Idea clave</p>
  <p>Cada pieza cubre un hueco de las demás. La especificación fija qué se construye, los mockups evitan malentendidos antes de programar y comparar plataformas nos dice con qué herramienta sale mejor. Al final siempre hay una persona que revisa y responde del resultado.</p>
</div>

Los principios que hay detrás están en nuestro [manifiesto más allá del «vibe coding»](/blog/mas-alla-del-vibe-coding/), y un caso real de lo que pasa sin criterios de aceptación claros, en [la función de 8 horas](/blog/insomnio-agentes-ia-funcion-sencilla/).

<h2 id="cual-elegir" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Cuál conviene</span> <span class="bf-section-accent">a cada proyecto?</span></span>
</h2>

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Una prueba de idea</h3>
    <p>Vibe coding o contexto, en horas. Sirve para decidir si seguir; no para poner en producción.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Una herramienta interna o app</h3>
    <p>SDD ligero, mockups y pruebas. Es lo que usamos en la mayoría de proyectos.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Un sistema grande o regulado</h3>
    <p>SDD más estricto, TDD y, si hay muchos equipos, métodos con trazabilidad como BMAD.</p>
  </div>
</div>

<h2 id="proveedor" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué preguntar</span> <span class="bf-section-accent">a vuestro proveedor?</span></span>
</h2>

Si vais a encargar software, no hace falta que conozcáis todos estos nombres. Basta con cuatro preguntas:

- ¿Qué metodología usáis con la IA y por qué esa para este proyecto?
- ¿Veremos mockups o prototipos antes de que escribáis el código?
- ¿Qué pruebas automáticas tendrá y quién revisa cada cambio?
- ¿El código, los repositorios y las cuentas estarán a nombre de nuestra empresa?

Si la respuesta a la primera es «se lo pedimos a la IA y lo ajustamos», es vibe coding, aunque no lo llamen así. Si queréis saber cuánto cuesta trabajar de otra forma, lo explicamos en [¿puedes permitirte el desarrollo asistido por IA?](/blog/puedes-permitirte-desarrollo-asistido-ia/) y en [casos y precios](/casos-y-precios/).

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Siguiente paso</p>
      <h2 id="conclusion" class="bf-conclusion-heading">Cómo plantearíamos vuestro proyecto</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Si tenéis un proyecto en mente, os enseñamos cómo lo plantearíamos: especificación, primeros mockups y qué plataformas probaríamos. Más información en <a href="/consultoria-software/">consultoría de software</a>.</p>
      <p><a href="https://cal.com/bitdesal/30min">Agenda 30 minutos</a> y lo vemos. Sin compromiso.</p>
    </div>
  </div>
</section>

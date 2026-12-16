---
title: 'El coste de los modelos de IA para programar: qué pago y qué cambiaría'
description: 'Cuánto cuestan de verdad los modelos de IA para programar: precio por tarea, revisión de pull requests con datos reales y qué modelo compensa en cada paso.'
pubDate: 2026-12-16
audience: technical
author: caye
layout: feature
tags:
  - agentes-ia
  - android
  - desarrollo-asistido
keyword: 'coste de los modelos de IA'
heroImage: /images/blog/coste-modelos-ia-programar/hero.jpg
ogImage: /images/blog/coste-modelos-ia-programar/hero.jpg
titleHighlight: 'qué pago y qué cambiaría'
subtitle: 'Trabajo con agentes de IA todos los días. He comparado mi forma de trabajar con pruebas públicas y con mi propia factura para saber si elijo bien.'
faq:
  - q: '¿Cuánto cuesta una tarea de programación con IA?'
    a: 'En la prueba de Cursor, desde menos de 0,50 € hasta más de 10 € por tarea, según el modelo y el nivel de esfuerzo. Son precios de API y por intento, salga bien o mal.'
  - q: '¿Cuánto cuesta revisar una pull request con IA?'
    a: 'En nuestro proyecto Tabala, unos 0,10 € por pull request con Gemini 3.6 Flash, contando casi tres ejecuciones por cada una. Desde enero de 2027, cuando Google dobla la tarifa, serían unos 0,19 €.'
  - q: '¿Qué diferencia hay entre el modelo y el agente?'
    a: 'El modelo es el que piensa: Gemini, Claude o GPT. El agente es el programa que lo rodea, como Cursor o Claude Code: abre ficheros, ejecuta comandos y le devuelve los errores. Los dos influyen en la factura.'
  - q: '¿Qué modelo de IA es mejor para Android?'
    a: 'No hay un ganador claro. La prueba de Google solo tiene 30 tareas y los primeros están demasiado cerca. Conviene probar dos o tres modelos con tareas de tu propio proyecto.'
---

Cada semana sale un modelo nuevo que promete programar mejor. Yo hago apps Android y webs con agentes de IA a diario: escribo la especificación, los agentes teclean casi todo y yo decido qué se integra. Quería saber si mi combinación de modelos es buena o si estoy **pagando de más por costumbre**.

Uso Cursor dentro de Android Studio para Android y Kotlin Multiplatform, Claude Code para planificar y para web, y Gemini en GitHub Actions para revisar pull requests.

<blockquote class="bf-pullquote">El modelo decide más de la mitad de la factura, pero solo una cuarta parte del resultado.</blockquote>

<h2 id="que-es-una-tarea" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">Qué es una tarea</span> <span class="bf-section-accent">y por qué pagas por leer</span></span>
</h2>

Todos los precios de este artículo son por tarea. Una tarea es **un encargo a un agente**, desde que escribes el mensaje hasta que dice que ha terminado: arregla este bug, añade esta opción, explica por qué falla esto. Una función completa puede necesitar varias.

Los modelos cobran por token, un trozo de texto de [unos cuatro caracteres](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). Y el agente vuelve a leer la conversación y el código en cada paso. En [una prueba con Gemini 4 Neon](https://www.orcarouter.ai/blog/gemini-4-neon-coding-agent-index) al máximo esfuerzo, una tarea media gastó 13,8 millones de tokens en 177 pasos. El 99 % era lectura. Coste: unos 6,40 €.

Con un encargo más corriente la cosa baja mucho. Esto es lo que dan de sí 10 €:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/ten-es.webp" alt="Tareas que pagas con 10 euros: Composer 2.5, 16; DeepSeek V4.1 Flash, 11; GPT-6.2 Sol, 6,4; GPT-6.3 Astra, 5,8; Gemini 4 Neon, 3,5; Claude Opus 5.5, 2,8" width="1600" height="498" loading="lazy" />
  <figcaption>Intentos, no aciertos. * Datos de la versión anterior de la prueba.</figcaption>
</figure>

<h2 id="resultado-y-factura" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">Qué decide el resultado</span> <span class="bf-section-accent">y qué decide la factura</span></span>
</h2>

Casi toda la conversación gira en torno al modelo. Los estudios apuntan a otro sitio: **especificar bien y tener buenos tests pesa más**. Cuando unos investigadores [quitaron los requisitos](https://arxiv.org/pdf/2509.16941) de un conjunto de tareas, los mismos modelos resolvieron más o menos un tercio de las que resolvían antes.

Con la factura ocurre lo contrario:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/pesos-es.webp" alt="Peso de cada factor. En el resultado: especificación 28 %, tests 16 %, contexto 18 %, agente 10 %, modelo 27 %. En el coste: especificación 8 %, tests 10 %, contexto 5 %, agente 21 %, modelo 57 %" width="1600" height="1070" loading="lazy" />
  <figcaption>Estimación propia a partir de estudios publicados. Los porcentajes están redondeados.</figcaption>
</figure>

Nadie ha medido los cinco factores juntos, así que tómalo como una guía. He comparado cuánto puede cambiar cada uno el precio de una misma tarea:

| Factor | La misma tarea puede costar | Qué se comparó |
| --- | --- | --- |
| **Especificación** | 1,3 veces | [Una historia de usuario suelta](https://arxiv.org/pdf/2608.25399) frente a una especificación completa |
| **Tests** | De 1 a 2 veces | [Agentes que escriben sus propios tests](https://arxiv.org/html/2602.07900v2) o no, en tokens |
| **Contexto y skills** | 1,2 veces | [Con y sin fichero de contexto](https://gethrbr.com/blog/is-agents-md-useful) |
| **Agente** (Cursor, Claude Code) | De 1 a 4 veces | [El más barato y el más caro](https://arxiv.org/html/2610.04433v2) con el mismo modelo |
| **Modelo** | 7 veces | [El más barato y el más caro de doce](https://arxiv.org/html/2604.22750) con el mismo agente |

El dato menos seguro es el del agente. [Otro estudio](https://arxiv.org/html/2607.22585v1) encontró uno que gastaba 40 veces más tokens que otro; lo dejé fuera por extremo, pero con él pesaría casi tanto como el modelo. Y hay un mando que no sale en el gráfico: pasar del esfuerzo bajo al máximo [multiplicó el coste](https://arxiv.org/pdf/2608.25399) entre cuatro y seis veces.

<div class="bf-idea">
  <p class="bf-idea-label">La idea clave</p>
  <p class="bf-idea-text">Una buena especificación pesa tanto como el modelo en el resultado y casi nada en la factura. Es lo más barato que puedes mejorar.</p>
</div>

<h2 id="modelos-para-programar" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Escribir código:</span> <span class="bf-section-accent">qué modelo compensa</span></span>
</h2>

Cada línea es un modelo con niveles de esfuerzo cada vez más altos. GPT-6.2 Sol al máximo, GPT-6.3 Astra en medio y Gemini 4 Neon en medio sacan casi la misma nota, pero **Sol y Astra cuestan bastante menos**.

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/curvas-es.webp" alt="Puntuación y coste por tarea: GPT-6.2 Sol al máximo, 1,56 euros; GPT-6.3 Astra en medio, 1,73; Gemini 4 Neon en medio, 2,86; DeepSeek V4.1 Flash, 48 % por 0,91; Composer 2.5, 28 % por 0,63" width="1600" height="906" loading="lazy" />
  <figcaption><a href="https://roo3.co/en/ai-benchmark/">CursorBench 4.1</a>. * Los puntos huecos son de la <a href="https://aicoder.com/news/news-20261026-cursor-deepseek-v4-1-flash-cursorbench-cost-frontier">versión 4.0</a>, porque la 4.1 no incluye esos dos modelos.</figcaption>
</figure>

En Android hay que mirar un poco más. Modelos que empatan en tareas cortas de Kotlin se separan mucho en las largas:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/kotlin-es.webp" alt="Tareas largas de Android y tareas de Kotlin resueltas: Claude Opus 5.5, 37 % y 75 %; GPT-6.1 Sol, 29 % y 70 %; Claude Sonnet 5.5, 40 % y 68 %; DeepSeek V4.1 Flash, 17 % y 68 %; Kimi K3, 12 % y 67 %" width="1600" height="614" loading="lazy" />
  <figcaption><a href="https://developer.android.com/bench">Android Bench 2.0</a> y <a href="https://kotlinlang.org/benchmark/">Kotlin Benchmark 2.0</a>. Gemini 4 Neon resolvió el 33 % de las tareas de Android y no tiene resultado en Kotlin.</figcaption>
</figure>

Por eso a DeepSeek le daría un arreglo pequeño, pero no una función entera. Y con solo 30 tareas de Android, los primeros están demasiado cerca como para nombrar un ganador.

<h2 id="revisar-pull-requests" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Revisar pull requests:</span> <span class="bf-section-accent">lo que pago de verdad</span></span>
</h2>

Aquí tengo factura propia. En **Tabala**, uno de nuestros proyectos, un script llama a Gemini 3.6 Flash con cada push a una pull request. En una semana fueron 11 pull requests y 31 llamadas, una de ellas fallida. Google cobró **cerca de 1 €**.

Sale a unos 0,03 € por ejecución y 0,10 € por pull request. Con los mismos tokens, otros modelos costarían esto:

| Modelo | Semana | Por ejecución | Por pull request |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash (hora punta) | 0,37 € | 0,01 € | 0,03 € |
| **Gemini 3.6 Flash, hoy** | 1,05 € | 0,03 € | 0,10 € |
| Gemini 3.6 Flash, desde enero de 2027 | 2,10 € | 0,07 € | 0,19 € |
| Kimi K3.1 Pro | 2,80 € | 0,09 € | 0,25 € |

Son precios de tarifa, y otro modelo no gastaría exactamente los mismos tokens. Aun así, a este volumen **el precio casi no importa**. Lo que importa es cuántos bugs encuentra:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/review-es.webp" alt="Bugs encontrados en 30 pull requests: GPT-6.3 Astra 59 %, Kimi K3.1 Pro 52 %, Muse Ember 1.1 42 %, DeepSeek V4.1 Flash 38 %, GPT-6.1 Sol 31 %, Claude Opus 5.5 30 %, Claude Sonnet 5.5 27 %, Gemini 3.8 Flash 11 %" width="1600" height="670" loading="lazy" />
  <figcaption>Prueba de <a href="https://kodus.io/en/best-llms-for-code-review/">Kodus</a>, que vende una herramienta de revisión. Los resultados pueden moverse unos 20 puntos.</figcaption>
</figure>

Mi revisor, Gemini 3.6 Flash, no está en la prueba. Su hermano más nuevo encontró uno de cada diez bugs; DeepSeek, más del triple. Los proyectos analizados no incluyen Kotlin ni Android, así que antes de cambiar probaría los dos a la vez en las mismas pull requests.

<div class="bf-highlight">
  <strong>Antes de cambiar de modelo, mira a dónde va el código.</strong> Si es de un cliente, pregúntale antes de enviarlo a DeepSeek o a Kimi.
</div>

Si quieres montar algo parecido, lo explicamos en la [guía de CI/CD para Android con revisión con IA](/blog/guia-cicd-android-github-actions/).

<h2 id="que-cambiaria" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Paso a paso:</span> <span class="bf-section-accent">qué uso y qué cambiaría</span></span>
</h2>

He aplicado la misma regla a todos los fabricantes: si la diferencia es pequeña, la trato como empate y elijo el que menos gasta de los planes que ya pago.

| Paso | Ahora | Me encajaría mejor | Por qué |
| --- | --- | --- | --- |
| Planificar | Claude Opus | Igual | Astra razona un poco mejor, pero Opus ya lo pago |
| Borrador de la especificación | Grok 4.6 | **GPT-6.2 Sol** | Razona mucho mejor y sigue siendo barato |
| Código Android y KMP | Gemini 4 Neon | **GPT-6.3 Astra**, esfuerzo medio | Casi la misma nota por un 39 % menos |
| Tareas Android más difíciles | Gemini 4 Neon | **GPT-6.3 Astra**, esfuerzo alto | Lo mismo. Si se atasca, Neon u Opus |
| Agente de tests | Composer 2.5 | Igual | No gasta el cupo de los modelos caros |
| Revisión de pull requests | Gemini 3.6 Flash | **DeepSeek V4.1 Flash** | Encuentra muchos más bugs que Gemini 3.8 Flash |
| Revisiones grandes o delicadas | Gemini 3.6 Flash | **Kimi K3.1 Pro** | El segundo que más bugs encuentra |
| Juzgar los comentarios | Composer 2.5 | **GPT-6.1 Sol** | Acertó en el 93 % de sus propios comentarios |
| Arreglos pequeños | Composer 2.5 | Igual | Tiene cupo propio |
| Seguridad | Composer 2.5 | **Kimi K3.1 Pro** | Buen buscador de bugs; no encontré una prueba solo de seguridad |
| Rendimiento | Composer 2.5 | Igual | Quien mide es el Android CLI |
| Web | Claude Opus | Igual | Astra puntúa más, pero así reservo Cursor para Android |

No lo cambiaría todo de golpe. El orden sería este:

<ol class="bf-steps">
  <li><strong>La revisión de pull requests.</strong> Es la parte más floja de mi flujo y la más barata de probar.</li>
  <li><strong>Una semana de Astra y Sol frente a Neon.</strong> Astra todavía no tiene resultado publicado en Android, así que toca comprobarlo en proyectos propios.</li>
  <li><strong>Otro modelo para las especificaciones.</strong> Es el paso que más influye en todo lo demás.</li>
</ol>

<h2 id="hasta-donde-fiarse" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">Hasta dónde</span> <span class="bf-section-accent">fiarse de estos números</span></span>
</h2>

- Muchas de estas pruebas las publican empresas que venden algo.
- Miden el modelo junto con su agente, y ninguna usa Android Studio con el Android CLI y mis skills.
- Cada prueba define la tarea a su manera. Compara precios dentro de un gráfico, no entre gráficos.
- Son precios de API sin IVA, pasados de dólares al [cambio del BCE del 15 de diciembre de 2026](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html) (1 € = 1,0733 $). Con una suscripción pagas de otra forma.

Ningún modelo arregla un encargo mal explicado. Ya lo comprobé con [un selector de idioma que debía llevar dos horas y llevó doce](/blog/insomnio-agentes-ia-funcion-sencilla/): el modelo era bueno; lo que faltaba era una lista cerrada de qué significaba «hecho».

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Conclusión</p>
      <h2 class="bf-conclusion-heading">Primero la especificación, luego el modelo</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Elegir bien el modelo baja la factura. Especificar bien y leer los tests mejora el resultado. Mi siguiente paso es dar las mismas 20 tareas de mis proyectos a varios modelos y comparar tests superados, correcciones, tiempo y coste.</p>
      <p>Si quieres poner orden en el gasto de IA de tu equipo, mira <a href="/blog/puedes-permitirte-desarrollo-asistido-ia/">cuándo compensa el desarrollo asistido</a>, nuestra <a href="/consultoria-ia/">consultoría de IA</a> o el <a href="/consultoria-android/">desarrollo de apps Android</a>.</p>
    </div>
  </div>
</section>

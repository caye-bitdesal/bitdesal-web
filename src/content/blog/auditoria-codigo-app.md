---
title: 'Auditoría de código de una app: qué revisa y cuándo pedirla'
description: 'Auditoría de código de aplicaciones: qué se revisa (arquitectura, crashes, seguridad, publicación), qué recibís y cuándo compensa. Agenda 30 min gratis.'
pubDate: 2026-12-28
audience: technical
author: caye
layout: feature
tags:
  - android
  - auditoria
  - calidad
keyword: 'auditoría de código de aplicaciones'
heroImage: /images/blog/auditoria-codigo-app/hero.jpg
ogImage: /images/blog/auditoria-codigo-app/hero.jpg
titleHighlight: 'qué revisa y cuándo pedirla'
subtitle: 'Qué mira una auditoría de código en una app móvil, qué informe os queda en la mano y en qué momentos compensa pagarla.'
faq:
  - q: '¿Qué es una auditoría de código de una aplicación?'
    a: 'Es una revisión externa del código y de cómo se construye y publica la app. Mira la arquitectura, la estabilidad, la seguridad, el rendimiento y el proceso de publicación, y termina en un informe con prioridades.'
  - q: '¿Cuánto tarda una auditoría de código?'
    a: 'Depende del tamaño de la app. Una revisión de una app Android mediana suele caber en unos días de trabajo. Os damos el alcance y el precio cerrados antes de empezar.'
  - q: '¿Necesitáis darnos acceso al código?'
    a: 'Sí, de solo lectura, al repositorio y, si es posible, a la consola de Google Play y a la herramienta de errores. Firmamos confidencialidad antes y no copiamos el código fuera de vuestras cuentas.'
  - q: '¿La auditoría arregla los problemas?'
    a: 'No: los encuentra y los ordena por impacto. Después podéis arreglarlos con vuestro equipo, con otro proveedor o con nosotros.'
---

**Una auditoría de código de una aplicación** es una revisión externa de cómo está hecha la app: su arquitectura, su estabilidad, su seguridad y cómo se publica. El resultado es una lista de problemas ordenada por lo que os cuestan, con un plan para resolverlos. El estilo del código solo entra si afecta a eso.

Hablamos sobre todo de apps Android, que es donde Caye ha trabajado durante años como Lead Android Developer, aunque casi todo vale para cualquier app móvil.

<blockquote class="bf-pullquote">La pregunta que responde una auditoría es sencilla: qué se va a romper primero y cuánto costará arreglarlo.</blockquote>

<h2 id="que-es" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué es una auditoría</span> <span class="bf-section-accent">de código?</span></span>
</h2>

Consiste en leer el código y los datos de la app en producción pensando en qué riesgos tiene para el negocio. Por eso, además del repositorio, miramos cómo se comporta en los móviles de vuestros usuarios y cómo llega cada versión a la tienda. Un código ordenado que se cuelga en la mitad de los móviles no está bien, y uno feo que funciona y se publica sin sustos quizá no necesite grandes cambios.

<div class="bf-highlight">
  Si la app está en Google Play, la consola ya da datos objetivos. Google considera un <strong>comportamiento inadecuado</strong> un índice de fallos percibidos por el usuario por encima del 1,09 % o de ANR (la app deja de responder) por encima del 0,47 %, de media en los últimos 28 días. Por encima de esos umbrales, Play puede reducir la visibilidad de la app y avisar en su ficha (<a href="https://developer.android.com/google/play/vitals">Android vitals</a>).
</div>

<h2 id="que-se-revisa" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué se revisa</span> <span class="bf-section-accent">en una app?</span></span>
</h2>

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">01 · Arquitectura</p>
    <h3>Cómo está organizada</h3>
    <p>Si cada parte tiene una responsabilidad clara o si todo depende de todo. De esto depende cuánto cuesta cada cambio.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">02 · Estabilidad</p>
    <h3>Crashes y ANR</h3>
    <p>Qué fallos son más frecuentes, en qué móviles y desde qué versión. Se cruzan con el código para encontrar la causa.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">03 · Seguridad</p>
    <h3>Datos y permisos</h3>
    <p>Cómo se guardan y envían los datos, qué permisos pide la app y si hay claves dentro del código. Usamos como guía el estándar <a href="https://mas.owasp.org/MASVS/">OWASP MASVS</a>.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">04 · Publicación</p>
    <h3>De un cambio a la tienda</h3>
    <p>Pruebas automáticas, firma, versiones y requisitos de Google Play. Cuando publicar cuesta una tarde, se acaba publicando poco y con prisas.</p>
  </div>
</div>

También miramos el rendimiento (arranque, memoria, batería) y las dependencias: librerías antiguas o sin mantenimiento que pueden bloquear la próxima actualización obligatoria.

<h2 id="que-recibis" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué recibís</span> <span class="bf-section-accent">al final?</span></span>
</h2>

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Un informe claro</h3>
    <p>Cada problema explicado en lenguaje de negocio: qué pasa, a quién afecta y qué riesgo tiene.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Prioridades</h3>
    <p>Qué arreglar primero, qué puede esperar y qué no merece la pena tocar.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Un plan con horas</h3>
    <p>Estimación de cada mejora para que podáis decidir con números, con nosotros o con quien queráis.</p>
  </div>
</div>

<h2 id="habitual" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué problemas aparecen</span> <span class="bf-section-accent">más a menudo?</span></span>
</h2>

Cada app es distinta, pero en Android nos encontramos una y otra vez con lo mismo:

- Lógica de negocio metida en las pantallas. Al principio funciona; con el tiempo, cada cambio rompe algo en otro sitio.
- Trabajo pesado en el hilo principal: leer datos o llamar al servidor sin pasarlo a segundo plano, que es lo que provoca los bloqueos (ANR).
- Librerías sin actualizar desde hace años, que impiden subir el nivel de API que Google Play exige cada agosto.
- Claves y direcciones de servidores dentro del código, que puede ver cualquiera que descomprima la app.
- Publicación a mano y sin pruebas automáticas, de modo que cada versión depende de que alguien se acuerde de todo.

Detectado pronto, casi todo esto se arregla sin drama. Lo caro es descubrirlo con la app en producción y los usuarios quejándose.

<h2 id="cuando" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Cuándo conviene</span> <span class="bf-section-accent">pedirla?</span></span>
</h2>

<ol class="bf-steps">
  <li><strong>Antes de cambiar de proveedor.</strong> Para saber qué heredáis y negociar con datos.</li>
  <li><strong>Antes de una inversión o una venta.</strong> Quien compra o invierte preguntará por la deuda técnica.</li>
  <li><strong>Cuando suben las quejas o las malas reseñas.</strong> Sobre todo si Android vitals se acerca a los umbrales.</li>
  <li><strong>Antes de una funcionalidad grande.</strong> Construir sobre una base frágil sale caro.</li>
  <li><strong>Si la app se hizo deprisa</strong>, con IA o sin ella, y nadie la ha revisado desde entonces.</li>
</ol>

Si lo que dudáis es quién se ocupará de la app después, lo comparamos en [consultor Android externo o contratar](/blog/consultor-android-externo-o-contratar/).

<h2 id="tiempo-precio" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Cuánto tarda</span> <span class="bf-section-accent">y cuánto cuesta?</span></span>
</h2>

Depende del tamaño de la app y de cuánto acceso tengamos. Trabajamos a 35 €/h + IVA, y una bolsa de 10 horas (350 € + IVA) suele bastar para un diagnóstico a fondo de una app Android mediana. Antes de empezar os damos el alcance y el precio cerrados. Los detalles están en [auditoría de tu app Android](/auditoria-app-android/) y en [casos y precios](/casos-y-precios/).

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--dark">
    <p class="bf-bento-label">Necesitamos</p>
    <h3>Acceso de solo lectura</h3>
    <ul class="bf-bento-list">
      <li>Repositorio del código.</li>
      <li>Consola de Google Play.</li>
      <li>Herramienta de errores, si la usáis.</li>
    </ul>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">Garantizamos</p>
    <h3>Confidencialidad</h3>
    <p>Firmamos un acuerdo antes de ver nada, y el código no sale de vuestras cuentas.</p>
  </div>
</div>

<h2 id="despues" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">07</span>
  <span class="bf-section-title"><span class="bf-section-lead">¿Qué hacer después</span> <span class="bf-section-accent">del informe?</span></span>
</h2>

Normalmente empezamos por lo que más afecta a los usuarios (fallos y bloqueos) y por lo que impide publicar (requisitos de Google Play, dependencias). La arquitectura viene después, poco a poco y con pruebas. Si no tenéis un proceso de publicación automático, montarlo suele ser lo que más se nota en el día a día: lo explicamos en la [guía de CI/CD para Android](/blog/guia-cicd-android-github-actions/).

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Siguiente paso</p>
      <h2 id="conclusion" class="bf-conclusion-heading">Saber qué tenéis antes de decidir</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Si tenéis una app Android y no sabéis bien en qué estado está, empezamos por ahí. Os diremos también si no hace falta auditar nada.</p>
      <p>Más información en <a href="/auditoria-app-android/">auditoría de tu app Android</a> o <a href="https://cal.com/bitdesal/30min">agenda 30 minutos</a>. Sin compromiso.</p>
    </div>
  </div>
</section>

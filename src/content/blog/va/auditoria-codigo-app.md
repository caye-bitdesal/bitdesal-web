---
title: "Auditoria de codi d'una app: què revisa i quan demanar-la"
description: "Auditoria de codi d'aplicacions: què es revisa (arquitectura, errors, seguretat, publicació), què rebeu i quan compensa. Reserveu 30 min gratis."
pubDate: 2026-12-28
audience: "technical"
author: "caye"
layout: "feature"
tags:
  - android
  - auditoria
  - calidad
keyword: "auditoria de codi d'aplicacions"
heroImage: "/images/blog/auditoria-codigo-app/hero.jpg"
ogImage: "/images/blog/auditoria-codigo-app/hero.jpg"
titleHighlight: "què revisa i quan demanar-la"
subtitle: "Què mira una auditoria de codi en una app mòbil, quin informe vos queda a les mans i en quins moments compensa pagar-la."
faq:
  - q: "Què és una auditoria de codi d'una aplicació?"
    a: "És una revisió externa del codi i de com es construïx i es publica l'app. Mira l'arquitectura, l'estabilitat, la seguretat, el rendiment i el procés de publicació, i acaba en un informe amb prioritats."
  - q: "Quant dura una auditoria de codi?"
    a: "Depén de la mida de l'app. Una revisió d'una app Android mitjana sol cabre en uns pocs dies de treball. Vos donem l'abast i el preu tancats abans de començar."
  - q: "Necessiteu accés al nostre codi?"
    a: "Sí, només de lectura, al repositori i, si és possible, a la consola de Google Play i a l'eina d'errors. Signem confidencialitat abans i no copiem el codi fora dels vostres comptes."
  - q: "L'auditoria arregla els problemes?"
    a: "No: els troba i els ordena per impacte. Després els podeu arreglar amb el vostre equip, amb un altre proveïdor o amb nosaltres."
---

**Una auditoria de codi d'una aplicació** és una revisió externa de com està feta l'app: la seua arquitectura, la seua estabilitat, la seua seguretat i com es publica. El resultat és una llista de problemes ordenada pel que vos costen, amb un pla per a resoldre'ls. L'estil del codi només hi entra si afecta això.

Parlem sobretot d'apps Android, que és on Caye ha treballat durant anys com a Lead Android Developer, encara que quasi tot val per a qualsevol app mòbil.

<blockquote class="bf-pullquote">La pregunta que respon una auditoria és senzilla: què es trencarà primer i quant costarà arreglar-ho.</blockquote>

<h2 id="que-es" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què és una auditoria</span> <span class="bf-section-accent">de codi?</span></span>
</h2>

Consistix a llegir el codi i les dades de l'app en producció pensant en quins riscos té per al negoci. Per això, a més del repositori, mirem com es comporta en els mòbils dels vostres usuaris i com arriba cada versió a la botiga. Un codi ordenat que es penja en la mitat dels mòbils no està bé, i un de lleig que funciona i es publica sense ensurts potser no necessita grans canvis.

<div class="bf-highlight">
  Si l'app està en Google Play, la consola ja dona dades objectives. Google considera un <strong>comportament inadequat</strong> un índex d'errors percebuts per l'usuari per damunt de l'1,09 % o d'ANR (l'app deixa de respondre) per damunt del 0,47 %, de mitjana en els últims 28 dies. Per damunt d'eixos llindars, Play pot reduir la visibilitat de l'app i avisar en la seua fitxa (<a href="https://developer.android.com/google/play/vitals">Android vitals</a>).
</div>

<h2 id="que-es-revisa" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què es revisa</span> <span class="bf-section-accent">en una app?</span></span>
</h2>

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">01 · Arquitectura</p>
    <h3>Com està organitzada</h3>
    <p>Si cada part té una responsabilitat clara o si tot depén de tot. D'això depén quant costa cada canvi.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">02 · Estabilitat</p>
    <h3>Errors i ANR</h3>
    <p>Quines fallades són més freqüents, en quins mòbils i des de quina versió. Es creuen amb el codi per a trobar-ne la causa.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">03 · Seguretat</p>
    <h3>Dades i permisos</h3>
    <p>Com es guarden i s'envien les dades, quins permisos demana l'app i si hi ha claus dins del codi. Usem com a guia l'estàndard <a href="https://mas.owasp.org/MASVS/">OWASP MASVS</a>.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">04 · Publicació</p>
    <h3>D'un canvi a la botiga</h3>
    <p>Proves automàtiques, signatura, versions i requisits de Google Play. Quan publicar costa una vesprada, s'acaba publicant poc i amb presses.</p>
  </div>
</div>

També mirem el rendiment (arrancada, memòria, bateria) i les dependències: biblioteques antigues o sense manteniment que poden bloquejar la pròxima actualització obligatòria.

<h2 id="que-rebeu" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què rebeu</span> <span class="bf-section-accent">al final?</span></span>
</h2>

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Un informe clar</h3>
    <p>Cada problema explicat en llenguatge de negoci: què passa, a qui afecta i quin risc té.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Prioritats</h3>
    <p>Què arreglar primer, què pot esperar i què no paga la pena tocar.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Un pla amb hores</h3>
    <p>Estimació de cada millora perquè pugueu decidir amb números, amb nosaltres o amb qui vulgueu.</p>
  </div>
</div>

<h2 id="habitual" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Quins problemes apareixen</span> <span class="bf-section-accent">més sovint?</span></span>
</h2>

Cada app és diferent, però en Android ens trobem una vegada i una altra el mateix:

- Lògica de negoci ficada en les pantalles. Al principi funciona; amb el temps, cada canvi trenca alguna cosa en un altre lloc.
- Treball pesat en el fil principal: llegir dades o cridar el servidor sense passar-ho a segon pla, que és el que provoca els bloquejos (ANR).
- Biblioteques sense actualitzar des de fa anys, que impedixen pujar el nivell d'API que Google Play exigix cada agost.
- Claus i adreces de servidors dins del codi, que pot vore qualsevol que descomprimisca l'app.
- Publicació a mà i sense proves automàtiques, de manera que cada versió depén que algú se'n recorde de tot.

Detectat prompte, quasi tot això s'arregla sense drames. El que ix car és descobrir-ho amb l'app en producció i els usuaris queixant-se.

<h2 id="quan" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Quan convé</span> <span class="bf-section-accent">demanar-la?</span></span>
</h2>

<ol class="bf-steps">
  <li><strong>Abans de canviar de proveïdor.</strong> Per a saber què hereteu i negociar amb dades.</li>
  <li><strong>Abans d'una inversió o una venda.</strong> Qui compra o invertix preguntarà pel deute tècnic.</li>
  <li><strong>Quan pugen les queixes o les males ressenyes.</strong> Sobretot si Android vitals s'acosta als llindars.</li>
  <li><strong>Abans d'una funcionalitat gran.</strong> Construir sobre una base fràgil ix car.</li>
  <li><strong>Si l'app es va fer de pressa</strong>, amb IA o sense, i ningú l'ha revisada des d'aleshores.</li>
</ol>

Si el que dubteu és qui s'ocuparà de l'app després, mireu la nostra [consultoria Android](/va/consultoria-android/).

<h2 id="temps-preu" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">Quant dura</span> <span class="bf-section-accent">i quant costa?</span></span>
</h2>

Depén de la mida de l'app i de quant d'accés tingam. Treballem a 35 €/h + IVA, i una bossa de 10 hores (350 € + IVA) sol ser suficient per a un diagnòstic a fons d'una app Android mitjana. Abans de començar vos donem l'abast i el preu tancats. Els detalls estan en [casos i preus](/va/casos-i-preus/).

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--dark">
    <p class="bf-bento-label">Necessitem</p>
    <h3>Accés només de lectura</h3>
    <ul class="bf-bento-list">
      <li>Repositori del codi.</li>
      <li>Consola de Google Play.</li>
      <li>Eina d'errors, si la feu servir.</li>
    </ul>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">Garantim</p>
    <h3>Confidencialitat</h3>
    <p>Signem un acord abans de vore res, i el codi no ix dels vostres comptes.</p>
  </div>
</div>

<h2 id="despres" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">07</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què fer després</span> <span class="bf-section-accent">de l'informe?</span></span>
</h2>

Normalment comencem pel que més afecta els usuaris (errors i bloquejos) i pel que impedix publicar (requisits de Google Play, dependències). L'arquitectura ve després, a poc a poc i amb proves. Si no teniu un procés de publicació automàtic, muntar-lo sol ser el que més es nota en el dia a dia: ho expliquem en la [guia de CI/CD per a Android](/va/blog/guia-cicd-android-github-actions/).

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Següent pas</p>
      <h2 id="conclusio" class="bf-conclusion-heading">Saber què teniu abans de decidir</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Si teniu una app Android i no sabeu bé en quin estat està, comencem per ací. Vos direm també si no cal auditar res.</p>
      <p>Més informació en <a href="/va/consultoria-android/">consultoria Android</a> o <a href="https://cal.com/bitdesal/30min">reserveu 30 minuts</a>. Sense compromís.</p>
    </div>
  </div>
</section>

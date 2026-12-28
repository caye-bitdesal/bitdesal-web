---
title: "Metodologies de programació amb IA: quines hi ha i quina fem servir"
description: "Vibe coding, SDD, TDD amb IA, BMAD i més: quines metodologies de programació amb IA hi ha hui, quan servix cada una i per què combinem SDD amb maquetes."
pubDate: 2026-12-28
audience: "business"
author: "caye"
layout: "feature"
tags:
  - ia
  - desarrollo
  - ingenieria
keyword: "metodologies de programació amb IA"
heroImage: "/images/blog/metodologias-programacion-con-ia/hero.jpg"
ogImage: "/images/blog/metodologias-programacion-con-ia/hero.jpg"
titleHighlight: "quines hi ha i quina fem servir"
subtitle: "En dos anys s'ha passat del «demana-li-ho a la IA i a vore què ix» a mètodes amb nom propi. Estos són els que importen hui i la mescla que fem servir a Bitdesal."
faq:
  - q: "Quines metodologies de programació amb IA hi ha?"
    a: "Les més esteses són el vibe coding, el desenvolupament guiat per especificació (SDD), el TDD amb IA o «augmented coding», el desenvolupament guiat per context i els mètodes amb diversos agents com BMAD o els bucles autònoms. Totes caben dins del que hui s'anomena enginyeria agèntica."
  - q: "Quina diferència hi ha entre el vibe coding i l'SDD?"
    a: "En el vibe coding es descriu el que es vol i s'accepta el que genera la IA sense planificar ni revisar a fons. En l'SDD primer s'escriu una especificació amb criteris d'acceptació, i la IA programa a partir d'ella."
  - q: "Quina metodologia fa servir Bitdesal?"
    a: "Una mescla: SDD amb criteris d'acceptació per escrit, moltes maquetes i prototips visuals abans de programar, i comparació entre diverses plataformes d'IA per a generar el codi. Tot passa per proves automàtiques i revisió humana."
  - q: "Importa la metodologia si només encarreguem una aplicació?"
    a: "Sí. D'ella depén que el resultat es puga mantindre, que el preu no es dispare amb cada canvi i que una altra persona puga continuar el treball. Pregunteu sempre al proveïdor com treballa amb IA."
---

**El desenvolupament de programari assistit per IA** és programar amb l'ajuda d'assistents i agents que escriuen codi, proves i documentació. Per a la vostra empresa, això sol significar terminis més curts. Però només si algú amb experiència decidix com es construïx, revisa el que proposa la IA i respon del resultat.

Eixe «com» és la metodologia. En poc de temps n'han aparegut diverses amb nom propi, i no són intercanviables: unes valen per a un prototip d'una vesprada i altres per a un projecte que ha de durar anys.

<blockquote class="bf-pullquote">La IA escriu de pressa i pot generar alguna cosa que semble més o menys acceptable en minuts. Però l'important està davall: igual que en un edifici l'important no és només l'exterior sinó l'estructura, en el programari passa el mateix; és tan o més important el que no es veu que la façana.</blockquote>

<h2 id="nivells" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">Com hem arribat</span> <span class="bf-section-accent">fins ací?</span></span>
</h2>

Inicialment hi havia tres nivells, i es definien en funció de la capacitat d'assistència:

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Autocompletat</h3>
    <p>La IA suggerix la línia següent mentre algú programa. Estalvia teclejar, no canvia el projecte.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Assistent</h3>
    <p>Se li demana una funció o una prova i l'escriu sencera. Una persona la llig, la corregix i la integra.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Agents</h3>
    <p>La IA fa tasques de diversos passos: canvia fitxers, executa proves i proposa el resultat per a revisió.</p>
  </div>
</div>

Amb els agents, el repte va passar a ser com organitzar el treball amb la IA. El febrer de 2026, Andrej Karpathy, el mateix que va encunyar el terme *vibe coding*, va proposar anomenar **enginyeria agèntica** la manera professional de fer-ho: les persones quasi no escriuen codi, dirigixen i supervisen agents, i això exigix ofici i disciplina ([The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)). Les metodologies de baix són maneres diferents de posar en pràctica eixa idea.

<h2 id="metodologies" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">Quines metodologies</span> <span class="bf-section-accent">hi ha hui?</span></span>
</h2>

Ens quedem amb les sis més citades. Una bona comparativa de quasi totes està en [esta anàlisi de Bruce (heyuan110.com)](https://www.heyuan110.com/posts/ai/2026-03-11-ai-development-methodologies-compared/).

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">01 · Vibe coding</p>
    <h3>Demanar, mirar, repetir</h3>
    <p>Es descriu el que es vol, es prova el que ix i s'itera conversant, sense pla ni revisió del codi. Molt ràpid per a un prototip o una demo; es trenca quan el projecte creix.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">02 · SDD</p>
    <h3>Primer l'especificació</h3>
    <p>S'escriu què ha de fer el programari i com es comprova, i la IA programa a partir d'eixe document. Eines com Kiro d'Amazon o spec-kit de GitHub seguixen este flux.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">03 · TDD amb IA</p>
    <h3>Les proves manen</h3>
    <p>Kent Beck l'anomena <a href="https://www.kentbeck.com/summaries/augmented-coding-beyond-the-vibes/">«augmented coding»</a>: primer la prova, després el codi, i no s'accepta res que desactive proves o afegisca el que no s'ha demanat.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">04 · Guiat per context</p>
    <h3>Donar a la IA el que necessita</h3>
    <p>En lloc d'un document fix, en cada pas se li passa el codi, els errors i les captures rellevants. Flexible, però depén molt de qui el dirigix.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">05 · BMAD</p>
    <h3>Un equip d'agents</h3>
    <p>Diversos agents amb papers diferents (analista, producte, arquitectura, desenvolupament) generen cada document del procés. Molta traçabilitat; massa pesat per a projectes xicotets.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--dark">
    <p class="bf-bento-label">06 · Bucles autònoms</p>
    <h3>Treball durant la nit</h3>
    <p>Com el «Ralph Wiggum loop»: cada sessió de l'agent comença de zero i l'avanç es guarda en fitxers i commits. Útil per a tasques llargues i repetitives, no per a decisions de disseny.</p>
  </div>
</div>

<h2 id="sdd" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Per què l'especificació</span> <span class="bf-section-accent">no és suficient sola?</span></span>
</h2>

Per a projectes professionals, l'SDD és hui el més sòlid i és la nostra base, encara que té límits coneguts. Birgitta Böckeler, de Thoughtworks, va provar Kiro, spec-kit i Tessl i va distingir tres graus: l'especificació que s'usa per a una tasca i s'oblida, la que es manté junt al codi i la que substituïx el codi ([martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)).

<div class="bf-highlight">
  Les seues conclusions: per a un error xicotet, una eina va generar <strong>quatre històries d'usuari amb 16 criteris d'acceptació</strong>; revisar tant de text cansa més que revisar codi; i els agents de vegades ignoren l'especificació. El radar de Thoughtworks va deixar l'SDD en «avaluar» el novembre de 2025 per eixos motius (<a href="https://www.thoughtworks.com/radar/techniques/spec-driven-development">Thoughtworks Technology Radar</a>).
</div>

Escriure molt tampoc assegura que la IA entenga el mateix que vosaltres. Un document llarg admet diverses lectures, i una pantalla dibuixada deixa molt menys marge. Per això les maquetes pesen tant en la nostra manera de treballar.

<h2 id="bitdesal" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Quina mescla fem servir</span> <span class="bf-section-accent">a Bitdesal?</span></span>
</h2>

Nosaltres treballem així cada dia. Per això, i perquè tenim una formació i una experiència àmplies, sabem on la IA estalvia temps de veritat i on pot acabar fent malbé un projecte. La nostra manera de treballar combina estos passos:

<ol class="bf-steps">
  <li><strong>Especificació curta i verificable.</strong> Abans de programar, cada tasca té per escrit què ha de fer i com comprovem que està acabada. La mantenim curta perquè es llija de veritat.</li>
  <li><strong>Moltes maquetes i ajuda visual.</strong> Dibuixem les pantalles i els fluxos i vos els ensenyem abans d'escriure codi. Corregir una maqueta costa minuts; corregir una aplicació feta, dies.</li>
  <li><strong>Comparar plataformes per a generar el codi.</strong> No ens casem amb una sola eina: provem la mateixa tasca amb diversos assistents i models i ens quedem amb el millor resultat i el cost més raonable. Ho contem amb números en <a href="/va/blog/coste-modelos-ia-programar/">el cost dels models d'IA per a programar</a>.</li>
  <li><strong>Proves i revisió humana sempre.</strong> Cap canvi arriba al vostre projecte sense proves automàtiques i sense que una persona el llija.</li>
</ol>

<div class="bf-idea">
  <p class="bf-idea-label">Idea clau</p>
  <p>Cada peça cobrix un buit de les altres. L'especificació fixa què es construïx, les maquetes eviten malentesos abans de programar i comparar plataformes ens diu amb quina eina ix millor. Al final sempre hi ha una persona que revisa i respon del resultat.</p>
</div>

Els principis que hi ha darrere estan en el nostre [manifest més enllà del «vibe coding»](/va/blog/mas-alla-del-vibe-coding/), i un cas real del que passa sense criteris d'acceptació clars, en [la funció de 8 hores](/va/blog/insomnio-agentes-ia-funcion-sencilla/).

<h2 id="quina-triar" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Quina convé</span> <span class="bf-section-accent">a cada projecte?</span></span>
</h2>

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Una prova d'idea</h3>
    <p>Vibe coding o context, en hores. Servix per a decidir si seguir; no per a posar en producció.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Una eina interna o app</h3>
    <p>SDD lleuger, maquetes i proves. És el que fem servir en la majoria de projectes.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Un sistema gran o regulat</h3>
    <p>SDD més estricte, TDD i, si hi ha molts equips, mètodes amb traçabilitat com BMAD.</p>
  </div>
</div>

<h2 id="proveidor" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què preguntar</span> <span class="bf-section-accent">al vostre proveïdor?</span></span>
</h2>

Si aneu a encarregar programari, no cal que conegueu tots estos noms. N'hi ha prou amb quatre preguntes:

- Quina metodologia feu servir amb la IA i per què eixa per a este projecte?
- Vorem maquetes o prototips abans que escrigueu el codi?
- Quines proves automàtiques tindrà i qui revisa cada canvi?
- El codi, els repositoris i els comptes estaran a nom de la nostra empresa?

Si la resposta a la primera és «li ho demanem a la IA i ho ajustem», és vibe coding, encara que no l'anomenen així. Si voleu saber quant costa treballar d'una altra manera, ho expliquem en [et pots permetre el desenvolupament assistit per IA?](/va/blog/puedes-permitirte-desarrollo-asistido-ia/) i en [casos i preus](/va/casos-i-preus/).

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Següent pas</p>
      <h2 id="conclusio" class="bf-conclusion-heading">Com plantejaríem el vostre projecte</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Si teniu un projecte en ment, vos ensenyem com el plantejaríem: especificació, primeres maquetes i quines plataformes provaríem. Més informació en <a href="/va/consultoria-software/">consultoria de programari</a>.</p>
      <p><a href="https://cal.com/bitdesal/30min">Reserveu 30 minuts</a> i ho mirem. Sense compromís.</p>
    </div>
  </div>
</section>

---
title: "El cost dels models d'IA per a programar: què pague i què canviaria"
description: "Quant costen de veritat els models d'IA per a programar: preu per tasca, revisió de pull requests amb dades reals i quin model compensa en cada pas."
pubDate: 2026-12-16
audience: technical
author: caye
layout: feature
tags:
  - agentes-ia
  - android
  - desarrollo-asistido
keyword: "cost dels models d'IA"
heroImage: /images/blog/coste-modelos-ia-programar/hero.jpg
ogImage: /images/blog/coste-modelos-ia-programar/hero.jpg
titleHighlight: 'què pague i què canviaria'
subtitle: "Treballe amb agents d'IA tots els dies. He comparat la meua manera de treballar amb proves públiques i amb la meua pròpia factura per a saber si trie bé."
faq:
  - q: 'Quant costa una tasca de programació amb IA?'
    a: "En la prova de Cursor, des de menys de 0,50 € fins a més de 10 € per tasca, segons el model i el nivell d'esforç. Són preus d'API i per intent, isca bé o malament."
  - q: 'Quant costa revisar una pull request amb IA?'
    a: 'En el nostre projecte Tabala, uns 0,10 € per pull request amb Gemini 3.6 Flash, comptant quasi tres execucions per cada una. Des de gener de 2027, quan Google dobla la tarifa, serien uns 0,19 €.'
  - q: "Quina diferència hi ha entre el model i l'agent?"
    a: "El model és el que pensa: Gemini, Claude o GPT. L'agent és el programa que l'envolta, com Cursor o Claude Code: obri fitxers, executa ordres i li torna els errors. Tots dos influeixen en la factura."
  - q: "Quin model d'IA és millor per a Android?"
    a: 'No hi ha un guanyador clar. La prova de Google només té 30 tasques i els primers estan massa prop. Convé provar dos o tres models amb tasques del teu propi projecte.'
---

Cada setmana ix un model nou que promet programar millor. Jo faig apps Android i webs amb agents d'IA a diari: escric l'especificació, els agents teclegen quasi tot i jo decidisc què s'integra. Volia saber si la meua combinació de models és bona o si estic **pagant de més per costum**.

Use Cursor dins d'Android Studio per a Android i Kotlin Multiplatform, Claude Code per a planificar i per a web, i Gemini en GitHub Actions per a revisar pull requests.

<blockquote class="bf-pullquote">El model decideix més de la mitat de la factura, però només una quarta part del resultat.</blockquote>

<h2 id="que-es-una-tasca" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què és una tasca</span> <span class="bf-section-accent">i per què pagues per llegir</span></span>
</h2>

Tots els preus d'este article són per tasca. Una tasca és **un encàrrec a un agent**, des que escrius el missatge fins que diu que ha acabat: arregla este bug, afig esta opció, explica per què falla açò. Una funció completa pot necessitar-ne diverses.

Els models cobren per token, un tros de text d'[uns quatre caràcters](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). I l'agent torna a llegir la conversa i el codi en cada pas. En [una prova amb Gemini 4 Neon](https://www.orcarouter.ai/blog/gemini-4-neon-coding-agent-index) al màxim esforç, una tasca mitjana va gastar 13,8 milions de tokens en 177 passos. El 99 % era lectura. Cost: uns 6,40 €.

Amb un encàrrec més corrent el preu baixa molt. Açò és el que donen de si 10 €:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/ten-va.webp" alt="Tasques que pagues amb 10 euros: Composer 2.5, 16; DeepSeek V4.1 Flash, 11; GPT-6.2 Sol, 6,4; GPT-6.3 Astra, 5,8; Gemini 4 Neon, 3,5; Claude Opus 5.5, 2,8" width="1600" height="498" loading="lazy" />
  <figcaption>Intents, no encerts. * Dades de la versió anterior de la prova.</figcaption>
</figure>

<h2 id="resultat-i-factura" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">Què decideix el resultat</span> <span class="bf-section-accent">i què decideix la factura</span></span>
</h2>

Quasi tota la conversa gira entorn del model. Els estudis apunten a un altre lloc: **especificar bé i tindre bons tests pesa més**. Quan uns investigadors [van llevar els requisits](https://arxiv.org/pdf/2509.16941) d'un conjunt de tasques, els mateixos models van resoldre més o menys un terç de les que resolien abans.

Amb la factura passa al contrari:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/pesos-va.webp" alt="Pes de cada factor. En el resultat: especificació 28 %, tests 16 %, context 18 %, agent 10 %, model 27 %. En el cost: especificació 8 %, tests 10 %, context 5 %, agent 21 %, model 57 %" width="1600" height="1070" loading="lazy" />
  <figcaption>Estimació pròpia a partir d'estudis publicats. Els percentatges estan arredonits.</figcaption>
</figure>

Ningú ha mesurat els cinc factors junts, així que pren-ho com una guia. He comparat quant pot canviar cada un el preu d'una mateixa tasca:

| Factor | La mateixa tasca pot costar | Què es va comparar |
| --- | --- | --- |
| **Especificació** | 1,3 vegades | [Una història d'usuari solta](https://arxiv.org/pdf/2608.25399) i una especificació completa |
| **Tests** | D'1 a 2 vegades | [Agents que escriuen els seus propis tests](https://arxiv.org/html/2602.07900v2) o no, en tokens |
| **Context i skills** | 1,2 vegades | [Amb i sense fitxer de context](https://gethrbr.com/blog/is-agents-md-useful) |
| **Agent** (Cursor, Claude Code) | D'1 a 4 vegades | [El més barat i el més car](https://arxiv.org/html/2610.04433v2) amb el mateix model |
| **Model** | 7 vegades | [El més barat i el més car de dotze](https://arxiv.org/html/2604.22750) amb el mateix agent |

La dada menys segura és la de l'agent. [Un altre estudi](https://arxiv.org/html/2607.22585v1) en va trobar un que gastava 40 vegades més tokens que un altre; el vaig deixar fora per extrem, però amb ell pesaria quasi tant com el model. I hi ha un comandament que no ix en el gràfic: passar de l'esforç baix al màxim [va multiplicar el cost](https://arxiv.org/pdf/2608.25399) entre quatre i sis vegades.

<div class="bf-idea">
  <p class="bf-idea-label">La idea clau</p>
  <p class="bf-idea-text">Una bona especificació pesa tant com el model en el resultat i quasi gens en la factura. És el més barat que pots millorar.</p>
</div>

<h2 id="models-per-a-programar" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Escriure codi:</span> <span class="bf-section-accent">quin model compensa</span></span>
</h2>

Cada línia és un model amb nivells d'esforç cada vegada més alts. GPT-6.2 Sol al màxim, GPT-6.3 Astra en mitjà i Gemini 4 Neon en mitjà trauen quasi la mateixa nota, però **Sol i Astra costen prou menys**.

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/curvas-va.webp" alt="Puntuació i cost per tasca: GPT-6.2 Sol al màxim, 1,56 euros; GPT-6.3 Astra en mitjà, 1,73; Gemini 4 Neon en mitjà, 2,86; DeepSeek V4.1 Flash, 48 % per 0,91; Composer 2.5, 28 % per 0,63" width="1600" height="906" loading="lazy" />
  <figcaption><a href="https://roo3.co/en/ai-benchmark/">CursorBench 4.1</a>. * Els punts buits són de la <a href="https://aicoder.com/news/news-20261026-cursor-deepseek-v4-1-flash-cursorbench-cost-frontier">versió 4.0</a>, perquè la 4.1 no inclou eixos dos models.</figcaption>
</figure>

En Android cal mirar un poc més. Models que empaten en tasques curtes de Kotlin se separen molt en les llargues:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/kotlin-va.webp" alt="Tasques llargues d'Android i tasques de Kotlin resoltes: Claude Opus 5.5, 37 % i 75 %; GPT-6.1 Sol, 29 % i 70 %; Claude Sonnet 5.5, 40 % i 68 %; DeepSeek V4.1 Flash, 17 % i 68 %; Kimi K3, 12 % i 67 %" width="1600" height="614" loading="lazy" />
  <figcaption><a href="https://developer.android.com/bench">Android Bench 2.0</a> i <a href="https://kotlinlang.org/benchmark/">Kotlin Benchmark 2.0</a>. Gemini 4 Neon va resoldre el 33 % de les tasques d'Android i no té resultat en Kotlin.</figcaption>
</figure>

Per això a DeepSeek li donaria un arreglament menut, però no una funció sencera. I amb només 30 tasques d'Android, els primers estan massa prop per a nomenar un guanyador.

<h2 id="revisar-pull-requests" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Revisar pull requests:</span> <span class="bf-section-accent">el que pague de veritat</span></span>
</h2>

Ací tinc factura pròpia. En **Tabala**, un dels nostres projectes, un script crida Gemini 3.6 Flash amb cada push a una pull request. En una setmana van ser 11 pull requests i 31 crides, una d'elles fallida. Google va cobrar **prop d'1 €**.

Ix a uns 0,03 € per execució i 0,10 € per pull request. Amb els mateixos tokens, altres models costarien açò:

| Model | Setmana | Per execució | Per pull request |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash (hora punta) | 0,37 € | 0,01 € | 0,03 € |
| **Gemini 3.6 Flash, hui** | 1,05 € | 0,03 € | 0,10 € |
| Gemini 3.6 Flash, des de gener de 2027 | 2,10 € | 0,07 € | 0,19 € |
| Kimi K3.1 Pro | 2,80 € | 0,09 € | 0,25 € |

Són preus de tarifa, i un altre model no gastaria exactament els mateixos tokens. Així i tot, a este volum **el preu quasi no importa**. El que importa és quants bugs troba:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/review-va.webp" alt="Bugs trobats en 30 pull requests: GPT-6.3 Astra 59 %, Kimi K3.1 Pro 52 %, Muse Ember 1.1 42 %, DeepSeek V4.1 Flash 38 %, GPT-6.1 Sol 31 %, Claude Opus 5.5 30 %, Claude Sonnet 5.5 27 %, Gemini 3.8 Flash 11 %" width="1600" height="670" loading="lazy" />
  <figcaption>Prova de <a href="https://kodus.io/en/best-llms-for-code-review/">Kodus</a>, que ven una ferramenta de revisió. Els resultats poden moure's uns 20 punts.</figcaption>
</figure>

El meu revisor, Gemini 3.6 Flash, no està en la prova. El seu germà més nou va trobar un de cada deu bugs; DeepSeek, més del triple. Els projectes analitzats no inclouen Kotlin ni Android, així que abans de canviar provaria els dos alhora en les mateixes pull requests.

<div class="bf-highlight">
  <strong>Abans de canviar de model, mira on va el codi.</strong> Si és d'un client, pregunta-li abans d'enviar-lo a DeepSeek o a Kimi.
</div>

Si vols muntar una cosa pareguda, ho expliquem en la [guia de CI/CD per a Android amb revisió amb IA](/va/blog/guia-cicd-android-github-actions/).

<h2 id="que-canviaria" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Pas a pas:</span> <span class="bf-section-accent">què use i què canviaria</span></span>
</h2>

He aplicat la mateixa regla a tots els fabricants: si la diferència és menuda, la tracte com un empat i trie el que menys gasta dels plans que ja pague.

| Pas | Ara | M'encaixaria millor | Per què |
| --- | --- | --- | --- |
| Planificar | Claude Opus | Igual | Astra raona un poc millor, però Opus ja el pague |
| Esborrany de l'especificació | Grok 4.6 | **GPT-6.2 Sol** | Raona molt millor i continua sent barat |
| Codi Android i KMP | Gemini 4 Neon | **GPT-6.3 Astra**, esforç mitjà | Quasi la mateixa nota per un 39 % menys |
| Tasques Android més difícils | Gemini 4 Neon | **GPT-6.3 Astra**, esforç alt | El mateix. Si s'encalla, Neon o Opus |
| Agent de tests | Composer 2.5 | Igual | No gasta la quota dels models cars |
| Revisió de pull requests | Gemini 3.6 Flash | **DeepSeek V4.1 Flash** | Troba molts més bugs que Gemini 3.8 Flash |
| Revisions grans o delicades | Gemini 3.6 Flash | **Kimi K3.1 Pro** | El segon que més bugs troba |
| Jutjar els comentaris | Composer 2.5 | **GPT-6.1 Sol** | Va encertar en el 93 % dels seus propis comentaris |
| Arreglaments menuts | Composer 2.5 | Igual | Té quota pròpia |
| Seguretat | Composer 2.5 | **Kimi K3.1 Pro** | Bon buscador de bugs; no vaig trobar una prova només de seguretat |
| Rendiment | Composer 2.5 | Igual | Qui mesura és l'Android CLI |
| Web | Claude Opus | Igual | Astra puntua més, però així reserve Cursor per a Android |

No ho canviaria tot de colp. L'orde seria este:

<ol class="bf-steps">
  <li><strong>La revisió de pull requests.</strong> És la part més fluixa del meu flux i la més barata de provar.</li>
  <li><strong>Una setmana d'Astra i Sol davant de Neon.</strong> Astra encara no té resultat publicat en Android, així que toca comprovar-ho en projectes propis.</li>
  <li><strong>Un altre model per a les especificacions.</strong> És el pas que més influeix en tota la resta.</li>
</ol>

<h2 id="fins-on-fiar-se" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">Fins on</span> <span class="bf-section-accent">fiar-se d'estos números</span></span>
</h2>

- Moltes d'estes proves les publiquen empreses que venen alguna cosa.
- Mesuren el model junt amb el seu agent, i cap usa Android Studio amb l'Android CLI i les meues skills.
- Cada prova definix la tasca a la seua manera. Compara preus dins d'un gràfic, no entre gràfics.
- Són preus d'API sense IVA, passats de dòlars al [canvi del BCE del 15 de desembre de 2026](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html) (1 € = 1,0733 $). Amb una subscripció pagues d'una altra manera.

Cap model arregla un encàrrec mal explicat. Ja ho vaig comprovar amb [un selector d'idioma que havia de portar dues hores i en va portar dotze](/va/blog/insomnio-agentes-ia-funcion-sencilla/): el model era bo; el que faltava era una llista tancada de què significava «fet».

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Conclusió</p>
      <h2 class="bf-conclusion-heading">Primer l'especificació, després el model</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Triar bé el model baixa la factura. Especificar bé i llegir els tests millora el resultat. El meu pas següent és donar les mateixes 20 tasques dels meus projectes a diversos models i comparar tests superats, correccions, temps i cost.</p>
      <p>Si vols posar orde en la despesa d'IA del teu equip, mira <a href="/va/blog/puedes-permitirte-desarrollo-asistido-ia/">quan compensa el desenvolupament assistit</a>, la nostra <a href="/va/consultoria-ia/">consultoria d'IA</a> o el <a href="/va/consultoria-android/">desenvolupament d'apps Android</a>.</p>
    </div>
  </div>
</section>

---
title: 'Tekoälymallien hinta ohjelmoinnissa: mitä maksan ja mitä muuttaisin'
description: 'Mitä tekoälymallit oikeasti maksavat ohjelmoinnissa: hinta tehtävää kohti, pull requestien katselmointi todellisin luvuin ja mikä malli kannattaa missäkin vaiheessa.'
pubDate: 2026-12-16
audience: technical
author: caye
layout: feature
tags:
  - agentes-ia
  - android
  - desarrollo-asistido
keyword: 'tekoälymallien hinta'
heroImage: /images/blog/coste-modelos-ia-programar/hero.jpg
ogImage: /images/blog/coste-modelos-ia-programar/hero.jpg
titleHighlight: 'mitä maksan ja mitä muuttaisin'
subtitle: 'Työskentelen tekoälyagenttien kanssa joka päivä. Vertasin työtapaani julkisiin testeihin ja omaan laskuuni selvittääkseni, valitsenko oikein.'
faq:
  - q: 'Paljonko yksi ohjelmointitehtävä tekoälyllä maksaa?'
    a: 'Cursorin testissä alle 0,50 eurosta yli 10 euroon tehtävältä mallin ja tehotason mukaan. Hinnat ovat API-hintoja yritystä kohti, onnistui se tai ei.'
  - q: 'Paljonko pull requestin katselmointi tekoälyllä maksaa?'
    a: 'Tabala-projektissamme noin 0,10 € pull requestia kohti Gemini 3.6 Flashilla, kun ajoja on lähes kolme kutakin kohti. Tammikuusta 2027 alkaen, kun Google kaksinkertaistaa hinnan, se olisi noin 0,19 €.'
  - q: 'Mitä eroa on mallilla ja agentilla?'
    a: 'Malli ajattelee: Gemini, Claude tai GPT. Agentti on ohjelma sen ympärillä, kuten Cursor tai Claude Code: se avaa tiedostoja, ajaa komentoja ja palauttaa virheet mallille. Molemmat vaikuttavat laskuun.'
  - q: 'Mikä tekoälymalli on paras Androidille?'
    a: 'Selvää voittajaa ei ole. Googlen testissä on vain 30 tehtävää, ja kärki on liian tasainen. Kokeile kahta tai kolmea mallia oman projektisi tehtävillä.'
---

Joka viikko julkaistaan uusi malli, joka lupaa ohjelmoida paremmin. Teen Android-sovelluksia ja verkkosivuja tekoälyagenttien kanssa päivittäin: kirjoitan spesifikaation, agentit kirjoittavat suurimman osan koodista ja minä päätän, mitä yhdistetään. Halusin tietää, onko malliyhdistelmäni hyvä vai **maksanko liikaa tottumuksesta**.

Käytän Cursoria Android Studiossa Androidiin ja Kotlin Multiplatformiin, Claude Codea suunnitteluun ja verkkotyöhön sekä Geminiä GitHub Actionsissa pull requestien katselmointiin.

<blockquote class="bf-pullquote">Malli ratkaisee yli puolet laskusta, mutta vain noin neljänneksen tuloksesta.</blockquote>

<h2 id="mika-on-tehtava" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">Mikä on tehtävä</span> <span class="bf-section-accent">ja miksi maksat lukemisesta</span></span>
</h2>

Kaikki tämän artikkelin hinnat ovat tehtävää kohti. Tehtävä on **yksi pyyntö agentille** viestistäsi siihen asti, kun agentti sanoo olevansa valmis: korjaa tämä bugi, lisää tämä valinta, selitä miksi tämä kaatuu. Kokonainen ominaisuus voi vaatia useita.

Mallit veloittavat tokeneista, jotka ovat [noin neljän merkin](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) tekstinpätkiä. Lisäksi agentti lukee keskustelun ja koodin uudelleen joka askeleella. [Eräässä Gemini 4 Neonin testissä](https://www.orcarouter.ai/blog/gemini-4-neon-coding-agent-index) suurimmalla teholla keskimääräinen tehtävä kulutti 13,8 miljoonaa tokenia 177 askeleessa. Siitä 99 % oli lukemista. Hinta oli noin 6,40 €.

Tavallisempi pyyntö maksaa paljon vähemmän. Näin pitkälle 10 € riittää:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/ten-fi.webp" alt="Tehtävät, jotka 10 euroa kattaa: Composer 2.5, 16; DeepSeek V4.1 Flash, 11; GPT-6.2 Sol, 6,4; GPT-6.3 Astra, 5,8; Gemini 4 Neon, 3,5; Claude Opus 5.5, 2,8" width="1600" height="498" loading="lazy" />
  <figcaption>Yrityksiä, ei onnistumisia. * Testin vanhemmasta versiosta.</figcaption>
</figure>

<h2 id="tulos-ja-lasku" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">Mikä ratkaisee tuloksen</span> <span class="bf-section-accent">ja mikä laskun</span></span>
</h2>

Suurin osa keskustelusta koskee mallia. Tutkimukset osoittavat muualle: **selkeä spesifikaatio ja hyvät testit painavat enemmän**. Kun tutkijat [poistivat vaatimukset](https://arxiv.org/pdf/2509.16941) joukosta tehtäviä, samat mallit ratkaisivat enää noin kolmanneksen aiemmasta määrästä.

Laskussa asia on päinvastoin:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/pesos-fi.webp" alt="Tekijöiden painoarvo. Tuloksessa: spesifikaatio 28 %, testit 16 %, konteksti 18 %, agentti 10 %, malli 27 %. Kustannuksissa: spesifikaatio 8 %, testit 10 %, konteksti 5 %, agentti 21 %, malli 57 %" width="1600" height="1070" loading="lazy" />
  <figcaption>Oma arvioni julkaistujen tutkimusten pohjalta. Prosentit on pyöristetty.</figcaption>
</figure>

Kukaan ei ole mitannut kaikkia viittä tekijää yhdessä, joten pidä tätä suuntaa antavana. Vertasin, kuinka paljon kukin voi muuttaa saman tehtävän hintaa:

| Tekijä | Sama tehtävä voi maksaa | Mitä verrattiin |
| --- | --- | --- |
| **Spesifikaatio** | 1,3-kertaisesti | [Pelkkää käyttäjätarinaa](https://arxiv.org/pdf/2608.25399) ja täyttä spesifikaatiota |
| **Testit** | 1–2-kertaisesti | [Kirjoittaako agentti omat testinsä](https://arxiv.org/html/2602.07900v2) vai ei, tokeneina |
| **Konteksti ja skillit** | 1,2-kertaisesti | [Kontekstitiedoston kanssa ja ilman](https://gethrbr.com/blog/is-agents-md-useful) |
| **Agentti** (Cursor, Claude Code) | 1–4-kertaisesti | [Halvinta ja kalleinta](https://arxiv.org/html/2610.04433v2) samalla mallilla |
| **Malli** | 7-kertaisesti | [Kahdentoista mallin halvinta ja kalleinta](https://arxiv.org/html/2604.22750) samassa agentissa |

Epävarmin luku koskee agenttia. [Toisessa tutkimuksessa](https://arxiv.org/html/2607.22585v1) yksi agentti kulutti 40 kertaa enemmän tokeneita kuin toinen. Jätin sen pois, koska se on niin äärimmäinen, mutta sen kanssa agentti painaisi lähes yhtä paljon kuin malli. Yksi säätö puuttuu kaaviosta: siirtyminen pienimmästä tehosta suurimpaan [nosti hinnan](https://arxiv.org/pdf/2608.25399) 4–6-kertaiseksi.

<div class="bf-idea">
  <p class="bf-idea-label">Avainajatus</p>
  <p class="bf-idea-text">Hyvä spesifikaatio painaa tuloksessa yhtä paljon kuin malli, mutta laskussa tuskin lainkaan. Se on halvin asia, jota voit parantaa.</p>
</div>

<h2 id="mallit-ohjelmointiin" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Koodin kirjoittaminen:</span> <span class="bf-section-accent">mikä malli kannattaa</span></span>
</h2>

Jokainen viiva on yksi malli kasvavilla tehotasoilla. GPT-6.2 Sol suurimmalla teholla, GPT-6.3 Astra keskiteholla ja Gemini 4 Neon keskiteholla saavat lähes samat pisteet, mutta **Sol ja Astra maksavat selvästi vähemmän**.

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/curvas-fi.webp" alt="Pisteet ja hinta tehtävää kohti: GPT-6.2 Sol suurimmalla teholla, 1,56 euroa; GPT-6.3 Astra keskiteholla, 1,73; Gemini 4 Neon keskiteholla, 2,86; DeepSeek V4.1 Flash, 48 % hintaan 0,91; Composer 2.5, 28 % hintaan 0,63" width="1600" height="906" loading="lazy" />
  <figcaption><a href="https://roo3.co/en/ai-benchmark/">CursorBench 4.1</a>. * Ontot pisteet ovat <a href="https://aicoder.com/news/news-20261026-cursor-deepseek-v4-1-flash-cursorbench-cost-frontier">versiosta 4.0</a>, koska 4.1 ei sisällä näitä kahta mallia.</figcaption>
</figure>

Androidia pitää katsoa tarkemmin. Mallit, jotka ovat tasoissa lyhyissä Kotlin-tehtävissä, eroavat pitkissä selvästi:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/kotlin-fi.webp" alt="Ratkaistut pitkät Android-tehtävät ja Kotlin-tehtävät: Claude Opus 5.5, 37 % ja 75 %; GPT-6.1 Sol, 29 % ja 70 %; Claude Sonnet 5.5, 40 % ja 68 %; DeepSeek V4.1 Flash, 17 % ja 68 %; Kimi K3, 12 % ja 67 %" width="1600" height="614" loading="lazy" />
  <figcaption><a href="https://developer.android.com/bench">Android Bench 2.0</a> ja <a href="https://kotlinlang.org/benchmark/">Kotlin Benchmark 2.0</a>. Gemini 4 Neon ratkaisi 33 % Android-tehtävistä, eikä sillä ole Kotlin-tulosta.</figcaption>
</figure>

Siksi antaisin DeepSeekille pienen korjauksen mutta en kokonaista ominaisuutta. Ja kun Android-tehtäviä on vain 30, kärki on liian tasainen voittajan nimeämiseen.

<h2 id="pull-requestien-katselmointi" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Pull requestien katselmointi:</span> <span class="bf-section-accent">mitä oikeasti maksan</span></span>
</h2>

Tästä minulla on oma lasku. **Tabalassa**, yhdessä projekteistamme, skripti kutsuu Gemini 3.6 Flashia jokaisella pushilla pull requestiin. Yhden viikon aikana kertyi 11 pull requestia ja 31 kutsua, joista yksi epäonnistui. Google veloitti **noin euron**.

Se tekee noin 0,03 € ajoa ja 0,10 € pull requestia kohti. Samoilla tokeneilla muut mallit maksaisivat näin:

| Malli | Viikko | Ajoa kohti | Pull requestia kohti |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash (ruuhka-aika) | 0,37 € | 0,01 € | 0,03 € |
| **Gemini 3.6 Flash, nyt** | 1,05 € | 0,03 € | 0,10 € |
| Gemini 3.6 Flash, tammikuusta 2027 | 2,10 € | 0,07 € | 0,19 € |
| Kimi K3.1 Pro | 2,80 € | 0,09 € | 0,25 € |

Nämä ovat listahintoja, eikä toinen malli kuluttaisi täsmälleen samaa määrää tokeneita. Silti tällä määrällä **hinnalla ei juuri ole väliä**. Tärkeää on, kuinka monta bugia malli löytää:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/review-fi.webp" alt="Löydetyt bugit 30 pull requestissa: GPT-6.3 Astra 59 %, Kimi K3.1 Pro 52 %, Muse Ember 1.1 42 %, DeepSeek V4.1 Flash 38 %, GPT-6.1 Sol 31 %, Claude Opus 5.5 30 %, Claude Sonnet 5.5 27 %, Gemini 3.8 Flash 11 %" width="1600" height="670" loading="lazy" />
  <figcaption>Testin teki <a href="https://kodus.io/en/best-llms-for-code-review/">Kodus</a>, joka myy katselmointityökalua. Tulokset voivat heilahtaa noin 20 prosenttiyksikköä.</figcaption>
</figure>

Oma katselmoijani Gemini 3.6 Flash ei ole testissä. Sen uudempi sisarmalli löysi joka kymmenennen bugin, DeepSeek yli kolme kertaa enemmän. Testin projekteissa ei ole Kotlinia eikä Androidia, joten ennen vaihtoa ajaisin molempia samoilla pull requesteilla.

<div class="bf-highlight">
  <strong>Ennen mallin vaihtamista tarkista, minne koodi menee.</strong> Jos se on asiakkaan koodia, kysy lupa ennen kuin lähetät sen DeepSeekille tai Kimille.
</div>

Jos haluat rakentaa jotain vastaavaa, kerromme siitä [Androidin CI/CD-oppaassa, jossa tekoäly katselmoi](/fi/blog/guia-cicd-android-github-actions/).

<h2 id="mita-muuttaisin" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Vaihe vaiheelta:</span> <span class="bf-section-accent">mitä käytän ja mitä muuttaisin</span></span>
</h2>

Sovelsin samaa sääntöä kaikkiin valmistajiin: jos ero on pieni, pidän sitä tasapelinä ja valitsen sen, joka kuluttaa vähiten jo maksamistani tilauksista.

| Vaihe | Nyt | Sopisi paremmin | Miksi |
| --- | --- | --- | --- |
| Suunnittelu | Claude Opus | Sama | Astra päättelee hieman paremmin, mutta maksan jo Opuksesta |
| Spesifikaation luonnos | Grok 4.6 | **GPT-6.2 Sol** | Päättelee paljon paremmin ja on yhä halpa |
| Android- ja KMP-koodi | Gemini 4 Neon | **GPT-6.3 Astra**, keskiteho | Lähes samat pisteet 39 % halvemmalla |
| Vaikeimmat Android-tehtävät | Gemini 4 Neon | **GPT-6.3 Astra**, korkea teho | Sama syy. Jos se juuttuu, Neon tai Opus |
| Testausagentti | Composer 2.5 | Sama | Ei kuluta kalliiden mallien kiintiötä |
| Pull requestien katselmointi | Gemini 3.6 Flash | **DeepSeek V4.1 Flash** | Löytää paljon enemmän bugeja kuin Gemini 3.8 Flash |
| Suuret tai riskialttiit katselmoinnit | Gemini 3.6 Flash | **Kimi K3.1 Pro** | Toiseksi paras löytämään bugeja |
| Kommenttien arviointi | Composer 2.5 | **GPT-6.1 Sol** | 93 % sen omista kommenteista oli oikein |
| Pienet korjaukset | Composer 2.5 | Sama | Sillä on oma kiintiö |
| Tietoturva | Composer 2.5 | **Kimi K3.1 Pro** | Hyvä löytämään bugeja; pelkkää tietoturvatestiä en löytänyt |
| Suorituskyky | Composer 2.5 | Sama | Mittaamisen hoitaa Android CLI |
| Verkkokoodi | Claude Opus | Sama | Astra saa enemmän pisteitä, mutta näin Cursor säästyy Androidille |

En vaihtaisi kaikkea kerralla. Järjestys olisi tämä:

<ol class="bf-steps">
  <li><strong>Pull requestien katselmointi.</strong> Se on työnkulkuni heikoin kohta ja halvin kokeilla.</li>
  <li><strong>Viikko Astraa ja Solia Neonia vastaan.</strong> Astralla ei ole vielä julkaistua Android-tulosta, joten se pitää tarkistaa omissa projekteissa.</li>
  <li><strong>Toinen malli spesifikaatioihin.</strong> Se vaihe vaikuttaa eniten kaikkeen muuhun.</li>
</ol>

<h2 id="voiko-lukuihin-luottaa" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">Kuinka paljon</span> <span class="bf-section-accent">lukuihin voi luottaa</span></span>
</h2>

- Monet näistä testeistä julkaisee yritys, jolla on jotain myytävää.
- Ne mittaavat mallia yhdessä agentin kanssa, eikä yksikään käytä Android Studiota Android CLI:n ja omien skillieni kanssa.
- Jokainen testi määrittelee tehtävän omalla tavallaan. Vertaa hintoja kaavion sisällä, ei kaavioiden välillä.
- Hinnat ovat API-hintoja ilman arvonlisäveroa, muunnettu dollareista [EKP:n kurssilla 15.12.2026](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html) (1 € = 1,0733 $). Tilauksella maksat eri tavalla.

Mikään malli ei korjaa huonosti selitettyä pyyntöä. Opin sen [kielivalitsimesta, jonka piti viedä kaksi tuntia ja joka vei kaksitoista](/fi/blog/insomnio-agentes-ia-funcion-sencilla/): malli oli hyvä, mutta puuttui suljettu lista siitä, mitä «valmis» tarkoittaa.

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Yhteenveto</p>
      <h2 class="bf-conclusion-heading">Ensin spesifikaatio, sitten malli</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Oikea malli pienentää laskua. Selkeä spesifikaatio ja testien lukeminen parantavat tulosta. Seuraavaksi annan samat 20 tehtävää omista projekteistani usealle mallille ja vertaan läpäistyjä testejä, korjauksia, aikaa ja hintaa.</p>
      <p>Jos haluat tiimisi tekoälykulut hallintaan, katso <a href="/fi/blog/puedes-permitirte-desarrollo-asistido-ia/">milloin tekoälyavusteinen kehitys kannattaa</a>, <a href="/fi/consultoria-ia/">tekoälykonsultointimme</a> tai <a href="/fi/consultoria-android/">Android-sovelluskehityksemme</a>.</p>
    </div>
  </div>
</section>

---
title: 'App code audit: what it checks and when to ask for one'
description: 'Application code audit: what gets reviewed (architecture, crashes, security, release), what you receive and when it pays off. Book 30 min free.'
pubDate: 2026-12-28
audience: technical
author: caye
layout: feature
tags:
  - android
  - auditoria
  - calidad
keyword: 'application code audit'
heroImage: /images/blog/auditoria-codigo-app/hero.jpg
ogImage: /images/blog/auditoria-codigo-app/hero.jpg
titleHighlight: 'what it checks and when to ask for one'
subtitle: 'What a code audit looks at in a mobile app, what report you are left holding and when it is worth paying for.'
faq:
  - q: 'What is an application code audit?'
    a: 'An external review of the code and of how the app is built and released. It looks at architecture, stability, security, performance and the release process, and ends in a prioritised report.'
  - q: 'How long does a code audit take?'
    a: 'It depends on the size of the app. A review of a medium-sized Android app usually fits in a few days of work. We give you a fixed scope and price before starting.'
  - q: 'Do you need access to our code?'
    a: 'Yes, read-only, to the repository and, if possible, to the Google Play Console and your crash reporting tool. We sign a confidentiality agreement first and do not copy the code outside your accounts.'
  - q: 'Does the audit fix the problems?'
    a: 'No: it finds them and ranks them by impact. Afterwards you can fix them with your own team, another provider or us.'
---

**An application code audit** is an external review of how the app is built: its architecture, stability, security and how it is released. What you get is a list of problems ranked by what they cost you, with a plan to solve them. Code style only comes into it when it affects that.

We talk mostly about Android apps, which is where Caye spent years working as a Lead Android Developer, although nearly all of it applies to any mobile app.

<blockquote class="bf-pullquote">An audit answers a simple question: what will break first, and how much will it cost to fix?</blockquote>

<h2 id="what-is-it" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">What is a</span> <span class="bf-section-accent">code audit?</span></span>
</h2>

It means reading the code and the production data with the business risks in mind. So besides the repository, we look at how it behaves on your users' phones and how each version reaches the store. Tidy code that crashes on half the phones is not fine, and ugly code that works and ships without scares may not need big changes.

<div class="bf-highlight">
  If the app is on Google Play, the console already gives objective data. Google treats a user-perceived crash rate above 1.09 % or an ANR rate (the app stops responding) above 0.47 %, averaged over the last 28 days, as <strong>bad behaviour</strong>. Above those thresholds, Play may reduce the app's visibility and show a warning on its listing (<a href="https://developer.android.com/google/play/vitals">Android vitals</a>).
</div>

<h2 id="what-is-reviewed" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">What gets reviewed</span> <span class="bf-section-accent">in an app?</span></span>
</h2>

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">01 · Architecture</p>
    <h3>How it is organised</h3>
    <p>Whether each part has a clear responsibility or everything depends on everything. That decides how much each change costs.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">02 · Stability</p>
    <h3>Crashes and ANRs</h3>
    <p>Which failures are most frequent, on which phones and since which version. They are matched against the code to find the cause.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">03 · Security</p>
    <h3>Data and permissions</h3>
    <p>How data is stored and sent, which permissions the app requests and whether there are keys inside the code. We use the <a href="https://mas.owasp.org/MASVS/">OWASP MASVS</a> standard as a guide.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">04 · Release</p>
    <h3>From a change to the store</h3>
    <p>Automated tests, signing, versioning and Google Play requirements. When a release takes an afternoon, you end up releasing rarely and in a rush.</p>
  </div>
</div>

We also look at performance (startup, memory, battery) and dependencies: old or unmaintained libraries that can block the next mandatory update.

<h2 id="what-you-get" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">What do you</span> <span class="bf-section-accent">get at the end?</span></span>
</h2>

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>A clear report</h3>
    <p>Each problem explained in business terms: what happens, who it affects and what risk it carries.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Priorities</h3>
    <p>What to fix first, what can wait and what is not worth touching.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>A plan with hours</h3>
    <p>An estimate for each improvement so you can decide with numbers, with us or with whoever you like.</p>
  </div>
</div>

<h2 id="common-issues" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Which problems show up</span> <span class="bf-section-accent">most often?</span></span>
</h2>

Every app is different, but on Android we keep running into the same things:

- Business logic stuffed into the screens. It works at first; over time, every change breaks something somewhere else.
- Heavy work on the main thread: reading data or calling the server without moving it to the background, which is what causes freezes (ANRs).
- Libraries not updated for years, which block raising the target API level that Google Play requires every August.
- Keys and server addresses inside the code, where anyone who unpacks the app can see them.
- Manual releases with no automated tests, so every version depends on someone remembering everything.

Caught early, most of this is easy to fix. The expensive part is finding it with the app in production and users complaining.

<h2 id="when" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">When is it worth</span> <span class="bf-section-accent">asking for one?</span></span>
</h2>

<ol class="bf-steps">
  <li><strong>Before changing provider.</strong> To know what you inherit and negotiate with data.</li>
  <li><strong>Before an investment or a sale.</strong> Whoever buys or invests will ask about technical debt.</li>
  <li><strong>When complaints or bad reviews go up.</strong> Especially if Android vitals is getting close to the thresholds.</li>
  <li><strong>Before a big feature.</strong> Building on a fragile base is expensive.</li>
  <li><strong>If the app was built in a hurry</strong>, with or without AI, and nobody has reviewed it since.</li>
</ol>

If your question is who will look after the app afterwards, see our [Android consulting](/en/consultoria-android/) page.

<h2 id="time-price" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">How long does it take</span> <span class="bf-section-accent">and what does it cost?</span></span>
</h2>

It depends on the size of the app and how much access we get. Our reference rate is €35/h + VAT, and a 10-hour bundle (€350 + VAT) is usually enough for a deep diagnosis of a medium-sized Android app. International rates are on [work and pricing](/en/work-and-pricing/). Before starting we give you a fixed scope and price.

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--dark">
    <p class="bf-bento-label">We need</p>
    <h3>Read-only access</h3>
    <ul class="bf-bento-list">
      <li>The code repository.</li>
      <li>Google Play Console.</li>
      <li>Your crash reporting tool, if you use one.</li>
    </ul>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">We guarantee</p>
    <h3>Confidentiality</h3>
    <p>We sign an agreement before seeing anything, and the code never leaves your accounts.</p>
  </div>
</div>

<h2 id="after" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">07</span>
  <span class="bf-section-title"><span class="bf-section-lead">What to do after</span> <span class="bf-section-accent">the report?</span></span>
</h2>

We usually start with what affects users most (crashes and freezes) and what blocks releases (Google Play requirements, dependencies). The architecture comes later, step by step and with tests. If you do not have an automated release process, setting one up is usually what you notice most day to day: we explain it in the [Android CI/CD guide](/en/blog/guia-cicd-android-github-actions/).

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Next step</p>
      <h2 id="conclusion" class="bf-conclusion-heading">Know what you have before deciding</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>If you have an Android app and are not sure what state it is in, we start there. We will also tell you if nothing needs auditing.</p>
      <p>More in <a href="/en/consultoria-android/">Android consulting</a> or <a href="https://cal.com/bitdesal/30min">book 30 minutes</a>. No commitment.</p>
    </div>
  </div>
</section>

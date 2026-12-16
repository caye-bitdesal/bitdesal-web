---
title: 'The cost of AI models for coding: what I pay and what I would change'
description: 'What AI models for coding really cost: price per task, pull request review with real figures, and which model is worth it at each step.'
pubDate: 2026-12-16
audience: technical
author: caye
layout: feature
tags:
  - agentes-ia
  - android
  - desarrollo-asistido
keyword: 'cost of AI models'
heroImage: /images/blog/coste-modelos-ia-programar/hero.jpg
ogImage: /images/blog/coste-modelos-ia-programar/hero.jpg
titleHighlight: 'what I pay and what I would change'
subtitle: 'I work with AI agents every day. I compared my setup with public tests and with my own bill to find out whether I am choosing well.'
faq:
  - q: 'How much does a coding task with AI cost?'
    a: "In Cursor's test, from under €0.50 to more than €10 per task, depending on the model and the effort level. Those are API prices per attempt, whether or not it works."
  - q: 'How much does it cost to review a pull request with AI?'
    a: 'On our Tabala project, about €0.10 per pull request with Gemini 3.6 Flash, counting almost three runs for each one. From January 2027, when Google doubles the rate, it would be about €0.19.'
  - q: 'What is the difference between the model and the agent?'
    a: 'The model does the thinking: Gemini, Claude or GPT. The agent is the program around it, such as Cursor or Claude Code: it opens files, runs commands and feeds the errors back. Both affect the bill.'
  - q: 'Which AI model is best for Android?'
    a: "There is no clear winner. Google's test has only 30 tasks and the leaders are too close. Try two or three models on tasks from your own project."
---

Every week a new model promises to code better. I build Android apps and websites with AI agents every day: I write the spec, the agents do most of the typing, and I decide what gets merged. I wanted to know whether my mix of models is a good one or whether I am **overpaying out of habit**.

I use Cursor inside Android Studio for Android and Kotlin Multiplatform, Claude Code for planning and web work, and Gemini in GitHub Actions to review pull requests.

<blockquote class="bf-pullquote">The model decides more than half of the bill, but only about a quarter of the result.</blockquote>

<h2 id="what-a-task-is" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">What a task is</span> <span class="bf-section-accent">and why you pay for reading</span></span>
</h2>

Every price in this article is per task. A task is **one request to an agent**, from your message until it says it has finished: fix this bug, add this option, explain why this fails. A whole feature may need several.

Models charge by the token, a piece of text of [about four characters](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). And the agent reads the conversation and the code again at every step. In [one test with Gemini 4 Neon](https://www.orcarouter.ai/blog/gemini-4-neon-coding-agent-index) at the highest effort, an average task used 13.8 million tokens over 177 steps. Reading was 99% of it. The cost was about €6.40.

A more ordinary request costs much less. This is how far €10 goes:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/ten-en.webp" alt="Tasks that 10 euros pays for: Composer 2.5, 16; DeepSeek V4.1 Flash, 11; GPT-6.2 Sol, 6.4; GPT-6.3 Astra, 5.8; Gemini 4 Neon, 3.5; Claude Opus 5.5, 2.8" width="1600" height="498" loading="lazy" />
  <figcaption>Attempts, not successes. * From the older version of the test.</figcaption>
</figure>

<h2 id="result-and-bill" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">What decides the result</span> <span class="bf-section-accent">and what decides the bill</span></span>
</h2>

Most of the conversation is about the model. The research points somewhere else: **a clear spec and good tests weigh more**. When researchers [removed the requirements](https://arxiv.org/pdf/2509.16941) from a set of tasks, the same models solved about a third as many.

The bill works the other way round:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/pesos-en.webp" alt="Weight of each factor. In the result: specification 28%, tests 16%, context 18%, agent 10%, model 27%. In the cost: specification 8%, tests 10%, context 5%, agent 21%, model 57%" width="1600" height="1070" loading="lazy" />
  <figcaption>My own estimate from published studies. Percentages are rounded.</figcaption>
</figure>

Nobody has measured all five factors together, so read it as a guide. I compared how much each one can change the price of the same task:

| Factor | The same task can cost | What was compared |
| --- | --- | --- |
| **Specification** | 1.3 times as much | [A bare user story](https://arxiv.org/pdf/2608.25399) against a full spec |
| **Tests** | 1 to 2 times as much | [Agents writing their own tests](https://arxiv.org/html/2602.07900v2) or not, in tokens |
| **Context and skills** | 1.2 times as much | [With and without a context file](https://gethrbr.com/blog/is-agents-md-useful) |
| **Agent** (Cursor, Claude Code) | 1 to 4 times as much | [The cheapest and the dearest](https://arxiv.org/html/2610.04433v2) with the same model |
| **Model** | 7 times as much | [The cheapest and the dearest of twelve](https://arxiv.org/html/2604.22750) in the same agent |

The agent is the least certain figure. [Another study](https://arxiv.org/html/2607.22585v1) found one using 40 times the tokens of another. I left it out because it is so extreme, but with it the agent would weigh almost as much as the model. One setting is missing from the chart: going from low to maximum effort [multiplied the cost](https://arxiv.org/pdf/2608.25399) by four to six.

<div class="bf-idea">
  <p class="bf-idea-label">The key idea</p>
  <p class="bf-idea-text">A good spec weighs as much as the model in the result and almost nothing in the bill. It is the cheapest thing you can improve.</p>
</div>

<h2 id="models-for-coding" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Writing code:</span> <span class="bf-section-accent">which model is worth it</span></span>
</h2>

Each line is one model at rising levels of effort. GPT-6.2 Sol at maximum, GPT-6.3 Astra at medium and Gemini 4 Neon at medium score about the same, but **Sol and Astra cost quite a bit less**.

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/curvas-en.webp" alt="Score and cost per task: GPT-6.2 Sol at max, 1.56 euros; GPT-6.3 Astra at medium, 1.73; Gemini 4 Neon at medium, 2.86; DeepSeek V4.1 Flash, 48% at 0.91; Composer 2.5, 28% at 0.63" width="1600" height="906" loading="lazy" />
  <figcaption><a href="https://roo3.co/en/ai-benchmark/">CursorBench 4.1</a>. * Hollow dots come from <a href="https://aicoder.com/news/news-20261026-cursor-deepseek-v4-1-flash-cursorbench-cost-frontier">version 4.0</a>, because 4.1 leaves those two models out.</figcaption>
</figure>

Android needs a closer look. Models that tie on short Kotlin tasks come apart on long ones:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/kotlin-en.webp" alt="Long Android tasks and Kotlin tasks solved: Claude Opus 5.5, 37% and 75%; GPT-6.1 Sol, 29% and 70%; Claude Sonnet 5.5, 40% and 68%; DeepSeek V4.1 Flash, 17% and 68%; Kimi K3, 12% and 67%" width="1600" height="614" loading="lazy" />
  <figcaption><a href="https://developer.android.com/bench">Android Bench 2.0</a> and <a href="https://kotlinlang.org/benchmark/">Kotlin Benchmark 2.0</a>. Gemini 4 Neon solved 33% of the Android tasks and has no Kotlin result.</figcaption>
</figure>

That is why I would give DeepSeek a small fix but not a whole feature. And with only 30 Android tasks, the leaders are too close to name a winner.

<h2 id="reviewing-pull-requests" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">Reviewing pull requests:</span> <span class="bf-section-accent">what I really pay</span></span>
</h2>

Here I have my own bill. On **Tabala**, one of our projects, a script calls Gemini 3.6 Flash on every push to a pull request. One week brought 11 pull requests and 31 calls, one of which failed. Google charged **about €1**.

That is about €0.03 per run and €0.10 per pull request. With the same tokens, other models would cost this:

| Model | Week | Per run | Per pull request |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash (peak hours) | €0.37 | €0.01 | €0.03 |
| **Gemini 3.6 Flash, today** | €1.05 | €0.03 | €0.10 |
| Gemini 3.6 Flash, from January 2027 | €2.10 | €0.07 | €0.19 |
| Kimi K3.1 Pro | €2.80 | €0.09 | €0.25 |

These are list prices, and another model would not use exactly the same tokens. Even so, at this volume **price hardly matters**. What matters is how many bugs it finds:

<figure class="bf-figure bf-figure--natural">
  <img src="/images/blog/coste-modelos-ia-programar/review-en.webp" alt="Bugs found in 30 pull requests: GPT-6.3 Astra 59%, Kimi K3.1 Pro 52%, Muse Ember 1.1 42%, DeepSeek V4.1 Flash 38%, GPT-6.1 Sol 31%, Claude Opus 5.5 30%, Claude Sonnet 5.5 27%, Gemini 3.8 Flash 11%" width="1600" height="670" loading="lazy" />
  <figcaption>Test by <a href="https://kodus.io/en/best-llms-for-code-review/">Kodus</a>, which sells a review tool. Results can move by about 20 points.</figcaption>
</figure>

My reviewer, Gemini 3.6 Flash, is not in the test. Its newer sibling found one bug in ten; DeepSeek found more than three times as many. The projects in the test include no Kotlin or Android, so before switching I would run both on the same pull requests.

<div class="bf-highlight">
  <strong>Before you switch models, check where the code goes.</strong> If it belongs to a client, ask them before you send it to DeepSeek or Kimi.
</div>

If you want to set up something similar, we explain it in the [guide to CI/CD for Android with AI review](/en/blog/guia-cicd-android-github-actions/).

<h2 id="what-i-would-change" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Step by step:</span> <span class="bf-section-accent">what I use and what I would change</span></span>
</h2>

I applied the same rule to every vendor: if the gap is small, I call it a tie and take the one that uses least of the plans I already pay for.

| Step | Now | Better fit | Why |
| --- | --- | --- | --- |
| Planning | Claude Opus | Same | Astra reasons a little better, but I already pay for Opus |
| Spec draft | Grok 4.6 | **GPT-6.2 Sol** | Reasons much better and is still cheap |
| Android and KMP code | Gemini 4 Neon | **GPT-6.3 Astra**, medium effort | About the same score for 39% less |
| Hardest Android tasks | Gemini 4 Neon | **GPT-6.3 Astra**, high effort | Same reason. If it gets stuck, Neon or Opus |
| Testing agent | Composer 2.5 | Same | Does not use up the allowance for expensive models |
| Pull request review | Gemini 3.6 Flash | **DeepSeek V4.1 Flash** | Finds far more bugs than Gemini 3.8 Flash |
| Large or risky reviews | Gemini 3.6 Flash | **Kimi K3.1 Pro** | Second best at finding bugs |
| Judging the comments | Composer 2.5 | **GPT-6.1 Sol** | 93% of its own comments were right |
| Small fixes | Composer 2.5 | Same | It has its own allowance |
| Security | Composer 2.5 | **Kimi K3.1 Pro** | Good at finding bugs; I found no security-only test |
| Performance | Composer 2.5 | Same | The Android CLI does the measuring |
| Web | Claude Opus | Same | Astra scores higher, but this keeps Cursor for Android |

I would not change everything at once. This would be the order:

<ol class="bf-steps">
  <li><strong>Pull request review.</strong> It is the weakest part of my workflow and the cheapest to test.</li>
  <li><strong>A week of Astra and Sol against Neon.</strong> Astra has no published Android result yet, so I have to check it on my own projects.</li>
  <li><strong>A different model for specs.</strong> It is the step that influences everything after it.</li>
</ol>

<h2 id="how-far-to-trust" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">How far</span> <span class="bf-section-accent">to trust these numbers</span></span>
</h2>

- Many of these tests are published by companies with something to sell.
- They test the model together with its agent, and none uses Android Studio with the Android CLI and my skills.
- Each test defines a task in its own way. Compare prices within a chart, not between charts.
- These are API prices without VAT, converted from dollars at the [ECB rate of 15 December 2026](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html) (€1 = $1.0733). With a subscription you pay differently.

No model fixes a badly explained request. I learned that with [a language selector that should have taken two hours and took twelve](/en/blog/insomnio-agentes-ia-funcion-sencilla/): the model was good; what was missing was a closed list of what «done» meant.

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Conclusion</p>
      <h2 class="bf-conclusion-heading">The spec first, then the model</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>Choosing the right model lowers the bill. A clear spec and tests you have read improve the result. My next step is to give the same 20 tasks from my projects to several models and compare tests passed, corrections, time and cost.</p>
      <p>If you want to get your team's AI spending under control, see <a href="/en/blog/puedes-permitirte-desarrollo-asistido-ia/">when AI-assisted development pays off</a>, our <a href="/en/consultoria-ia/">AI consulting</a> or our <a href="/en/consultoria-android/">Android app development</a>.</p>
    </div>
  </div>
</section>

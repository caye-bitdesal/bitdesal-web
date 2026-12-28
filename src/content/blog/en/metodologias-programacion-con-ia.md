---
title: 'AI programming methodologies: which exist and which we use'
description: 'Vibe coding, SDD, TDD with AI, BMAD and more: the AI programming methodologies in use today, when each one fits, and why we mix SDD with mockups.'
pubDate: 2026-12-28
audience: business
author: caye
layout: feature
tags:
  - ia
  - desarrollo
  - ingenieria
keyword: 'AI programming methodologies'
heroImage: /images/blog/metodologias-programacion-con-ia/hero.jpg
ogImage: /images/blog/metodologias-programacion-con-ia/hero.jpg
titleHighlight: 'which exist and which we use'
subtitle: 'In two years we have gone from "ask the AI and see what happens" to methods with their own names. These are the ones that matter today, and the mix we use at Bitdesal.'
faq:
  - q: 'What AI programming methodologies exist?'
    a: 'The most widespread are vibe coding, spec-driven development (SDD), TDD with AI or "augmented coding", context-driven development, and multi-agent methods such as BMAD or autonomous loops. They all fit inside what is now called agentic engineering.'
  - q: 'What is the difference between vibe coding and SDD?'
    a: 'In vibe coding you describe what you want and accept what the AI generates without planning or reviewing it closely. In SDD you first write a specification with acceptance criteria, and the AI programs from it.'
  - q: 'Which methodology does Bitdesal use?'
    a: 'A mix: SDD with written acceptance criteria, lots of mockups and visual prototypes before coding, and comparing several AI platforms to generate the code. Everything goes through automated tests and human review.'
  - q: 'Does the methodology matter if we are only commissioning an app?'
    a: 'Yes. It decides whether the result can be maintained, whether the price explodes with every change, and whether someone else can pick up the work. Always ask your provider how they work with AI.'
---

**AI-assisted software development** means programming with the help of assistants and agents that write code, tests and documentation. For your company, that usually means shorter timelines. But only if someone with experience decides how it is built, reviews what the AI proposes and answers for the result.

That "how" is the methodology. Several have appeared in a short time, each with its own name, and they are not interchangeable: some are fine for an afternoon prototype, others for a project that has to last for years.

<blockquote class="bf-pullquote">AI writes fast and can produce something that looks more or less acceptable in minutes. But what matters is underneath: just as in a building what matters is not only the outside but the structure, software is the same; what you cannot see is as important as the façade, or more.</blockquote>

<h2 id="levels" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">01</span>
  <span class="bf-section-title"><span class="bf-section-lead">How did we</span> <span class="bf-section-accent">get here?</span></span>
</h2>

At first there were three levels, defined by how much the AI could assist:

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Autocomplete</h3>
    <p>The AI suggests the next line while someone programs. It saves typing; it does not change the project.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>Assistant</h3>
    <p>You ask for a function or a test and it writes the whole thing. A person reads it, fixes it and integrates it.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>Agents</h3>
    <p>The AI does multi-step tasks: it changes files, runs tests and proposes the result for review.</p>
  </div>
</div>

With agents, the challenge became how to organise the work with the AI. In February 2026, Andrej Karpathy, who coined the term *vibe coding*, proposed calling the professional way of doing it **agentic engineering**: people barely write code, they direct and supervise agents, and that takes skill and discipline ([The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)). The methodologies below are different ways of putting that idea into practice.

<h2 id="methodologies" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">02</span>
  <span class="bf-section-title"><span class="bf-section-lead">Which methodologies</span> <span class="bf-section-accent">exist today?</span></span>
</h2>

We focus on the six most cited. A good comparison of most of them is [this analysis by Bruce (heyuan110.com)](https://www.heyuan110.com/posts/ai/2026-03-11-ai-development-methodologies-compared/).

<div class="bf-bento">
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">01 · Vibe coding</p>
    <h3>Ask, look, repeat</h3>
    <p>You describe what you want, try what comes out and iterate in conversation, with no plan and no code review. Very fast for a prototype or a demo; it breaks as the project grows.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">02 · SDD</p>
    <h3>Specification first</h3>
    <p>You write what the software must do and how it is checked, and the AI programs from that document. Tools such as Amazon's Kiro or GitHub's spec-kit follow this flow.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">03 · TDD with AI</p>
    <h3>Tests are in charge</h3>
    <p>Kent Beck calls it <a href="https://www.kentbeck.com/summaries/augmented-coding-beyond-the-vibes/">"augmented coding"</a>: test first, then code, and nothing is accepted that disables tests or adds what was not asked for.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">04 · Context-driven</p>
    <h3>Give the AI what it needs</h3>
    <p>Instead of a fixed document, at each step you pass it the relevant code, errors and screenshots. Flexible, but it depends heavily on whoever is directing it.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--cream">
    <p class="bf-bento-label">05 · BMAD</p>
    <h3>A team of agents</h3>
    <p>Several agents with different roles (analyst, product, architecture, development) produce each document in the process. Lots of traceability; too heavy for small projects.</p>
  </div>
  <div class="bf-bento-card bf-bento-card--dark">
    <p class="bf-bento-label">06 · Autonomous loops</p>
    <h3>Work overnight</h3>
    <p>Like the "Ralph Wiggum loop": each agent session starts from scratch and progress is saved in files and commits. Useful for long, repetitive tasks, not for design decisions.</p>
  </div>
</div>

<h2 id="sdd" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">03</span>
  <span class="bf-section-title"><span class="bf-section-lead">Why is a specification</span> <span class="bf-section-accent">not enough on its own?</span></span>
</h2>

For professional projects, SDD is the most solid option today and it is our foundation, although it has known limits. Birgitta Böckeler, from Thoughtworks, tried Kiro, spec-kit and Tessl and identified three degrees: the spec used for one task and then forgotten, the spec kept alongside the code, and the spec that replaces the code ([martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)).

<div class="bf-highlight">
  Her findings: for a small bug, one tool generated <strong>four user stories with 16 acceptance criteria</strong>; reviewing that much text is more tiring than reviewing code; and agents sometimes ignore the specification. The Thoughtworks radar left SDD in "Assess" in November 2025 for those reasons (<a href="https://www.thoughtworks.com/radar/techniques/spec-driven-development">Thoughtworks Technology Radar</a>).
</div>

Writing a lot does not ensure that the AI understands the same thing you do, either. A long document can be read several ways, and a drawn screen leaves much less room for that. That is why mockups weigh so much in how we work.

<h2 id="bitdesal" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">04</span>
  <span class="bf-section-title"><span class="bf-section-lead">What mix do we</span> <span class="bf-section-accent">use at Bitdesal?</span></span>
</h2>

We work this way every day. Because of that, and because we have broad training and experience, we know where AI really saves time and where it can end up ruining a project. Our way of working combines these steps:

<ol class="bf-steps">
  <li><strong>A short, verifiable specification.</strong> Before programming, every task has in writing what it must do and how we check that it is finished. We keep it short so it actually gets read.</li>
  <li><strong>Lots of mockups and visual aids.</strong> We draw the screens and flows and show them to you before writing code. Fixing a mockup takes minutes; fixing a finished app takes days.</li>
  <li><strong>Comparing platforms to generate the code.</strong> We do not marry a single tool: we try the same task with several assistants and models and keep the best result at the most reasonable cost. We explain it with numbers in <a href="/en/blog/coste-modelos-ia-programar/">the cost of AI models for programming</a>.</li>
  <li><strong>Tests and human review, always.</strong> No change reaches your project without automated tests and without a person reading it.</li>
</ol>

<div class="bf-idea">
  <p class="bf-idea-label">Key idea</p>
  <p>Each piece covers a gap in the others. The specification fixes what gets built, mockups clear up misunderstandings before any code is written, and comparing platforms tells us which tool does the job best. At the end there is always a person who reviews and answers for the result.</p>
</div>

The principles behind it are in our [manifesto beyond "vibe coding"](/en/blog/mas-alla-del-vibe-coding/), and a real case of what happens without clear acceptance criteria in [the 8-hour feature](/en/blog/insomnio-agentes-ia-funcion-sencilla/).

<h2 id="which-one" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">05</span>
  <span class="bf-section-title"><span class="bf-section-lead">Which one fits</span> <span class="bf-section-accent">each project?</span></span>
</h2>

<div class="bf-triptych">
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">01</span>
    <h3>Testing an idea</h3>
    <p>Vibe coding or context, in hours. Good for deciding whether to continue; not for production.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">02</span>
    <h3>An internal tool or app</h3>
    <p>Light SDD, mockups and tests. It is what we use on most projects.</p>
  </div>
  <div class="bf-triptych-col">
    <span class="bf-triptych-num">03</span>
    <h3>A large or regulated system</h3>
    <p>Stricter SDD, TDD and, with many teams, traceable methods such as BMAD.</p>
  </div>
</div>

<h2 id="provider" class="bf-section-heading">
  <span class="bf-section-num" aria-hidden="true">06</span>
  <span class="bf-section-title"><span class="bf-section-lead">What should you ask</span> <span class="bf-section-accent">your provider?</span></span>
</h2>

If you are going to commission software, you do not need to know all these names. Four questions are enough:

- Which methodology do you use with AI, and why that one for this project?
- Will we see mockups or prototypes before you write the code?
- What automated tests will it have, and who reviews each change?
- Will the code, repositories and accounts be in our company's name?

If the answer to the first one is "we ask the AI and adjust it", that is vibe coding, even if they do not call it that. If you want to know what it costs to work differently, we explain it in [can you afford AI-assisted development?](/en/blog/puedes-permitirte-desarrollo-asistido-ia/) and in [work and pricing](/en/work-and-pricing/).

<section class="bf-conclusion">
  <div class="bf-conclusion-grid">
    <div class="bf-conclusion-title">
      <p class="bf-conclusion-label">Next step</p>
      <h2 id="conclusion" class="bf-conclusion-heading">How we would approach your project</h2>
    </div>
    <div class="bf-conclusion-body">
      <p>If you have a project in mind, we will show you how we would approach it: specification, first mockups and which platforms we would try. More in <a href="/en/consultoria-software/">software consulting</a>.</p>
      <p><a href="https://cal.com/bitdesal/30min">Book 30 minutes</a> and we will look at it together. No commitment.</p>
    </div>
  </div>
</section>

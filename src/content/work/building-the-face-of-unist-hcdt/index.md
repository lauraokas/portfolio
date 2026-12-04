---
title: "Building the face of UNIST HCD+T"
summary: Building a shared component system for a department website made with AI coding tools.
year: 2026
kind: Team project, team of three
role: Component library, landing page, Education page
lead: Web redesign lead
tags: [Design systems, Web]
featured: true
order: 2
draft: false
---

Building a shared component system for a department website made with AI coding tools. Pages ended up far more consistent, though AI still broke the rules in quite a few cases.

<dl class="facts">
<div><dt>Project</dt><dd>New website and visual identity for UNIST’s Department of Human-Centered Design &amp; Technology, formerly the Department of Design</dd></div>
<div><dt>When</dt><dd>10 September – 23 November 2026</dd></div>
<div><dt>Team</dt><dd>Three students: Laura Okas, Minjeong Park, Jaewon Hur</dd></div>
<div><dt>My part</dt><dd>Component library, landing page, Education page</dd></div>
<div><dt>Tools</dt><dd>Claude Code, shared GitLab repository, Figma</dd></div>
<div><dt>Outcome</dt><dd>New site live on the university server; Education page to follow in early 2027</dd></div>
</dl>

[Read the department’s story about the project](https://hcdt.unist.ac.kr/2026/11/27/building-the-face-of-unist-hcdt/)

## The challenge

The department changed its name and needed a new logo, visual identity and website. The site had to show what the department does now: its people, work, spaces, education and everyday forms.

Three students were building with AI at the same time, and changes reached the live site within minutes. That made speed easy and consistency hard.

**How might we** let several people, and their AI tools, ship quickly while the site still looks like one product?

## My role

In early October the team split the work. Minjeong led the visual identity; Jaewon and I moved to the website. I brought about 2.5 years of UX experience at Swedbank and owned:

- **Component library:** the shared buttons, cards, grids and sub-colours behind the pages
- **Landing page:** structured to make the department’s content more visible
- **Education page:** including its more advanced features

## What informed our decisions

We worked from our own perspective as students who had used the website a lot. For the Education page, I also met one of the committee members to get feedback and to discuss how the project would be managed and handed over.

Our view was an insider’s one, so testing with people who know the site less would be a useful next check.

## One set of parts for every page

Each time we pushed new features, Claude produced a slightly different style. I spent a lot of time harmonising pages after the fact.

The component library moved that work upstream. Pages are assembled from the same parts, so a button looks the same wherever it appears. The visual identity’s changing sub-colours also have their own section in the library.

<figure class="fig fig-xl browsers">
<div class="browser-grid">
<div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/library-buttons.webp" width="1400" height="710" loading="lazy" alt="The component library page for buttons: a side menu lists components from Buttons to Closer, and the main panel lists the button class names, explains how buttons react on hover, and shows the variants Primary, Secondary, Quiet, Toggle and As a link, small versions, and buttons with arrows such as Next, Download and Open."></div>
<div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/library-subcolour.webp" width="1400" height="710" loading="lazy" alt="The component library page for sub-colour: the variable names, a note that each page picks a sub-colour and that it is never used for text, and three swatches of the green sub-colour at full strength for lines, 45% for fills behind text and 15% for hover fills, with the same three steps for purple below."></div>
</div>
<figcaption>The component library: every button variant with its class names, and the three strengths of each sub-colour.</figcaption>
</figure>

<figure class="fig fig-xl browsers">
<div class="browser-grid">
<div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/home-green-bars.webp" width="1400" height="710" loading="lazy" alt="The landing page with the green sub-colour: a green utility bar, a strip of alternating green and purple bars under the header, and a green See our works button over a purple-tinted photo."></div>
<div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/home-yellow-angled.webp" width="1400" height="710" loading="lazy" alt="The landing page with the yellow sub-colour: a yellow utility bar, an angled yellow and purple strip under the header, and a yellow button."></div>
<div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/home-peach-angled.webp" width="1400" height="710" loading="lazy" alt="The landing page with the peach sub-colour: a peach utility bar, an angled peach and purple strip, and a peach button."></div>
<div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/home-teal-bars.webp" width="1400" height="710" loading="lazy" alt="The landing page with the teal sub-colour: a teal utility bar, a strip of alternating teal and purple bars, and a teal button."></div>
</div>
<figcaption>The landing page in four sub-colours, with the two forms of the strip under the header: straight bars and an angled edge.</figcaption>
</figure>

### How I decided what became global

In our weekly meetings, each of us went through what we had done. I gave feedback and asked whether I could turn a new element into a global component.

I made an element global if it met either test:

- **Reuse:** I knew it would appear in several places on the website.
- **Foundation:** it was a basic UI element, such as a button, input field, accordion, filter or tab, that was very likely to be used again.

As far as time allowed, I extended this to all components and gave each clear functions and use cases. The aim was a clear library the team could keep building with.

## When instructions were not enough

A library only works if it gets used. Even explicit instructions in the repository did not reliably make Claude use ours. So I added a guardrail to protect the shared parts.

The guardrails worked in two layers.

1. **Rules for the AI agents.** The `agents.md` file asked agents to check whether anything in the existing library could be used before creating a new component. They were also told to use tokens and components as they are, with no hard-coding.
2. **A check at the point of push.** I designed the guardrail with three levels: warning, confirm and block. While we were still designing, we kept it at confirm. It stopped the first push to the repository that would touch colour tokens or global components, and directed the person to me to change the design.

**What changed:** teammates came to me more often to request component changes or new components, and pages had far fewer inconsistencies.

<figure class="fig fig-xl browsers">
<div class="compare">
<p class="compare-name">Space Booking</p>
<div class="browser-grid">
<div><p class="shot-label">Earlier version</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/booking-before.webp" width="1400" height="710" loading="lazy" alt="Earlier Space Booking page: room names as text tabs above a weekly calendar with plain arrow buttons."></div></div>
<div><p class="shot-label">Live site</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/booking-after.webp" width="1400" height="710" loading="lazy" alt="Live Space Booking page: rooms as outlined cards with room numbers, the selected room filled with the sub-colour, a highlighted date range, and bookings shown in the calendar with the names blurred."></div></div>
</div>
</div>
<div class="compare">
<p class="compare-name">Space</p>
<div class="browser-grid">
<div><p class="shot-label">Earlier version</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/space-before.webp" width="1400" height="710" loading="lazy" alt="Earlier Space page: grey photo placeholders reading Photo to be added, with room details and Book this space links."></div></div>
<div><p class="shot-label">Live site</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/space-after.webp" width="1400" height="710" loading="lazy" alt="Live Space page: room cards with photos, a purple line above each card, purple room numbers and the room names Design Library, CAD Room and Interaction Room."></div></div>
</div>
</div>
<div class="compare">
<p class="compare-name">Labs</p>
<div class="browser-grid">
<div><p class="shot-label">Earlier version</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/labs-before.webp" width="1400" height="710" loading="lazy" alt="Earlier Labs page: coloured placeholder blocks next to lab names with sample keywords."></div></div>
<div><p class="shot-label">Live site</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/labs-after.webp" width="1400" height="710" loading="lazy" alt="Live Labs page: lab cards with photos, a purple line above each card, the lab name, keywords and the professor’s name."></div></div>
</div>
</div>
<div class="compare">
<p class="compare-name">Useful Forms</p>
<div class="browser-grid">
<div><p class="shot-label">Earlier version</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/forms-before.webp" width="1400" height="710" loading="lazy" alt="Earlier Useful Forms page: a list of tasks under the question What do you need to do?, next to the forms for course registration."></div></div>
<div><p class="shot-label">Live site</p><div class="browser"><div class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-url">hcdt.unist.ac.kr</span></div><img src="/images/work/hcdt/forms-after.webp" width="1400" height="710" loading="lazy" alt="Live Useful Forms page: an On this page menu grouped by topic, and each form with its Korean name, the signatures needed and an outlined Download button."></div></div>
</div>
</div>
<figcaption>Earlier versions of four pages next to the live site, built from the shared components. Names in the booking calendar are blurred.</figcaption>
</figure>

### Limitations

The guardrail only protected components that had already been built. The rules in `agents.md` were created to limit the creation of new local elements.

Those rules sat in the shared repository and were duplicated on each member’s own device, yet the AI still broke them in quite a few cases. There is still room to improve how guardrails protect a UI library.

## Outcome

- The new site was live on the university server by 23 November, and the department head publicly praised the launch.
- Across the team’s work, deployment went from days or a week to about five minutes.
- The Education page I built needs content work from the application committee and is due to go live in early 2027.

## What I took from it

> “Working through GitLab was new to all of us. We could have set some clearer rules on how it should work.”

Next time I would agree repository rules and a web style guide before anyone generates a page. With AI-assisted building, a large part of design is setting the conditions for production: grids, colours, reusable components and platform limits.

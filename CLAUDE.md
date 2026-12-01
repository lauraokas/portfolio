# Portfolio project notes

Owner is new to web development: explain in simple language and in detail, and give sources for factual claims.

## Accessibility is a hard requirement

Target: WCAG 2.2 level AA (https://www.w3.org/TR/WCAG22/). Check every design and code change against this list.

- **Text contrast:** at least 4.5:1 for normal text, 3:1 for large text (18pt, or 14pt bold). Compute it, don't eyeball it.
- **UI contrast:** buttons, form borders, focus rings and icons need at least 3:1 against what's next to them.
- **Colour blindness:** never use colour as the only signal. Pair it with text, shape, underline or position. Avoid red/green and magenta/teal pairs. Pick colours that differ in lightness, not only hue. Test choices with a colour-blindness simulation.
- **Accent colours that fail as text** (lime and yellow on a light page) are used only as fills, with dark text on top. Links are always underlined.
- **Motion:** respect `prefers-reduced-motion`, and give visitors an on-page motion on/off switch. Nothing flashes more than 3 times per second. Motion never carries information that isn't available another way.
- **Keyboard:** everything works with the keyboard alone, with a clearly visible focus style (never `outline: none` without a replacement) and a "skip to content" link.
- **Structure:** real headings in order, landmarks (`header`, `nav`, `main`, `footer`), `lang` set on the page, links that make sense out of context.
- **Images:** meaningful alt text on every photo and project image; decorative images get empty alt.
- **Touch targets:** at least 24×24 CSS px.
- **Zoom and small screens:** content stays usable at 200% zoom and at 320px width, with no horizontal scrolling.

## Design tokens

All colours, fonts and spacing live in `src/styles/tokens.css`. Do not hard-code colours elsewhere. When changing a token, re-check contrast for every pairing it affects.

## Design decisions so far (agreed with the owner)

**Owner:** Laura Okas. The name must be large and visible in the first screen. Role line is "Service designer & researcher" (still to be confirmed by the owner).

**Colour:** neutrals plus ONE accent at a time. The accent is lime (`#c8f23a`) or yellow (`#ffdc4a`), picked at random per visit by the inline script in `BaseLayout.astro` and kept for the browser session (`sessionStorage`). Without JavaScript the site uses yellow. The owner may later fix one colour or add more; both are small changes. No other accent colours (violet, cobalt, red, pink were tried and dropped).

**Backgrounds:** soft grey `#f4f4f2` for light, charcoal `#1a1817` for dark (owner's choice after comparing white, soft grey, warm cream, near-black and charcoal). Cards are white on the grey page and slightly lighter than the charcoal page.

**Light and dark:** follows the visitor's device (`prefers-color-scheme`). The menu switch overrides it and is remembered (`localStorage`). All four combinations (lime/yellow × light/dark) must stay verified for contrast and colour blindness.

**Accent, current status:** PARKED for later. The owner found yellow distracting and is building the design without any accent. Right now headings, links and focus rings use the plain text colour in both modes, and nothing on the pages uses the accent. Lime and yellow both stay defined in `tokens.css` (with the random-per-session script) until the owner decides; the final accent may be none, lime only, or both. Do not add accent fills to new components without asking.

**Parked for later (the owner's own list, do not start unprompted):**
1. Choose the accent colour (none, lime, yellow, or random per visit) and where it appears.
2. A flowing, smoky animated background like the one on vandanar.design (that site draws it live on a WebGL canvas with Three.js; copy the idea, not its code). Must stop with the Motion switch and `prefers-reduced-motion`, keep text contrast at 4.5:1 in the worst case behind text, be capped in resolution and paused when hidden for performance, and fall back to a plain background without WebGL. Prefer a small custom shader over loading the whole library; check any library's licence first.
3. Background patterns were tried (dots, fading dots, grid, lines, plus marks, grain, glow) and set aside: keep the background plain for now.

**Typeface:** Atkinson Hyperlegible Next only, for headlines and body, bundled with the site (OFL-1.1 licence copy in `public/licenses/`). Weights follow the owner's "Lighter" preset and must stay light: large display text such as the hero sentence is 300; the name inside it and headings are 600 (the only semi-bold); buttons and the corner name are 500; paragraphs and menu links are 400. Never use 700 or 800, and never go below 400 for small text. The owner said earlier designs felt "too bold". Chosen for accessibility: it keeps I, l, 1, O and 0 distinct.

**Hero (restarted from scratch, keep it simple):** one large sentence with the name inside it: "Hi, I'm **Laura Okas**, a service designer and researcher." Atkinson Light (300), with only the name semi-bold (600). Nothing else in the first screen for now: no photo, ticker, speech bubbles, badge or story lines. A small menu above it: the name as a two-line "stacked" lockup in the left corner (LAURA over OKAS, shifted so the A of OKAS sits exactly under the last A of LAURA; built in `Header.astro` on an equal-width letter grid, with the real name as visually hidden link text), then the links and the light/dark button. The owner also liked a "crossword" idea (OKAS running down through the last A) but chose the stacked version. The preview is the private page at "Portfolio Simple Hero" in the owner's artifacts. It is built into the real home page (`src/pages/index.astro`); the home page currently contains only this hero.

**About section (built, on the home page below the hero):** the owner's own text in a left-label / right-column layout (small "ABOUT" label, text at 1.25rem in a 38rem column). Her wording is the source of truth: do not rewrite it, only apply edits she asks for. Applied so far: "Estonian Academy of Arts" capitalised; "I've been part of real industry projects" (removed a repeated "chance"); the final paragraph "Therefore, I will be looking for more strategic, research based roles going forward." was REMOVED "for now" at the owner's request (keep this sentence ready to restore as its own short paragraph). "parasite habit of asking “why” all the time" was replaced by the owner's choice: "my friends hate me for my relentless “whys”." The slashed zeros in "7000km" are Atkinson's legibility feature and are intentional. A key-phrase emphasis option (full-strength phrases, softer rest) was shown in the preview but not decided, so it is not in the real site. The menu's About link goes to `/#about`; the old placeholder `/about` page is no longer linked. The owner confirmed it is fine for this text to be in the public repository.

**On hold, not rejected:** the "dinner story" ("Apparently it's annoying at dinner. My friends asked me to stop. I asked: "Why?""), the portrait (a cut-out photo of the owner with her corgi), and chapters framed as questions (How I work: "Why does it matter?"; Work; Personal: "What else am I curious about?"; CV: "Why me?"). The earlier "Why, though?" headline and the cut-out-on-a-circle hero were dropped. Do not mention NDAs on the site.

**Avoid the template look.** A hero made of a cut-out portrait on a circle, a giant name overlapping it, a tilted ticker and pill buttons is a common recipe (the owner found a site that looked nearly identical to an earlier proposal). New ideas should come from the owner's own material and profession, not from copying the structure of the reference sites.

**Process:** the owner reviews design directions as private preview pages, then asks for them to be built. Do not commit or push without being asked.

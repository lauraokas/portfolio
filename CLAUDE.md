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

**Light and dark:** follows the visitor's device (`prefers-color-scheme`). The menu switch overrides it and is remembered (`localStorage`). All four combinations (lime/yellow × light/dark) must stay verified for contrast and colour blindness.

**Typeface:** Atkinson Hyperlegible Next only, for headlines and body, bundled with the site (OFL-1.1 licence copy in `public/licenses/`). Only headlines are heavy (800). Name 700. Everything else is regular (400), including the opening lines, role, menu and paragraphs. Do not make body text bold. Chosen for accessibility: it keeps I, l, 1, O and 0 distinct.

**Story:** the site is one scrolling story built on the owner's habit of asking "why". Hero headline "Why, though?" with the lines "Apparently it's annoying at dinner. / My friends asked me to stop. / I asked why." Following chapters answer a "why" each (How I work, Work, Personal, CV), always with a plain label as the real heading, never only a joke. Do not mention NDAs on the site.

**Hero extras (kept for now):** a cut-out portrait on a coloured sun, speech bubbles ("Please stop." / "Why?"), a spinning "why?" badge, a hand-drawn underline under "though?", and a scrolling ticker. All decorative, hidden from screen readers, and all stop with the motion on/off switch and with `prefers-reduced-motion`. Motion must never be needed to read anything.

**Process:** the owner reviews design directions as private preview pages, then asks for them to be built. Do not commit or push without being asked.

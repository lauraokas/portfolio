# Portfolio project notes

Owner is new to web development: explain in simple language and in detail, and give sources for factual claims.

## Accessibility is a hard requirement

Target: WCAG 2.2 level AA (https://www.w3.org/TR/WCAG22/). Check every design and code change against this list.

- **Text contrast:** at least 4.5:1 for normal text, 3:1 for large text (18pt, or 14pt bold). Compute it, don't eyeball it.
- **UI contrast:** buttons, form borders, focus rings and icons need at least 3:1 against what's next to them.
- **Colour blindness:** never use colour as the only signal. Pair it with text, shape, underline or position. Avoid red/green and magenta/teal pairs. Pick colours that differ in lightness, not only hue. Test choices with a colour-blindness simulation.
- **Accent colours that fail as text** (for example orange or yellow on a light background) are used only as fills, with dark text on top.
- **Motion:** respect `prefers-reduced-motion`, and give visitors an on-page motion on/off switch. Nothing flashes more than 3 times per second. Motion never carries information that isn't available another way.
- **Keyboard:** everything works with the keyboard alone, with a clearly visible focus style (never `outline: none` without a replacement) and a "skip to content" link.
- **Structure:** real headings in order, landmarks (`header`, `nav`, `main`, `footer`), `lang` set on the page, links that make sense out of context.
- **Images:** meaningful alt text on every photo and project image; decorative images get empty alt.
- **Touch targets:** at least 24×24 CSS px.
- **Zoom and small screens:** content stays usable at 200% zoom and at 320px width, with no horizontal scrolling.

## Design tokens

All colours, fonts and spacing live in `src/styles/tokens.css`. Do not hard-code colours elsewhere. When changing a token, re-check contrast for every pairing it affects.

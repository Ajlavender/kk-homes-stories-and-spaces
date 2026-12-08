# Home page opening: tear-away reveal

## What you'll see

Today the opening photo and headline simply slide up and the next section follows it. After this change:

1. The opening holds still when you start scrolling.
2. A rough, torn-paper edge travels up the screen from the bottom, as if the opening were a printed page being ripped away. The edge is uneven and slightly tilted, with a thin pale paper-fibre rim and a soft shadow beneath it so it reads as a real sheet lifting off.
3. The "Good people. Hard work." section is already sitting underneath, standing still, and is uncovered as the tear passes. Its headline and photo ease in as they are exposed.
4. While the tear travels, the opening photo and headline drift up slightly and dim a little, so the page feels like it is being pulled away rather than wiped.
5. Once the tear reaches the top, the page scrolls on as normal. Scrolling back up puts the opening back, following your finger or wheel exactly.

The tear follows the scroll position, so it is as fast or slow as the visitor scrolls. Nothing plays on its own, bounces or flashes, in keeping with the calm motion on the rest of the site.

## Where it applies

- Home page opening only. The other pages keep their current openings (easy to extend later if you like it).
- Desktop and laptop: the full pinned tear described above, lasting roughly three quarters of a screen of scrolling.
- Phone and tablet: the opening there is taller than the screen, so it cannot be held still. Instead it ends in the same torn edge, overlapping the next section, and lifts away as you scroll. Same look, lighter effect.
- Visitors who have asked their device for less motion get a normal scroll with a clean edge.

## What stays the same

- Opening photo, headline, wording and both buttons are unchanged, and the buttons stay clickable until the opening has been torn away.
- The top bar behaves as it does now.
- No change to the order or content of any section.

## Technical details

- Add one shared primitive, `TearAway`, to `src/components/site/primitives.tsx`, with its CSS in the Motion block of `src/styles.css` (per the project's single-motion-system rule). `src/routes/index.tsx` wraps the opening and the introduction in it; no animation code in the page.
- Structure: a scroll track about 175svh tall on `lg` and up. The opening is `position: sticky; top: 0` on the upper layer; the introduction is pulled underneath it on a lower layer so it is static while the tear runs. DOM order stays opening then introduction, so reading order and headings are unaffected.
- The tear is a CSS mask on the opening layer: a solid block plus a ragged SVG edge strip (hand-drawn irregular path, inline data URI, no new asset or library). Mask position is driven by a `--tear` custom property from 0 to 1. A second thin element using the same path draws the pale paper rim and drop shadow along the edge.
- `--tear` is driven by `animation-timeline: view()`/`scroll()` where supported (the project already uses this under `@supports`), with a small `requestAnimationFrame` scroll listener fallback inside `TearAway` for browsers without it. Only `transform`, `opacity` and mask position change, so it stays on the compositor.
- Below `lg`: no sticky track; the opening gets the static torn bottom edge with a negative overlap onto the introduction and a small scroll-linked lift.
- `prefers-reduced-motion: reduce`: track height, sticky, mask and lift are all switched off in the existing reduced-motion block.
- The opening layer gets `pointer-events: none` once `--tear` reaches 1 so it never blocks the section beneath.
- Record the pattern in `AGENTS.md` and the design memory (home opening tears away; other heroes unchanged).

## Checks before calling it done

- Desktop 1280 and 1920, laptop height around 780, tablet 768, phones 375 and 320: no horizontal overflow, no jump when the pin starts or ends, buttons clickable, top bar unaffected.
- Scroll down and back up, fast and slow; jump straight to a lower section from the menu and back to the top.
- Reduced-motion mode shows a plain scroll with all content visible.
- Existing tests still pass.

# Home opening: open the door

## Direction
Replace the home page’s torn-paper transition with a quiet, dimensional **door-opening reveal**. The existing opening itself becomes the door—not a separate illustration—so the team photo and headline stay front and centre.

## What you’ll see
- At the top, the same photo, headline, wording and two buttons.
- As you scroll, the opening holds in place and swings away on a **left-hand hinge**, revealing “Good people. Hard work.” behind it from the right.
- A subtle edge and restrained shadow give the opening thickness, so it reads as a door rather than a flat sideways wipe. No added door photo, decorative handle, sound or new wording.
- The section behind stays still while the door opens. Once fully open, ordinary scrolling resumes with no jump or empty screen.
- Scrolling back up closes the door again, following your scroll position rather than playing an automatic animation.

## Where it applies
- Home opening only; replace the tear rather than combine both effects.
- Laptop and desktop screens where the opening fits: full scroll-controlled swing over approximately the current reveal distance.
- Phones, tablets and short screens: clean ordinary scrolling, without pinning or a torn edge, to keep the photo, wording and buttons readable.
- Reduced-motion preference: ordinary scrolling with no rotation or pinning.

## What stays unchanged
All photos, copy, buttons, section order, other page openings and the top bar’s behaviour.

## Technical details
- Replace `TearAway` with a shared `DoorReveal` primitive in `src/components/site/primitives.tsx`; update its use in `src/routes/index.tsx`. Keep all transition CSS in the Motion block of `src/styles.css`.
- Use CSS perspective and a left-edge `rotateY` transform on the actual opening, driven by a single scroll-progress custom property and the existing passive-scroll/requestAnimationFrame approach. No animation library or duplicate interactive content.
- Replace the tear masks, rim and lift with a clipped perspective stage and semantic edge/shadow tokens. Avoid the existing photo drift competing with the door movement.
- Retain the fit-to-screen safeguard; ensure the lower section does not remain hidden by its usual entrance animation during the reveal.
- Manage pointer and keyboard access so the fully opened door cannot intercept clicks or focus. Preserve normal reading order and restore access when scrolling back up.
- Replace the tear-specific architecture rule and design-memory entry with the approved door pattern during implementation.

## Checks
- Verify at your current 1158 × 779 view, plus wide desktop, shorter laptop, tablet and phone sizes.
- Scroll slowly, quickly, down and back up: the hinge reads clearly, the next section is visible, and the transition ends without overlap, sideways scrolling or a jump.
- Check both opening buttons before scrolling and the revealed section after opening; check keyboard access, return-to-top and reduced motion.
- Run the existing tests and check the preview for errors.

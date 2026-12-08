# Final polish pass: motion, layout and flow

## Goal

Make the whole site feel finished and premium: movement that is smooth and deliberate, pages that read top to bottom without awkward jumps, and consistent spacing and placement everywhere. No wording, facts, figures or photos change.

The motion stays in keeping with the site's calm, editorial look: slow, confident and quiet. Nothing bounces, flashes or pops up.

## What I found reviewing every page

- The home page is very long (about 17 screens on desktop) and one block, "There's a lot of work behind that sold sign", runs nearly three screens on its own because the text, the list, Kevin's photo and the four videos are all stacked in it.
- The home page has two separate sections both labelled "In their words": the Google reviews, and further down a short "The best part of this business is the people" block that links to the same reviews.
- Several places have two sections of the same colour touching, so one runs into the next with no clear break (home: introduction into the team cards, and the reviews note into Real Talk; How We Work: the Welcome Mat into the closing invitation).
- Movement today is one simple fade-up used everywhere, so headings, photos, numbers and lists all arrive the same way.
- Section headings are laid out three different ways across pages, and photo captions and spacing between blocks vary slightly.

## Layout and flow changes

**Home page**
1. Split the long "sold sign" block in two: the text, list and Kevin's photo stay together; the four work videos become their own band directly after.
2. Fold "The best part of this business is the people" into the top of the Google reviews section and remove the duplicate block further down.
3. Final order: opening, introduction, the team, the work, work videos, reviews, Kevin's quote, community and figures, golf, around town, real estate, Real Talk, follow along, let's talk.
4. Even out the background rhythm so light and dark bands alternate cleanly, with a fine divider wherever two similar bands must sit together.

**Every page**
- One consistent heading layout for sections (small label, then headline), one caption style, and one spacing scale between blocks.
- Consistent photo frame shapes within each row so nothing sits higher or lower than its neighbour.
- Links that jump to a spot on a page (for example "Meet Kevin") land with the heading clear of the top bar.
- Tighter spacing on phones so sections feel connected, and no half-empty screens.
- How We Work: add a clear break between the Welcome Mat and the closing invitation.

## Motion

- **Opening photo:** settles in slowly on arrival, then drifts very slightly as you scroll past.
- **Headlines:** rise into place line by line from behind an invisible edge.
- **Photos:** uncover with a soft wipe while easing from slightly zoomed to rest.
- **Fundraising figures:** count up once to their approved value when they come into view (the final numbers are unchanged).
- **Lists and cards:** arrive one after another in a gentle sequence; thin divider lines draw across.
- **Team cards, story rows, buttons and links:** refined hover responses (arrow nudges, underline draws in, card lifts).
- **Hockey rink on the team page:** the play draws itself from Kate to Levi to Kevin, then the shot.
- **Top bar:** slims down as you scroll and tucks away while reading, returning the moment you scroll up.
- **Moving between pages:** a soft cross-fade instead of a hard cut.
- **Reviews and videos:** keep their current behaviour.

For visitors whose device asks for less motion, everything appears in place immediately with no movement.

## Checks before I call it done

- Every page at phone, tablet, laptop and wide-screen sizes: no sideways scrolling, no overlapping or clipped text, nothing hidden until scrolled.
- Keyboard use and visible focus on every link, button and control.
- Less-motion setting shows all content with no animation.
- Contact form, reviews loop and all five videos still work.
- Existing tests still pass.

## Technical details

- Motion is CSS-first: extend the existing `Reveal` primitive in `src/components/site/primitives.tsx` with variants (`rise`, `mask` for headlines, `wipe` for photos, `rule` for dividers) driven by one IntersectionObserver hook; new keyframes and tokens (durations, easing) in `src/styles.css`. No animation library added.
- Count-up is a small hook that animates from zero to the parsed number and renders the exact approved string at the end and on the server (no layout shift, no hydration mismatch); values still come from `src/content/site.ts`.
- Hero drift and header behaviour use one passive scroll listener with `requestAnimationFrame`; transforms and opacity only.
- Page cross-fade via the router's view-transition support, with a no-op fallback where unsupported.
- Rink diagram uses SVG stroke drawing triggered by the same in-view hook.
- A shared `SectionHeader` component replaces the three hand-written heading layouts; `scroll-margin-top` on anchor targets.
- Home: `WorkReels` moves out of the "sold sign" section into its own themed section; the referrals copy moves into `Reviews` as an optional intro; the standalone block is removed.
- All motion gated by `prefers-reduced-motion`; content is visible without JavaScript.
- Section colours continue to come from the `.theme-*` wrappers; components use semantic classes only.
- Update the design memory to record the motion style, and `AGENTS.md` with the rule that motion goes through the shared reveal primitive.

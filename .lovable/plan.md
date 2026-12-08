# K&K Real Estate Team — flagship website

A complete, multi-page brand site for Kevin, Levi and Kate under Platinum Key Realty Inc., Brokerage. Editorial, "blue-collar premium", people first and real estate second. This first version is the full public site with a working, saved contact form. The private editing area for Kate comes next.

## Look and feel

- Dark obsidian/charcoal sections for the cinematic moments, soft platinum sections for reading, purple used sparingly as an accent (links, active states, selected buttons), silver for fine rules and details.
- Large italic serif headlines (Libre Baskerville) echoing the supplied article, with Inter for body and navigation.
- Asymmetrical editorial layouts, full-width photography, fine dividers, restrained corners, generous whitespace. No icon-card grids, pills, gradients or glass effects.
- Quiet motion only: gentle image and text reveals, considered hover states, a designed full-screen mobile menu. Everything readable instantly and motion switched off for visitors who prefer reduced motion.

## Pages

- Home: the 11-part story from the brief, in order (opening, introduction, the people, the work behind the sold sign, philosophy quote, community, real estate pathways, reputation, Real Talk, social, closing invitation).
- Our Team: "Three people. One team." with individual profiles and the "Nobody wins alone" hockey feature (subtle rink line drawing, no ranking of roles).
- How We Work: the five stages plus "The Power of the Welcome Mat" feature.
- Our Community: CMHA fundraising, Golf Fore Mental Health, the national anthem story, and a community journal with individual story pages.
- Real Estate, Buying, Selling, Properties.
- Real Talk: magazine-style index plus individual article pages.
- Contact: "Good to meet you." with phone, email, form and social links.
- Privacy Policy, Terms of Use, Accessibility, and a designed "page not found".
- Shared header (K&K mark, clearly visible "Platinum Key Realty Inc., Brokerage", navigation, "Let's talk") that turns solid on scroll, and a full footer with brokerage identification and disclosures.

## How your photos are used

- Walking with shovels: homepage opening image and "work behind the sold sign".
- Kevin at the bar and Levi's studio portrait: their profiles.
- Purple jersey photos at the Platinum Key wall: "Nobody wins alone" and team page.
- Knights game with the bears and the dressing-room photo: community and "Come along for the ride".
- Purple K&K banner: the logo, cropped and shown on a purple block so the original artwork is untouched.
- Not used: the game-night poster (dated promotion with other teams' logos) and the article page as an image (its text is used instead).
- Kate: no photo supplied, so her profile gets an equally sized, text-led panel rather than a stand-in image. No generated people anywhere.

## Words and facts

- Copy written in the team's voice from the two sources you supplied: the "fashion show" article and the Realtor's Corner podcast.
- Direct quotes only where Kevin or Levi actually said them (for example "I don't want to work for you. I want to work with you." and the welcome mat story). Client pricing anecdotes from the podcast are left out.
- Confirmed details used: Kevin's 16 years in construction, Levi buying his first house at 19, how they started working together, the Tuesday to Thursday listing approach, the entrepreneur-not-influencer view.
- Fundraising shown as "more than $150,000 for local CMHA initiatives", dated and attributed to the article, plus the $5,000 anthem story. The $250,000 estimate is not shown. The figure lives in one place so it can be updated.
- Six Real Talk stories written from those sources: Fashion Show, Welcome Mat, Behind the Sold Sign, Entrepreneurs Not Influencers, Nobody Wins Alone, A $5,000 National Anthem.
- Nothing invented: no testimonials (a link to the Google profile instead, once the link is checked), no listings (an honest pathway to Kevin's and Levi's brokerage listings instead), no Instagram links until you supply them, no before-and-after sliders until matched photos exist, nothing about Kate beyond her first name and role.

## Contact form

- Fields: name, email or phone, preferred contact method, what it's about (buying, selling, general, community, just saying hello), message, plus a separate optional marketing consent box and a privacy note.
- Every inquiry is saved before the thank-you message appears. Clear error messages, retry, and spam protection.
- HighLevel: handled according to your answer. If access is ready, inquiries are also sent there with the buyer/seller/general/community label; if not, the form is built ready for it and clearly listed as not yet connected.

## Search, speed and accessibility

- Unique title, description and sharing details for every page, a sitemap, and structured information describing the team, each person, articles and the brokerage relationship (never presenting K&K as its own brokerage).
- Photos resized and compressed, the opening image prioritised, the rest loaded as you scroll.
- Keyboard navigation, skip link, visible focus, labelled form fields, checked colour contrast.
- Checked at phone, tablet and desktop widths before I call it done.

## Handed back to you at the end

A short list of what still needs your input or approval before launch: Kate's photo, full name and bio; a logo on a clear background; Instagram links; the Google reviews link; approved testimonials; before-and-after photos; a confirmed fundraising total; brokerage sign-off on wording and the legal pages; and the next step, Kate's editing area.

## Technical details

- Fonts via link tags in the root head; brand colours as oklch tokens in `src/styles.css`.
- Central `src/content/` modules (site settings, team, articles, community stories, impact figures, social items) with typed records carrying `status` and dates; only published records render. This shape moves into database tables when the editing area is built.
- Routes: `/`, `/our-team`, `/how-we-work`, `/our-community`, `/our-community/$slug`, `/real-estate`, `/buying`, `/selling`, `/properties`, `/real-talk`, `/real-talk/$slug`, `/contact`, `/privacy-policy`, `/terms-of-use`, `/accessibility`, `/sitemap.xml`; shared header/footer in `__root.tsx`; each route has its own `head()` and JSON-LD.
- Photos uploaded as hosted assets (resized WebP variants); logo cropped from the banner.
- Lovable Cloud enabled for an `inquiries` table (insert only via a server function; no public read). Server function validates with Zod, uses a honeypot plus timing check and per-address rate limiting, records source page and campaign parameters, and returns success only after the row is written.
- HighLevel call (if a key is provided) made server-side after the save, with contact upsert by email/phone and failure logged on the inquiry row; the key stored as a secret.
- A test for the inquiry rules (required fields, categories, consent kept separate).

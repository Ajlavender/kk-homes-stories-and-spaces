# Google reviews carousel

## What you get

A new section on the home page, "In their words", showing real Google reviews of Kevin and Levi as a carousel:

- Each review shown exactly as written on Google: the reviewer's name and photo, star rating, how long ago it was posted, and the full text. Nothing edited, shortened mid-sentence, or reworded.
- A summary line with the live rating and review count (currently 5.0 from 64 reviews), a "Read all reviews on Google" link and a "Leave a review" link.
- Previous and next buttons, swipe on phones, and keyboard support. It does not auto-advance, in keeping with the calm feel of the site.
- Same look as the rest of the site: square corners, serif italic for the review text, purple only as an accent.
- The same carousel reused in a smaller form on the Selling and Buying pages.

If Google is ever unreachable, the site keeps showing the last reviews it saved. If there are none at all, the section simply does not appear.

## How it works for now (public listing)

- The site reads the public Google listing "Kevin Kingma & Levi Kap – Platinum Key Realty Inc." (22477 Adelaide Rd, Mount Brydges). If that is not the listing your link points to, tell me and I will switch it before building.
- Google provides five reviews at a time for a public listing, and Google chooses which five. The carousel shows those.
- The site checks Google once a day and saves the result, so pages load fast and visitors never wait on Google.
- As Google rotates its five, earlier ones stay in the carousel for up to 30 days, so it can grow beyond five. Google's terms do not allow keeping them longer than that through this route.
- Any single review can be hidden from the site on request.

## Upgrade later (all 64 reviews)

When someone can sign in with the Google account that manages the listing, the same carousel switches to the full review list, and you can choose which ones are featured. The section, design and saved-review setup built now are reused; only the source changes.

## Is there a more efficient way?

This is the efficient route. The alternatives are a third-party review widget (monthly fee, their branding, slower pages, does not match the site) or copying reviews in by hand (goes stale, and risks wording drifting from the original). Reading from Google once a day avoids all three.

## Content rules

- Reviews are published only as they appear on Google, with the reviewer credited and a link back to Google. This fits the existing rule that nothing invented reaches the site.
- No reviews are written, combined or trimmed to a "best bit".

## Steps

1. Connect the site to Google's public listing data (Google Maps, managed by Lovable; no account or key needed from you).
2. Save the listing's rating, review count and reviews in the site's database, with a daily refresh.
3. Build the carousel section and add it to the home page, then the smaller version on Selling and Buying.
4. Check it in a browser on phone and desktop sizes, with keyboard and reduced-motion settings.

## Technical details

- Link the existing managed `google_maps` connection to the project; all Google calls are server-side through the connector gateway (Places API New, Place Details with an explicit field mask: `rating,userRatingCount,googleMapsUri,reviews`).
- Tables: `google_listing` (place id, rating, review count, Maps link, fetched time) and `google_reviews` (Google review id, author name, author photo and profile links, rating, text, publish time, last seen time, hidden flag). Public read of non-hidden rows only; writes by service role only. Grants and RLS in the same migration.
- Refresh: a server route under `/api/public/` protected by a secret header, called by a daily schedule. It upserts the current reviews, updates `last_seen`, and deletes rows not seen for 30 days. Page views never call Google, which keeps usage to one request a day.
- Read path: a public `createServerFn` using the publishable client, loaded in the route loader with `ensureQueryData` and rendered with `useSuspenseQuery`.
- Carousel: CSS scroll-snap track with button controls and `aria-roledescription="carousel"`; no autoplay; respects reduced motion.
- A small test next to the existing ones for the display rules: hidden reviews are excluded, and reviews older than 30 days since last seen are excluded.
- Record the data-source rule in `AGENTS.md` and the review content rules in project memory.

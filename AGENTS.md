<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Brand, contact details, links and approved figures live only in `src/content/` (site, team, stories, images); pages import them. Why: one place to change, and it maps to database tables when the editing area is built.
- Only records with `status: "published"` render; quotes in stories must be verbatim from supplied sources. Why: nothing unapproved or invented reaches the public site.
- Section colour comes from `.theme-dark`, `.theme-charcoal`, `.theme-purple`, `.theme-light` wrappers that re-point the semantic tokens; components use semantic classes only. Why: one component set works on every background.
- Do not name a custom utility after a Tailwind built-in (e.g. `overline`); the small label style is `eyebrow`. Why: the built-in silently merges in.
- Contact inquiries are written only by `submitInquiry` (server function, service-role insert); the `inquiries` table has no visitor policies. Rules live in `src/lib/inquiry.ts` with tests beside it. Why: success is shown only after a saved record, and visitors can never read submissions.
- `/sitemap.xml` is a server route (`src/routes/sitemap[.]xml.ts`) built from each route's required `staticData.sitemap` decision plus the published `areas` and `stories`; its `BASE_URL` and the `Sitemap:` line in `public/robots.txt` hold the public site address and never a preview address. No canonical URLs yet. Why: the page list follows the pages automatically, and canonicals wait for the final domain.
- Google reviews are fetched only by the scheduled refresh route (`src/lib/reviews.server.ts`) and saved to `google_listing` / `google_reviews`; pages read the saved rows through `getGoogleReviews` and never call Google. Display rules live in `src/lib/reviews.ts` with tests beside it. Why: fast pages, one Google request a day, and the last saved reviews survive a Google outage.
- Scroll-in motion goes through `Reveal` (and `CountUp`, `SectionHeader`) in `src/components/site/primitives.tsx`, with the CSS in the Motion block of `src/styles.css`; pages add no animation code or libraries of their own. Why: one motion language, one place to switch it off for reduced motion, and content is always in the HTML.
- Facebook posts appear only through `FacebookFeed` (Facebook's page plugin iframe), loaded when scrolled near, with a plain link behind it; the privacy policy must describe any third-party embed. Why: no sign-in is available for a custom feed, and nothing from Facebook loads until needed.
- Podcast episodes appear only through `PodcastEpisodes` (list in `src/content/images.ts`): a site-hosted cover, with YouTube's no-cookie player loaded on play. Why: nothing from YouTube loads until the visitor asks, as the privacy policy states.
- The home opening and introduction use `DoorReveal` (shared primitives + Motion CSS), with `--door` driving two clipped panels sliding apart; the right panel is an aria-hidden inert visual clone and covered/opened layers are inert. Why: one accessible opening and scroll transition, pinned only on large screens where it fits; other sizes and reduced motion get ordinary sections.
- Community pages come from records in `src/content/areas.ts`, rendered by `service-areas.$slug.tsx` and listed with `AreaLinks`; every line in a record must trace to a supplied fact, and `Faqs` shows questions as visible text only (no FAQ structured data). Why: one template for every town, nothing invented about a place, and answers readable by people and answer engines alike.
- `PageHero` renders its small label and its headline inside a single H1; the label names the page's subject and place in plain words, and sections below go H2 then H3 without skipping. Why: search and answer engines get a literal heading while the headline keeps the team's voice.
- Phone navigation is `TabBar` (items in `tabNav`, `src/content/site.ts`), shown below the `md` breakpoint; anything fixed to a screen edge pads with `env(safe-area-inset-*)`, and the footer reserves the bar's height. The app manifest and icons live in `public/`; there is no service worker. Why: app-like on iPhone without stale cached pages.
- The top bar's "Real Estate" item is `RealEstateMenu` in `Header.tsx`: a normal link plus a button-controlled wide panel listing `realEstateNav` and the published `areas`; the panel stays in the HTML when closed, and the phone menu lists the same areas. Why: service areas are reachable from every page by mouse, keyboard and touch without a second source of links.

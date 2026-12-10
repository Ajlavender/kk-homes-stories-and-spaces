import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { areas } from "@/content/areas";
import { stories, storyPath } from "@/content/stories";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

// The site's public address. Change it here if the site moves to its own domain.
const BASE_URL = "https://kk-homes-stories-and-spaces.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        // Published community pages.
        const areaRoute = "/service-areas/$slug";
        if (isSitemapRouteIncluded(router.routesById[areaRoute])) {
          for (const area of areas) {
            const location = router.buildLocation({
              to: areaRoute,
              params: { slug: area.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, areaRoute);
            if (path) entries.push({ path });
          }
        }

        // Published stories, each under the section it belongs to.
        for (const story of stories) {
          const { to, params } = storyPath(story);
          if (!isSitemapRouteIncluded(router.routesById[to])) continue;
          const location = router.buildLocation({ to, params, search: () => ({}), hash: "" });
          const path = sitemapPathForLocation(router, location, to);
          if (path) entries.push({ path });
        }

        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});

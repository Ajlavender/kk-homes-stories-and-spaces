import { createFileRoute } from "@tanstack/react-router";

import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

// Called once a day by the site's own schedule. Only that schedule can call it.
export const Route = createFileRoute("/api/public/jobs/refresh-google-reviews")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;

        try {
          const { refreshGoogleReviews } = await import("@/lib/reviews.server");
          const result = await refreshGoogleReviews();
          return Response.json({ success: true, ...result });
        } catch (err) {
          const message = err instanceof Error ? err.message : "unknown error";
          console.error("[reviews] refresh failed", message);
          // The reviews already saved stay on the site.
          return Response.json({ success: false, error: message }, { status: 502 });
        }
      },
    },
  },
});

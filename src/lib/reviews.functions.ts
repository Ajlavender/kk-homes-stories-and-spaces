import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import { googleListing } from "@/content/site";
import type { Database } from "@/integrations/supabase/types";

import { visibleReviews, type ReviewsData } from "./reviews";

// Reads the saved Google reviews. Returns null on any problem so the page
// simply leaves the section out instead of failing.
export const getGoogleReviews = createServerFn({ method: "GET" }).handler(async (): Promise<ReviewsData | null> => {
  try {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Missing backend settings");

    const db = createClient<Database>(url, key, {
      auth: { persistSession: false },
      global: {
        // Opaque sb_ keys are not JWTs: send only apikey, not a bearer token.
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const [listing, reviews] = await Promise.all([
      db.from("google_listing").select("rating, review_count, maps_uri").eq("place_id", googleListing.placeId).maybeSingle(),
      db
        .from("google_reviews")
        .select("review_id, author_name, author_uri, author_photo_uri, rating, body, review_uri, published_at, last_seen_at, hidden")
        .eq("place_id", googleListing.placeId),
    ]);
    if (listing.error) throw listing.error;
    if (reviews.error) throw reviews.error;

    return {
      listing: {
        rating: listing.data?.rating ?? null,
        reviewCount: listing.data?.review_count ?? null,
        mapsUri: listing.data?.maps_uri ?? null,
      },
      reviews: visibleReviews(reviews.data ?? [], new Date()),
    };
  } catch (err) {
    console.error("[reviews] read failed", err instanceof Error ? err.message : "unknown error");
    return null;
  }
});

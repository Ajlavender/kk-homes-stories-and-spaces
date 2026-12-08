// Server only: reads the team's public Google listing and saves the result.
// Page views never call Google; they read what this saved.
import { googleListing } from "@/content/site";

import { retentionCutoff, reviewsFromGoogle, type GooglePlace } from "./reviews";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

export async function refreshGoogleReviews() {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const mapsKey = process.env["GOOGLE_MAPS_API_KEY"];
  if (!lovableKey || !mapsKey) throw new Error("Missing Google Maps connector credentials");

  const response = await fetch(`${GATEWAY_URL}/places/v1/places/${googleListing.placeId}?languageCode=en`, {
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": mapsKey,
      "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
    },
  });
  if (!response.ok) {
    const body = await response.text();
    console.error(`[reviews] Google request failed [${response.status}]: ${body}`);
    throw new Error(`Google request failed [${response.status}]: ${body.slice(0, 500)}`);
  }
  const place = (await response.json()) as GooglePlace;

  const now = new Date();
  const seenAt = now.toISOString();
  const rows = reviewsFromGoogle(place, seenAt).map((r) => ({ ...r, place_id: googleListing.placeId }));

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { error: listingError } = await supabaseAdmin.from("google_listing").upsert({
    place_id: googleListing.placeId,
    rating: place.rating ?? null,
    review_count: place.userRatingCount ?? null,
    maps_uri: place.googleMapsUri ?? null,
    fetched_at: seenAt,
  });
  if (listingError) throw new Error(`Saving the listing failed: ${listingError.message}`);

  if (rows.length > 0) {
    // `hidden` is left out on purpose so a review hidden by the team stays hidden.
    const { error } = await supabaseAdmin.from("google_reviews").upsert(rows, { onConflict: "review_id" });
    if (error) throw new Error(`Saving reviews failed: ${error.message}`);
  }

  const { error: pruneError } = await supabaseAdmin
    .from("google_reviews")
    .delete()
    .eq("place_id", googleListing.placeId)
    .lt("last_seen_at", retentionCutoff(now).toISOString());
  if (pruneError) throw new Error(`Removing old reviews failed: ${pruneError.message}`);

  return { saved: rows.length, rating: place.rating ?? null, reviewCount: place.userRatingCount ?? null };
}

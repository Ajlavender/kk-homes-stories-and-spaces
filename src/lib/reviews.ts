// Rules for the Google reviews shown on the site. Reviews are published
// exactly as written on Google; nothing here edits or shortens the words.

/** A saved review stays on the site for this long after Google last showed it. */
export const REVIEW_RETENTION_DAYS = 30;

export type StoredReview = {
  review_id: string;
  author_name: string;
  author_uri: string | null;
  author_photo_uri: string | null;
  rating: number;
  body: string;
  review_uri: string | null;
  published_at: string;
  last_seen_at: string;
  hidden: boolean;
};

export type ListingSummary = {
  rating: number | null;
  reviewCount: number | null;
  mapsUri: string | null;
};

export type PublicReview = Omit<StoredReview, "last_seen_at" | "hidden">;
export type ReviewsData = { listing: ListingSummary; reviews: PublicReview[] };

export function retentionCutoff(now: Date) {
  return new Date(now.getTime() - REVIEW_RETENTION_DAYS * 86_400_000);
}

/** Reviews allowed on the site right now, newest first. */
export function visibleReviews(rows: StoredReview[], now: Date): PublicReview[] {
  const cutoff = retentionCutoff(now).getTime();
  return rows
    .filter((r) => !r.hidden && r.body.trim() !== "" && new Date(r.last_seen_at).getTime() >= cutoff)
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    .map(({ last_seen_at: _seen, hidden: _hidden, ...rest }) => rest);
}

type GoogleReview = {
  name?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  publishTime?: string;
  googleMapsUri?: string;
};

export type GooglePlace = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GoogleReview[];
};

/** Turns Google's answer into rows to save. The review text is kept character for character. */
export function reviewsFromGoogle(place: GooglePlace, seenAt: string) {
  const rows: Omit<StoredReview, "hidden">[] = [];
  for (const r of place.reviews ?? []) {
    const body = r.originalText?.text ?? r.text?.text ?? "";
    const author = r.authorAttribution?.displayName;
    if (!r.name || !author || !r.publishTime || typeof r.rating !== "number" || body.trim() === "") continue;
    rows.push({
      review_id: r.name,
      author_name: author,
      author_uri: r.authorAttribution?.uri ?? null,
      author_photo_uri: r.authorAttribution?.photoUri ?? null,
      rating: r.rating,
      body,
      review_uri: r.googleMapsUri ?? null,
      published_at: r.publishTime,
      last_seen_at: seenAt,
    });
  }
  return rows;
}

export function formatRating(rating: number) {
  return rating.toFixed(1);
}

/** "October 2026" — fixed to the team's time zone so server and browser agree. */
export function reviewMonth(iso: string) {
  return new Intl.DateTimeFormat("en-CA", { month: "long", year: "numeric", timeZone: "America/Toronto" }).format(
    new Date(iso),
  );
}

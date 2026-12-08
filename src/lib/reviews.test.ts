import { describe, expect, it } from "vitest";

import { REVIEW_RETENTION_DAYS, reviewsFromGoogle, visibleReviews, type StoredReview } from "./reviews";

const now = new Date("2026-12-08T12:00:00Z");
const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000).toISOString();

function review(over: Partial<StoredReview>): StoredReview {
  return {
    review_id: "r1",
    author_name: "Sam Example",
    author_uri: null,
    author_photo_uri: null,
    rating: 5,
    body: "Great to work with.",
    review_uri: null,
    published_at: daysAgo(40),
    last_seen_at: daysAgo(0),
    hidden: false,
    ...over,
  };
}

describe("Google review display rules", () => {
  it("keeps a review for 30 days after Google last showed it", () => {
    expect(REVIEW_RETENTION_DAYS).toBe(30);
    const shown = visibleReviews(
      [review({ review_id: "recent", last_seen_at: daysAgo(29) }), review({ review_id: "stale", last_seen_at: daysAgo(31) })],
      now,
    );
    expect(shown.map((r) => r.review_id)).toEqual(["recent"]);
  });

  it("never shows a review that has been hidden", () => {
    const shown = visibleReviews([review({ review_id: "a" }), review({ review_id: "b", hidden: true })], now);
    expect(shown.map((r) => r.review_id)).toEqual(["a"]);
  });

  it("shows the newest review first", () => {
    const shown = visibleReviews(
      [review({ review_id: "old", published_at: daysAgo(90) }), review({ review_id: "new", published_at: daysAgo(3) })],
      now,
    );
    expect(shown.map((r) => r.review_id)).toEqual(["new", "old"]);
  });

  it("saves the review text exactly as written on Google", () => {
    const text = "Levi & Kevin put their clients first.\n\nI recommend K&K! 🏡";
    const rows = reviewsFromGoogle(
      {
        reviews: [
          {
            name: "places/x/reviews/1",
            rating: 5,
            originalText: { text },
            authorAttribution: { displayName: "Sam Example" },
            publishTime: daysAgo(3),
          },
        ],
      },
      now.toISOString(),
    );
    expect(rows[0]?.body).toBe(text);
    expect(rows[0]?.author_name).toBe("Sam Example");
  });
});

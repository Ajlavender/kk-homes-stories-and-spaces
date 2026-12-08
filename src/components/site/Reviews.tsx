import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal, TextAnchor } from "./primitives";
import { googleListing } from "@/content/site";
import { formatRating, reviewMonth, type PublicReview } from "@/lib/reviews";
import { getGoogleReviews } from "@/lib/reviews.functions";

export const reviewsQuery = queryOptions({
  queryKey: ["google-reviews"],
  queryFn: () => getGoogleReviews(),
  staleTime: 60 * 60_000,
});

// Long reviews open folded; the full text is always one click away, never cut.
const FOLD_AT = 340;

function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  const rounded = Math.round(rating);
  return (
    <span role="img" aria-label={`${formatRating(rating)} out of 5 stars`} className={`inline-flex gap-1 text-accent-text ${className}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 ${n <= rounded ? "fill-current" : "fill-none stroke-current"}`}>
          <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
        </svg>
      ))}
    </span>
  );
}

function Avatar({ review }: { review: PublicReview }) {
  const [failed, setFailed] = useState(false);
  const initial = review.author_name.trim().charAt(0).toUpperCase();
  return (
    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted font-display text-lg text-muted-foreground">
      {review.author_photo_uri && !failed ? (
        <img
          src={review.author_photo_uri}
          alt=""
          width={44}
          height={44}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        initial
      )}
    </span>
  );
}

function ReviewCard({ review }: { review: PublicReview }) {
  const long = review.body.length > FOLD_AT;
  const [open, setOpen] = useState(false);
  const bodyId = `review-${review.review_id.slice(-12)}`;

  return (
    <figure className="flex h-full flex-col border border-border border-t-2 border-t-accent-text bg-card p-7 text-card-foreground shadow-card lg:p-9">
      <Stars rating={review.rating} />
      <blockquote className="mt-6 flex-1">
        <p
          id={bodyId}
          className={`whitespace-pre-line font-display text-[1.1875rem] italic leading-[1.5] ${long && !open ? "line-clamp-[8]" : ""}`}
        >
          {review.body}
        </p>
        {long ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((v) => !v)}
            className="mt-4 text-sm font-medium underline decoration-accent-text underline-offset-4 hover:text-accent-text"
          >
            {open ? "Show less" : "Read the full review"}
          </button>
        ) : null}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
        <Avatar review={review} />
        <span className="min-w-0">
          {review.author_uri ? (
            <a
              href={review.author_uri}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate font-medium underline-offset-4 hover:underline"
            >
              {review.author_name}
              <span className="sr-only"> on Google (opens in a new tab)</span>
            </a>
          ) : (
            <span className="block truncate font-medium">{review.author_name}</span>
          )}
          <span className="block text-sm text-muted-foreground">
            <time dateTime={review.published_at}>{reviewMonth(review.published_at)}</time> · Google review
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function ArrowIcon({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-5 w-5 fill-none stroke-current ${back ? "rotate-180" : ""}`} strokeWidth="1.5">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

/** Google reviews of the team, shown exactly as written. Renders nothing if none are saved. */
export function Reviews({
  id = "reviews",
  className = "theme-light",
  compact = false,
}: {
  id?: string;
  className?: string;
  compact?: boolean;
}) {
  const { data } = useSuspenseQuery(reviewsQuery);
  const track = useRef<HTMLUListElement | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, data]);

  if (!data || data.reviews.length === 0) return null;
  const { listing, reviews } = data;

  function step(direction: 1 | -1) {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reduce ? "auto" : "smooth" });
  }

  const control =
    "flex h-12 w-12 items-center justify-center border border-foreground/40 transition-colors hover:border-foreground hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none";

  return (
    <section className={`${className} ${compact ? "py-[clamp(4rem,3rem+4vw,6.5rem)]" : "section-y"}`} aria-labelledby={id}>
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">In their words</p>
            <h2 id={id} className={`${compact ? "display-sub" : "display-section"} mt-6`}>
              From the people <em>we’ve worked with.</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={120}>
            {listing.rating !== null && listing.reviewCount !== null ? (
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-display text-[clamp(2.25rem,1.5rem+1.4vw,3rem)] leading-none">
                  {formatRating(listing.rating)}
                </span>
                <span>
                  <Stars rating={listing.rating} className="block" />
                  <span className="mt-1 block text-sm text-muted-foreground">
                    from {listing.reviewCount} reviews on Google
                  </span>
                </span>
              </p>
            ) : null}
          </Reveal>
        </div>

        <div role="group" aria-roledescription="carousel" aria-label="Google reviews of Kevin and Levi" className={compact ? "mt-10" : "mt-14"}>
          <ul
            ref={track}
            onScroll={measure}
            tabIndex={0}
            aria-label={`${reviews.length} reviews. Scroll sideways or use the previous and next buttons.`}
            className="no-scrollbar relative -my-6 flex snap-x snap-mandatory items-stretch gap-6 has-[button[aria-expanded=true]]:items-start overflow-x-auto overscroll-x-contain py-6 lg:gap-8"
          >
            {reviews.map((r, i) => (
              <li
                key={r.review_id}
                aria-roledescription="slide"
                aria-label={`Review ${i + 1} of ${reviews.length}`}
                className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <ReviewCard review={r} />
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
            <div className="flex gap-3">
              <button type="button" className={control} onClick={() => step(-1)} disabled={edges.start} aria-label="Previous review">
                <ArrowIcon back />
              </button>
              <button type="button" className={control} onClick={() => step(1)} disabled={edges.end} aria-label="Next review">
                <ArrowIcon />
              </button>
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-4">
              {listing.mapsUri ? (
                <TextAnchor href={listing.mapsUri} external>
                  Read all reviews on Google
                </TextAnchor>
              ) : null}
              <TextAnchor href={googleListing.writeReviewUrl} external>
                Leave a review
              </TextAnchor>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Reviews appear exactly as written on Google Maps, for {googleListing.name}.
          </p>
        </div>
      </div>
    </section>
  );
}

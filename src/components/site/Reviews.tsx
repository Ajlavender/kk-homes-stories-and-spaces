import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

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
// The row moves on by one review at this pace, and waits this long after a visitor touches it.
const AUTO_ADVANCE_MS = 6000;
const AUTO_RESUME_MS = 9000;
const LOOP_FROM = 4;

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

function ReviewCard({ review, repeat = false }: { review: PublicReview; repeat?: boolean }) {
  const long = review.body.length > FOLD_AT;
  const [open, setOpen] = useState(false);
  const bodyId = `review-${review.review_id.slice(-12)}${repeat ? "-b" : ""}`;
  // Repeated copies stay clickable but are skipped by keyboards and screen readers.
  const tab = repeat ? -1 : undefined;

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
            tabIndex={tab}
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
              tabIndex={tab}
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
  title,
  intro,
}: {
  title?: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
  compact?: boolean;
}) {
  const { data } = useSuspenseQuery(reviewsQuery);
  const track = useRef<HTMLUListElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const hold = useRef({ hover: false, focus: false, visible: false, touchedAt: 0 });
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const count = data?.reviews.length ?? 0;
  // With enough reviews the row repeats itself so it can travel forever in one direction.
  const endless = count >= LOOP_FROM;

  /** Width of one full set of cards, or 0 when the row does not repeat. */
  const loopWidth = useCallback(() => {
    const items = track.current?.children;
    const first = items?.[0] as HTMLElement | undefined;
    const repeat = items?.[count] as HTMLElement | undefined;
    return first && repeat ? repeat.offsetLeft - first.offsetLeft : 0;
  }, [count]);

  const step = useCallback(
    (direction: 1 | -1) => {
      const el = track.current;
      const card = el?.querySelector("li");
      if (!el || !card) return;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      const distance = card.getBoundingClientRect().width + gap;
      const width = loopWidth();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;

      if (width > 0) {
        // Hop to the matching spot in the other copy first, so there is always room to move.
        if (direction === -1 && el.scrollLeft < distance / 2) el.scrollTo({ left: el.scrollLeft + width, behavior: "instant" });
        if (direction === 1 && atEnd) el.scrollTo({ left: el.scrollLeft - width, behavior: "instant" });
      } else if (direction === 1 && atEnd) {
        el.scrollTo({ left: 0, behavior: reduce ? "instant" : "smooth" });
        return;
      } else if (direction === -1 && el.scrollLeft <= 4) {
        el.scrollTo({ left: el.scrollWidth, behavior: reduce ? "instant" : "smooth" });
        return;
      }
      el.scrollBy({ left: direction * distance, behavior: reduce ? "instant" : "smooth" });
    },
    [loopWidth],
  );

  // Once a move has finished, quietly return from the repeated copy to the original.
  const onScroll = useCallback(() => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const el = track.current;
      const width = loopWidth();
      if (el && width > 0 && el.scrollLeft >= width - 2) el.scrollTo({ left: el.scrollLeft - width, behavior: "instant" });
    }, 140);
  }, [loopWidth]);

  useEffect(() => () => clearTimeout(settle.current), []);

  // Visitors who ask for less motion start with the row still.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || !playing || count < 2) return;
    const seen = new IntersectionObserver(([entry]) => {
      hold.current.visible = entry?.isIntersecting ?? false;
    }, { threshold: 0.35 });
    seen.observe(el);
    const timer = setInterval(() => {
      const h = hold.current;
      const reading = el.querySelector('button[aria-expanded="true"]') !== null;
      if (document.hidden || !h.visible || h.hover || h.focus || reading) return;
      if (Date.now() - h.touchedAt < AUTO_RESUME_MS) return;
      step(1);
    }, AUTO_ADVANCE_MS);
    return () => {
      clearInterval(timer);
      seen.disconnect();
    };
  }, [playing, count, step]);

  if (!data || data.reviews.length === 0) return null;
  const { listing, reviews } = data;
  const slides = endless ? [...reviews, ...reviews] : reviews;

  const control =
    "flex h-12 w-12 items-center justify-center border border-foreground/40 transition-colors hover:border-foreground hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none";

  return (
    <section className={`${className} ${compact ? "py-[clamp(4rem,3rem+4vw,6.5rem)]" : "section-y"}`} aria-labelledby={id}>
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">In their words</p>
            <h2 id={id} className={`${compact ? "display-sub" : "display-section"} mt-6`}>
              {title ?? (
                <>
                  From the people <em>we’ve worked with.</em>
                </>
              )}
            </h2>
            {intro ? <div className="mt-8 max-w-xl space-y-5">{intro}</div> : null}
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

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Google reviews of Kevin and Levi"
          className={compact ? "mt-10" : "mt-14"}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hold.current.hover = true;
          }}
          onPointerLeave={() => {
            hold.current.hover = false;
          }}
          onPointerDown={() => {
            hold.current.touchedAt = Date.now();
          }}
          onFocus={() => {
            hold.current.focus = true;
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) hold.current.focus = false;
          }}
        >
          <ul
            ref={track}
            onScroll={onScroll}
            tabIndex={0}
            aria-label={`${reviews.length} reviews. They move on by themselves; use the pause, previous and next buttons to control them.`}
            className="no-scrollbar relative -my-6 flex snap-x snap-mandatory items-stretch gap-6 has-[button[aria-expanded=true]]:items-start overflow-x-auto overscroll-x-contain py-6 lg:gap-8"
          >
            {slides.map((r, i) => {
              const repeat = i >= reviews.length;
              return (
                <li
                  key={`${r.review_id}-${repeat ? "b" : "a"}`}
                  aria-roledescription="slide"
                  aria-label={`Review ${(i % reviews.length) + 1} of ${reviews.length}`}
                  aria-hidden={repeat || undefined}
                  className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
                >
                  <ReviewCard review={r} repeat={repeat} />
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
            <div className="flex gap-3">
              <button type="button" className={control} onClick={() => step(-1)} aria-label="Previous review">
                <ArrowIcon back />
              </button>
              <button type="button" className={control} onClick={() => step(1)} aria-label="Next review">
                <ArrowIcon />
              </button>
              {count > 1 ? (
                <button
                  type="button"
                  className={control}
                  onClick={() => setPlaying((v) => !v)}
                  aria-label={playing ? "Pause the reviews" : "Play the reviews"}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    {playing ? <path d="M8 6h2.5v12H8zM13.5 6H16v12h-2.5z" /> : <path d="M9 6l9 6-9 6z" />}
                  </svg>
                </button>
              ) : null}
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
            Reviews appear exactly as written on Google Maps, for {googleListing.name}
          </p>
        </div>
      </div>
    </section>
  );
}

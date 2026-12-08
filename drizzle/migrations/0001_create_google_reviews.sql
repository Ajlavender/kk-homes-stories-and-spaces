CREATE TABLE public.google_listing (
  place_id text PRIMARY KEY,
  rating numeric(2,1),
  review_count integer,
  maps_uri text,
  fetched_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.google_listing TO anon, authenticated;
GRANT ALL ON public.google_listing TO service_role;
ALTER TABLE public.google_listing ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read the listing summary" ON public.google_listing
  FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.google_reviews (
  review_id text PRIMARY KEY,
  place_id text NOT NULL,
  author_name text NOT NULL,
  author_uri text,
  author_photo_uri text,
  rating smallint NOT NULL,
  body text NOT NULL,
  review_uri text,
  published_at timestamptz NOT NULL,
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  hidden boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX google_reviews_place_seen_idx ON public.google_reviews (place_id, last_seen_at DESC);
GRANT SELECT ON public.google_reviews TO anon, authenticated;
GRANT ALL ON public.google_reviews TO service_role;
ALTER TABLE public.google_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read reviews that are not hidden" ON public.google_reviews
  FOR SELECT TO anon, authenticated USING (hidden = false);
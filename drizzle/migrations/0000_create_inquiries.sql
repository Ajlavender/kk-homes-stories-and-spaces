CREATE TABLE public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  preferred_contact TEXT NOT NULL DEFAULT 'either',
  category TEXT NOT NULL,
  message TEXT NOT NULL,
  marketing_consent BOOLEAN NOT NULL DEFAULT false,
  source_page TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  ip_hash TEXT,
  crm_status TEXT NOT NULL DEFAULT 'not_configured',
  crm_error TEXT,
  CONSTRAINT inquiries_category_check CHECK (category IN ('buying','selling','general','community','hello')),
  CONSTRAINT inquiries_preferred_check CHECK (preferred_contact IN ('email','phone','either')),
  CONSTRAINT inquiries_contact_check CHECK (email IS NOT NULL OR phone IS NOT NULL)
);
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX inquiries_ip_hash_created_idx ON public.inquiries (ip_hash, created_at DESC);
CREATE INDEX inquiries_created_idx ON public.inquiries (created_at DESC);
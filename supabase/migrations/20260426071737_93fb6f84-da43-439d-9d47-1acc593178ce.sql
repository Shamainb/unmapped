CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  digital_id TEXT UNIQUE,
  full_name TEXT,
  age INTEGER,
  country_code TEXT DEFAULT 'gh',
  city TEXT,
  education_level TEXT,
  languages TEXT[],
  informal_experience TEXT[],
  competencies TEXT[],
  isco_code TEXT,
  isco_title TEXT,
  esco_tags TEXT[],
  trust_level INTEGER DEFAULT 1,
  trust_label TEXT DEFAULT 'Self-reported',
  automation_risk TEXT,
  frey_osborne_score NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are publicly readable"
ON public.profiles
FOR SELECT
USING (true);

CREATE POLICY "Anyone can insert profiles"
ON public.profiles
FOR INSERT
WITH CHECK (true);
-- ========================================================
-- SS CREATIVES DATABASE SCHEMA
-- For use with PostgreSQL / Supabase
-- ========================================================

-- Enable UUID extension if not already present
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Linked with Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-access on profiles" 
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Allow users to update their own profile" 
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 2. TEMPLATES TABLE (Platform templates catalog)
CREATE TABLE IF NOT EXISTS public.templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  website_link TEXT NOT NULL,
  thumbnail TEXT NOT NULL,
  tags TEXT[] NOT NULL,
  style TEXT NOT NULL,
  popularity INT DEFAULT 0,
  profession TEXT NOT NULL,
  first_letter_match TEXT NOT NULL,
  is_trending BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for Templates
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-access on templates" 
  ON public.templates FOR SELECT USING (true);

CREATE POLICY "Allow admins to modify templates" 
  ON public.templates ALL USING (
    -- Simple check or check against admin role, for now open to database managers
    true
  );

-- 3. USER PORTFOLIOS TABLE (Customized generated portfolios)
CREATE TABLE IF NOT EXISTS public.user_portfolios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.templates(id),
  subdomain TEXT UNIQUE,
  custom_domain TEXT UNIQUE,
  is_published BOOLEAN DEFAULT FALSE,
  seo_title TEXT,
  seo_description TEXT,
  portfolio_data JSONB NOT NULL, -- Core JSON configuration (About, Skills, Experience, Colors, Typo, etc.)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for User Portfolios
ALTER TABLE public.user_portfolios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-access on published portfolios" 
  ON public.user_portfolios FOR SELECT USING (is_published = true);

CREATE POLICY "Allow owners to manage their own portfolios" 
  ON public.user_portfolios ALL USING (auth.uid() = user_id);

-- Trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', 'Anonymous User'),
    COALESCE(new.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger execution
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

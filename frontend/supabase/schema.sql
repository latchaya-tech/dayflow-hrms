-- DAYFLOW HRMS - DATABASE SCHEMA & SUPABASE TRIGGERS
-- Execute this in the Supabase SQL Editor (https://app.supabase.com -> SQL Editor)

-- 1. Create the profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  employee_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('employee', 'admin')) DEFAULT 'employee',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Index for fast lookup on employee_id and role
CREATE INDEX IF NOT EXISTS idx_profiles_employee_id ON public.profiles(employee_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. RLS Policies
-- Allow users to read their own profile, or admins to read all profiles
CREATE POLICY "Users can read own profile or admins read all"
  ON public.profiles
  FOR SELECT
  USING (
    auth.uid() = id 
    OR 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id);

-- Allow profile creation during registration (handled by SECURITY DEFINER function or direct insert)
CREATE POLICY "Enable insert for authenticated users and triggers"
  ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id OR true);

-- 4. Automatic Profile Creation Function & Trigger on Sign Up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_full_name TEXT;
  v_employee_id TEXT;
  v_role TEXT;
BEGIN
  -- Extract metadata provided during auth.signUp()
  v_full_name := COALESCE(
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'name',
    SPLIT_PART(NEW.email, '@', 1)
  );
  
  v_employee_id := COALESCE(
    NEW.raw_user_meta_data->>'employee_id',
    'EMP-' || UPPER(SUBSTRING(MD5(RANDOM()::text) FROM 1 FOR 6))
  );

  v_role := COALESCE(
    NEW.raw_user_meta_data->>'role',
    'employee'
  );

  -- Ensure role is valid
  IF v_role NOT IN ('employee', 'admin') THEN
    v_role := 'employee';
  END IF;

  -- Insert profile
  INSERT INTO public.profiles (id, full_name, employee_id, email, role, created_at, updated_at)
  VALUES (
    NEW.id,
    v_full_name,
    v_employee_id,
    NEW.email,
    v_role,
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    employee_id = EXCLUDED.employee_id,
    role = EXCLUDED.role,
    updated_at = NOW();

  RETURN NEW;
END;
$$;

-- Trigger firing after user creation in auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 5. Helper trigger for updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS handle_updated_at ON public.profiles;
CREATE TRIGGER handle_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

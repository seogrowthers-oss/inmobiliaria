/*
  ESQUEMA PROFESIONAL INMOBILIARIA PRO
  Ejecutar en el SQL Editor de Supabase
*/

-- 1. Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- 2. Tablas del Sistema
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'vendedor' CHECK (role IN ('admin', 'vendedor')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.properties (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  address TEXT NOT NULL,
  location_coords GEOGRAPHY(POINT) NOT NULL,
  features JSONB DEFAULT '{}'::jsonb,
  status TEXT DEFAULT 'disponible' CHECK (status IN ('disponible', 'vendida')),
  created_by UUID REFERENCES public.profiles(id)
);

CREATE TABLE public.marketing_content (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  property_id UUID REFERENCES public.properties(id) ON DELETE CASCADE,
  ig_copy TEXT,
  linkedin_copy TEXT,
  seo_title TEXT,
  hashtags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Funciones de Automatización
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at_properties
BEFORE UPDATE ON public.properties
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. Seguridad RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_content ENABLE ROW LEVEL SECURITY;

-- Políticas para 'properties'
CREATE POLICY "Lectura pública de propiedades disponibles"
ON public.properties FOR SELECT
USING (status = 'disponible');

CREATE POLICY "Solo personal autorizado puede modificar propiedades"
ON public.properties FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'vendedor')
  )
);

-- Políticas para 'profiles'
CREATE POLICY "Usuarios pueden ver su propio perfil"
ON public.profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Usuarios pueden editar su propio perfil"
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

-- 5. Bucket de Almacenamiento
-- (Debe crearse manualmente el bucket 'properties-images' o vía API)
-- Insertar política para Storage (requiere extensión de auth)
-- NOTA: Esto se configura usualmente en la UI de Supabase Storage.

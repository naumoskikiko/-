
-- Create categories table
CREATE TABLE public.categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  in_stock BOOLEAN NOT NULL DEFAULT true,
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Insert the existing categories
INSERT INTO public.categories (name, slug, description) VALUES 
('Цевки', 'pipes', 'Широк избор на квалитетни цевки за водовод и канализација. PVC, полиетилен, бакар и мултислојни цевки во различни димензии.'),
('Славини', 'faucets', 'Квалитетни славини за кујна, бања и надворешна употреба. Модерни дизајни со долготрајност и функционалност.'),
('Фитинзи', 'fittings', 'Фитинзи за поврзување на цевки и системи'),
('Бојлери', 'water-heaters', 'Електрични и гасни бојлери за топла вода'),
('Санитарии', 'sanitary-ware', 'Тоалетни шоли, мијалници и санитарна опрема'),
('Додатоци', 'accessories', 'Различни додатоци за водоводни инсталации');

-- Enable RLS on both tables
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public read access (since this is a public catalog)
CREATE POLICY "Allow public read access to categories" 
  ON public.categories 
  FOR SELECT 
  USING (true);

CREATE POLICY "Allow public read access to products" 
  ON public.products 
  FOR SELECT 
  USING (true);

-- Create policies for admin operations (you can restrict these later with proper admin roles)
CREATE POLICY "Allow insert to categories" 
  ON public.categories 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Allow update to categories" 
  ON public.categories 
  FOR UPDATE 
  USING (true);

CREATE POLICY "Allow delete to categories" 
  ON public.categories 
  FOR DELETE 
  USING (true);

CREATE POLICY "Allow insert to products" 
  ON public.products 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Allow update to products" 
  ON public.products 
  FOR UPDATE 
  USING (true);

CREATE POLICY "Allow delete to products" 
  ON public.products 
  FOR DELETE 
  USING (true);

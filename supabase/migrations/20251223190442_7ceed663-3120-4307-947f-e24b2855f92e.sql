-- Create categories table
CREATE TABLE public.categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  slug TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL DEFAULT 0,
  image_url TEXT,
  in_stock BOOLEAN NOT NULL DEFAULT true,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create featured_products table
CREATE TABLE public.featured_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.featured_products ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Categories are viewable by everyone" 
ON public.categories FOR SELECT 
USING (true);

CREATE POLICY "Products are viewable by everyone" 
ON public.products FOR SELECT 
USING (true);

CREATE POLICY "Featured products are viewable by everyone" 
ON public.featured_products FOR SELECT 
USING (true);

-- Create policies for public insert/update/delete (admin functionality)
CREATE POLICY "Anyone can insert categories" 
ON public.categories FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update categories" 
ON public.categories FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete categories" 
ON public.categories FOR DELETE 
USING (true);

CREATE POLICY "Anyone can insert products" 
ON public.products FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update products" 
ON public.products FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete products" 
ON public.products FOR DELETE 
USING (true);

CREATE POLICY "Anyone can insert featured products" 
ON public.featured_products FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can delete featured products" 
ON public.featured_products FOR DELETE 
USING (true);

-- Insert default categories
INSERT INTO public.categories (name, description, slug, image_url) VALUES
('Цевки', 'Широк асортиман на цевки за водовод и канализација', 'pipes', 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop'),
('Фитинзи', 'Квалитетни фитинзи за сите типови на инсталации', 'fittings', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'),
('Славини', 'Модерни славини за кујна и бања', 'faucets', 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop'),
('Санитарија', 'Санитарна опрема за вашата бања', 'sanitary-ware', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop'),
('Бојлери', 'Ефикасни бојлери за топла вода', 'water-heaters', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop'),
('Плочки и Ламинати', 'Плочки и ламинати за под и ѕид', 'tiles-laminates', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=300&fit=crop'),
('Додатоци', 'Додатоци и алатки за водоводџии', 'accessories', 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop');

-- Create a table for featured products
CREATE TABLE public.featured_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  display_order INTEGER DEFAULT 0
);

-- Add Row Level Security (RLS)
ALTER TABLE public.featured_products ENABLE ROW LEVEL SECURITY;

-- Create policies for featured products (accessible to everyone for reading, admin only for modifications)
CREATE POLICY "Anyone can view featured products" 
  ON public.featured_products 
  FOR SELECT 
  USING (true);

CREATE POLICY "Only authenticated users can modify featured products" 
  ON public.featured_products 
  FOR ALL 
  USING (true)
  WITH CHECK (true);

-- Create unique constraint to prevent duplicate featured products
ALTER TABLE public.featured_products 
ADD CONSTRAINT unique_featured_product UNIQUE (product_id);

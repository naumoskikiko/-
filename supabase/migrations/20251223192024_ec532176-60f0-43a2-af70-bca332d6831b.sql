-- Create a public bucket for product images (idempotent)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'product-images') THEN
    INSERT INTO storage.buckets (id, name, public)
    VALUES ('product-images', 'product-images', true);
  ELSE
    UPDATE storage.buckets
    SET public = true
    WHERE id = 'product-images';
  END IF;
END $$;

-- Storage policies for product images (idempotent)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Public read product images'
  ) THEN
    EXECUTE 'CREATE POLICY "Public read product images" ON storage.objects FOR SELECT USING (bucket_id = ''product-images'')';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Anyone can upload product images'
  ) THEN
    EXECUTE 'CREATE POLICY "Anyone can upload product images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = ''product-images'')';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Anyone can update product images'
  ) THEN
    EXECUTE 'CREATE POLICY "Anyone can update product images" ON storage.objects FOR UPDATE USING (bucket_id = ''product-images'') WITH CHECK (bucket_id = ''product-images'')';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Anyone can delete product images'
  ) THEN
    EXECUTE 'CREATE POLICY "Anyone can delete product images" ON storage.objects FOR DELETE USING (bucket_id = ''product-images'')';
  END IF;
END $$;

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useProducts = (categorySlug?: string) => {
  return useQuery({
    queryKey: ['products', categorySlug],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select(`
          *,
          categories (
            name,
            slug
          )
        `)
        .order('name');

      // First get all products with their categories
      const { data: allProducts, error } = await query;
      
      if (error) {
        console.error('Error fetching products:', error);
        throw error;
      }

      // If no category filter is specified, return all products
      if (!categorySlug) {
        return allProducts;
      }

      // Filter products by category slug
      const filteredProducts = allProducts?.filter(product => 
        product.categories?.slug === categorySlug
      ) || [];
      
      return filteredProducts;
    },
  });
};

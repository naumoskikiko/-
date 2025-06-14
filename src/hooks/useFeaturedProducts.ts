
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useFeaturedProducts = () => {
  return useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('featured_products')
        .select(`
          *,
          products (
            id,
            name,
            description,
            price,
            image_url,
            in_stock,
            categories (
              name,
              slug
            )
          )
        `)
        .order('display_order');

      if (error) {
        console.error('Error fetching featured products:', error);
        throw error;
      }

      return data;
    },
  });
};

export const useAddFeaturedProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { product_id: string; display_order?: number }) => {
      const { data: result, error } = await supabase
        .from('featured_products')
        .insert([data])
        .select()
        .single();

      if (error) {
        console.error('Error adding featured product:', error);
        throw error;
      }

      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['featured-products'] });
    },
  });
};

export const useRemoveFeaturedProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (featuredProductId: string) => {
      const { error } = await supabase
        .from('featured_products')
        .delete()
        .eq('id', featuredProductId);

      if (error) {
        console.error('Error removing featured product:', error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['featured-products'] });
    },
  });
};

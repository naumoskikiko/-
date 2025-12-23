
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const useProductSearch = (searchQuery: string) => {
  return useQuery({
    queryKey: ['product-search', searchQuery],
    queryFn: async () => {
      if (!searchQuery || searchQuery.trim().length < 2) {
        return [];
      }

      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          categories (
            name,
            slug
          )
        `)
        .or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .order('name')
        .limit(20);

      if (error) {
        console.error('Error searching products:', error);
        throw error;
      }

      return data;
    },
    enabled: !!searchQuery && searchQuery.trim().length >= 2,
  });
};

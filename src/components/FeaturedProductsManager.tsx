
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Trash2, Plus, Star } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useFeaturedProducts, useAddFeaturedProduct, useRemoveFeaturedProduct } from '@/hooks/useFeaturedProducts';
import { useToast } from '@/hooks/use-toast';

const FeaturedProductsManager = () => {
  const [selectedProductId, setSelectedProductId] = useState('');
  const { data: allProducts } = useProducts();
  const { data: featuredProducts, isLoading } = useFeaturedProducts();
  const addFeaturedMutation = useAddFeaturedProduct();
  const removeFeaturedMutation = useRemoveFeaturedProduct();
  const { toast } = useToast();

  const featuredProductIds = featuredProducts?.map(fp => fp.product_id) || [];
  const availableProducts = allProducts?.filter(product => 
    !featuredProductIds.includes(product.id)
  ) || [];

  const handleAddFeatured = async () => {
    if (!selectedProductId) return;

    try {
      await addFeaturedMutation.mutateAsync({
        product_id: selectedProductId,
        display_order: (featuredProducts?.length || 0) + 1
      });
      
      setSelectedProductId('');
      toast({
        title: "Успешно!",
        description: "Производот е додаден во препорачани"
      });
    } catch (error) {
      toast({
        title: "Грешка",
        description: "Настана грешка при додавање на производот",
        variant: "destructive"
      });
    }
  };

  const handleRemoveFeatured = async (featuredProductId: string, productName: string) => {
    if (window.confirm(`Дали сте сигурни дека сакате да го отстраните "${productName}" од препорачани производи?`)) {
      try {
        await removeFeaturedMutation.mutateAsync(featuredProductId);
        toast({
          title: "Успешно!",
          description: "Производот е отстранет од препорачани"
        });
      } catch (error) {
        toast({
          title: "Грешка",
          description: "Настана грешка при отстранување на производот",
          variant: "destructive"
        });
      }
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Препорачани производи</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Се вчитуваат препорачаните производи...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-500" />
          Препорачани производи ({featuredProducts?.length || 0})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add new featured product */}
        <div className="flex gap-2">
          <Select value={selectedProductId} onValueChange={setSelectedProductId}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Изберете производ за додавање..." />
            </SelectTrigger>
            <SelectContent>
              {availableProducts.map((product) => (
                <SelectItem key={product.id} value={product.id}>
                  {product.name} - {product.price} ден
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button 
            onClick={handleAddFeatured}
            disabled={!selectedProductId || addFeaturedMutation.isPending}
          >
            <Plus className="w-4 h-4 mr-1" />
            Додај
          </Button>
        </div>

        {/* Featured products list */}
        <div className="space-y-4">
          {featuredProducts?.map((featuredProduct) => (
            <div key={featuredProduct.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <img 
                  src={featuredProduct.products?.image_url || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=100&h=100&fit=crop'}
                  alt={featuredProduct.products?.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{featuredProduct.products?.name}</h3>
                  <p className="text-sm text-gray-600">{featuredProduct.products?.description}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="font-bold text-plumbing-blue">{featuredProduct.products?.price} ден</span>
                    <Badge variant={featuredProduct.products?.in_stock ? "default" : "destructive"}>
                      {featuredProduct.products?.in_stock ? 'На залиха' : 'Нема на залиха'}
                    </Badge>
                    <Badge variant="outline">
                      {featuredProduct.products?.categories?.name}
                    </Badge>
                  </div>
                </div>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleRemoveFeatured(featuredProduct.id, featuredProduct.products?.name || '')}
                disabled={removeFeaturedMutation.isPending}
              >
                <Trash2 className="w-4 h-4" />
                Отстрани
              </Button>
            </div>
          ))}
          
          {featuredProducts?.length === 0 && (
            <p className="text-gray-500 text-center py-8">Нема препорачани производи.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default FeaturedProductsManager;

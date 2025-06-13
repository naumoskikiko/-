
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2 } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useDeleteProduct } from '@/hooks/useProductMutations';
import { useToast } from '@/hooks/use-toast';

const AdminProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { data: products, isLoading } = useProducts(selectedCategory === 'all' ? undefined : selectedCategory);
  const deleteProductMutation = useDeleteProduct();
  const { toast } = useToast();

  const categories = [
    { value: 'all', label: 'Сите категории' },
    { value: 'pipes', label: 'Цевки' },
    { value: 'fittings', label: 'Фитинзи' },
    { value: 'faucets', label: 'Славини' },
    { value: 'water-heaters', label: 'Бојлери' },
    { value: 'sanitary-ware', label: 'Санитарии' },
    { value: 'tiles', label: 'Плочки' },
    { value: 'laminates', label: 'Ламинати' },
    { value: 'accessories', label: 'Додатоци' }
  ];

  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (window.confirm(`Дали сте сигурни дека сакате да го избришете производот "${productName}"?`)) {
      try {
        await deleteProductMutation.mutateAsync(productId);
        toast({
          title: "Успешно!",
          description: "Производот е успешно избришан"
        });
      } catch (error) {
        toast({
          title: "Грешка",
          description: "Настана грешка при бришење на производот",
          variant: "destructive"
        });
      }
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Листа на производи</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Се вчитуваат производите...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Листа на производи ({products?.length || 0})</span>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Изберете категорија" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products?.map((product) => (
            <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <img 
                  src={product.image_url || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=100&h=100&fit=crop'}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.description}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="font-bold text-plumbing-blue">{product.price} ден</span>
                    <Badge variant={product.in_stock ? "default" : "destructive"}>
                      {product.in_stock ? 'На залиха' : 'Нема на залиха'}
                    </Badge>
                  </div>
                </div>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDeleteProduct(product.id, product.name)}
                disabled={deleteProductMutation.isPending}
              >
                <Trash2 className="w-4 h-4" />
                Избриши
              </Button>
            </div>
          ))}
          
          {products?.length === 0 && (
            <p className="text-gray-500 text-center py-8">Нема производи за прикажување.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminProductList;

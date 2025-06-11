
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useCategories } from '@/hooks/useCategories';
import { useAddProduct } from '@/hooks/useProductMutations';
import { useToast } from '@/hooks/use-toast';

const ProductForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image_url: '',
    in_stock: true,
    category_id: ''
  });

  const { data: categories } = useCategories();
  const addProductMutation = useAddProduct();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || !formData.category_id) {
      toast({
        title: "Грешка",
        description: "Ве молиме пополнете ги сите задолжителни полиња",
        variant: "destructive"
      });
      return;
    }

    try {
      await addProductMutation.mutateAsync({
        name: formData.name,
        description: formData.description || undefined,
        price: parseFloat(formData.price),
        image_url: formData.image_url || undefined,
        in_stock: formData.in_stock,
        category_id: formData.category_id
      });

      toast({
        title: "Успешно!",
        description: "Производот е успешно додаден"
      });

      // Reset form
      setFormData({
        name: '',
        description: '',
        price: '',
        image_url: '',
        in_stock: true,
        category_id: ''
      });
    } catch (error) {
      toast({
        title: "Грешка",
        description: "Настана грешка при додавање на производот",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Додај нов производ</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Име на производ *</Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Внесете име на производот"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Опис</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Внесете опис на производот"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="price">Цена (денари) *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <Label htmlFor="image_url">URL на слика</Label>
            <Input
              id="image_url"
              type="url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <Label htmlFor="category">Категорија *</Label>
            <Select
              value={formData.category_id}
              onValueChange={(value) => setFormData({ ...formData, category_id: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Изберете категорија" />
              </SelectTrigger>
              <SelectContent>
                {categories?.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <input
              id="in_stock"
              type="checkbox"
              checked={formData.in_stock}
              onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
              className="rounded"
            />
            <Label htmlFor="in_stock">На залиха</Label>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-plumbing-blue hover:bg-plumbing-dark-blue"
            disabled={addProductMutation.isPending}
          >
            {addProductMutation.isPending ? 'Се додава...' : 'Додај производ'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProductForm;

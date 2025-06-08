
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  inStock: boolean;
  category: string;
}

interface CategoryPageProps {
  title: string;
  description: string;
  products: Product[];
}

const CategoryPage = ({ title, description, products }: CategoryPageProps) => {
  const [sortBy, setSortBy] = useState('name');
  const [filterInStock, setFilterInStock] = useState(false);

  const filteredProducts = products.filter(product => 
    !filterInStock || product.inStock
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return parseInt(a.price.replace(/\D/g, '')) - parseInt(b.price.replace(/\D/g, ''));
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category header */}
      <div className="bg-white py-12 border-b">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-lg text-gray-600 max-w-3xl">{description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters and sorting */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">
              {sortedProducts.length} производи
            </span>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={filterInStock}
                onChange={(e) => setFilterInStock(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm text-gray-600">Само достапни</span>
            </label>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Сортирај по:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Име</SelectItem>
                <SelectItem value="price">Цена</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
              <div className="relative overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <Badge variant="destructive">Нема на залиха</Badge>
                  </div>
                )}
                {product.inStock && (
                  <Badge className="absolute top-4 left-4 bg-green-600">
                    На залиха
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-plumbing-blue">{product.price}</span>
                  <Button 
                    size="sm" 
                    className="bg-plumbing-blue hover:bg-plumbing-dark-blue"
                    disabled={!product.inStock}
                  >
                    Детали
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Нема производи кои ги исполнуваат критериумите.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;

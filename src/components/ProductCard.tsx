
import { Link } from 'react-router-dom';
import { Package, Tag } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  in_stock: boolean;
  categories?: {
    name: string;
    slug: string;
  };
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300">
      <div className="relative overflow-hidden">
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
        )}
        <Badge 
          variant={product.in_stock ? "default" : "destructive"}
          className="absolute top-4 right-4"
        >
          {product.in_stock ? 'На залиха' : 'Нема залиха'}
        </Badge>
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-plumbing-blue transition-colors">
          {product.name}
        </h3>
        
        {product.description && (
          <p className="text-gray-600 mb-4 line-clamp-2">
            {product.description}
          </p>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <Tag className="w-4 h-4 text-plumbing-blue" />
            <span className="text-lg font-bold text-plumbing-blue">
              {product.price} ден
            </span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <Button 
            className="w-full bg-plumbing-blue hover:bg-plumbing-dark-blue"
          >
            Детали
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

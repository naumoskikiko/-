
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, Tag, Info } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useProducts } from '@/hooks/useProducts';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: products } = useProducts();
  
  const product = products?.find(p => p.id === id);

  if (!product) {
    return (
      <div>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Производот не е пронајден</h1>
            <Link to="/">
              <Button>Назад кон почетна</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <Link to={`/category/${product.categories?.slug || ''}`}>
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад кон категорија
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border">
              {product.image_url ? (
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <Package className="w-16 h-16 text-gray-400" />
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">
                  {product.categories?.name}
                </Badge>
                <Badge variant={product.in_stock ? "default" : "destructive"}>
                  {product.in_stock ? 'На залиха' : 'Нема залиха'}
                </Badge>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-5 h-5 text-plumbing-blue" />
                <span className="text-2xl font-bold text-plumbing-blue">
                  {product.price} ден
                </span>
              </div>
            </div>

            {product.description && (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Info className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-gray-900">Опис</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </CardContent>
              </Card>
            )}

            <div className="space-y-4">
              <Button 
                size="lg" 
                className="w-full bg-plumbing-blue hover:bg-plumbing-dark-blue"
                disabled={!product.in_stock}
              >
                {product.in_stock ? 'Контактирај за нарачка' : 'Недостапен'}
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full"
                asChild
              >
                <Link to="/contact">
                  Контактирај за повеќе информации
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;

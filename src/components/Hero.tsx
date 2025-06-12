
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const Hero = () => {
  const featuredProducts = [
    {
      id: 1,
      name: 'PVC Цевки',
      description: 'Квалитетни PVC цевки за водовод',
      price: 'од 150 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&h=200&fit=crop',
      badge: 'Популарно'
    },
    {
      id: 2,
      name: 'Кујнски Славини',
      description: 'Модерни славини за кујна',
      price: 'од 2.500 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=200&fit=crop',
      badge: 'Ново'
    },
    {
      id: 3,
      name: 'Бојлери',
      description: 'Електрични бојлери за топла вода',
      price: 'од 8.000 ден',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop',
      badge: 'Попуст'
    }
  ];

  return (
    <section className="relative">
      {/* Main hero */}
      <div className="plumbing-gradient text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Професионални
                <span className="block text-blue-200">водоводни решенија</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Широк асортиман на квалитетни производи за плочки, санитарија, ламинати и водоводни материјали. Бесплатна достава во Прилеп
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
                <Button size="lg" variant="secondary" className="text-plumbing-blue">
                  Прегледај производи
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-plumbing-blue" asChild>
                  <Link to="/contact">Контактирај за нарачка</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-4">Зошто да изберете Шерет?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3"></div>
                    <span>Со 27 години искуство</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3"></div>
                    <span>Конкурентни цени</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3"></div>
                    <span>Пријателска и транспарентна комуникација</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3"></div>
                    <span>100% задоволни клиенти</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3"></div>
                    <span>Брза и сигурна достава низ цела Македонија</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured products */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Препорачани производи
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Погледнете ги нашите најпопуларни производи и специјални понуди
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-plumbing-blue">
                    {product.badge}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-plumbing-blue">{product.price}</span>
                    <Button size="sm" className="bg-plumbing-blue hover:bg-plumbing-dark-blue">
                      Детали
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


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
      name: 'Плочки за Бања',
      description: 'Модерни плочки за бања и кујна',
      price: 'од 800 ден/м²',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      badge: 'Попуст'
    }
  ];

  return (
    <section className="relative">
      {/* Main hero */}
      <div 
        className="relative text-white py-16 md:py-20 lg:py-24 bg-cover bg-center bg-no-repeat min-h-[80vh] md:min-h-[70vh]"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.55)), url('/lovable-uploads/aa9102d2-31ab-4be7-93fe-848d582d9005.png')`
        }}
      >
        <div className="container mx-auto px-4 h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
            <div className="animate-fade-in text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Шерет
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl mb-8 text-blue-100 leading-relaxed">
                Водечки дистрибутер на плочки, санитарија, ламинати и водоводни решенија во Прилеп. Со над 27 години искуство, обезбедуваме квалитетни производи и професионална услуга.
              </p>
              <div className="flex justify-center lg:justify-start">
                <Button size="lg" variant="secondary" className="text-plumbing-blue px-8 py-3 text-lg" asChild>
                  <Link to="/contact">Контактирај за нарачка</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white bg-opacity-15 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center lg:text-left border border-white border-opacity-20">
                <h3 className="text-xl md:text-2xl font-semibold mb-6">27 години доверба во плочки, санитарија, ламинати и водоводни решенија.</h3>
                <ul className="space-y-4">
                  <li className="flex items-center justify-center lg:justify-start">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm md:text-base">Со 27 години искуство</span>
                  </li>
                  <li className="flex items-center justify-center lg:justify-start">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm md:text-base">Конкурентни цени</span>
                  </li>
                  <li className="flex items-center justify-center lg:justify-start">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm md:text-base">Пријателска и транспарентна комуникација</span>
                  </li>
                  <li className="flex items-center justify-center lg:justify-start">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm md:text-base">100% задоволни клиенти</span>
                  </li>
                  <li className="flex items-center justify-center lg:justify-start">
                    <div className="w-2 h-2 bg-blue-200 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-sm md:text-base">Брза и сигурна достава низ цела Македонија</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured products */}
      <div className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Препорачани производи
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Погледнете ги нашите најпопуларни производи и специјални понуди
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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
                <CardContent className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm md:text-base">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-base md:text-lg font-bold text-plumbing-blue">{product.price}</span>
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

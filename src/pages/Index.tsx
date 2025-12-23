import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useCategories } from '@/hooks/useCategories';
import { useFeaturedProducts } from '@/hooks/useFeaturedProducts';
import { useProductSearch } from '@/hooks/useProductSearch';
import { findMatchingCategory } from '@/utils/transliteration';

const Index = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [showSearchResults, setShowSearchResults] = useState(false);
  const { data: categories, isLoading } = useCategories();
  const { data: featuredProducts } = useFeaturedProducts();
  const { data: searchedProducts, isLoading: isSearching } = useProductSearch(searchQuery);

  useEffect(() => {
    if (searchQuery) {
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  }, [searchQuery]);

  const services = [
    {
      title: 'Професионални совети',
      description: 'Нашиот тим од експерти ќе ви помогне да изберете најдобри решенија'
    },
    {
      title: 'Брза достава',
      description: 'Достава во Прилеп во рок од 24 часа'
    },
    {
      title: 'Конкурентни цени',
      description: 'Најдобри цени на пазарот со можност за попуст при поголеми количини'
    },
    {
      title: 'Квалитетни брендови',
      description: 'Работиме само со познати и проверени светски производители'
    }
  ];

  const getFilteredCategories = () => {
    if (!categories) return [];
    if (!searchQuery) return categories;
    
    const searchCategories = categories.map(cat => ({
      ...cat,
      name: cat.name,
      nameEn: cat.name
    }));
    
    const exactMatch = findMatchingCategory(searchQuery, searchCategories);
    if (exactMatch) {
      return [exactMatch];
    }
    
    return categories.filter(category => 
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const getCategoryImage = (slug: string) => {
    const imageMap: Record<string, string> = {
      'pipes': 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop',
      'faucets': 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop',
      'fittings': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      'water-heaters': 'https://images.unsplash.com/photo-1622905810719-1cc9e0f02b09?w=400&h=300&fit=crop',
      'sanitary-ware': 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop',
      'accessories': 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop',
      'tiles-laminates': 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c1b6?w=400&h=300&fit=crop'
    };
    return imageMap[slug] || 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop';
  };

  if (isLoading) {
    return (
      <div>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600">Се вчитуваат категориите...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const filteredCategories = getFilteredCategories();
  const hasProducts = searchedProducts && searchedProducts.length > 0;
  const hasCategories = filteredCategories.length > 0;

  return (
    <div>
      <Header />
      
      {/* Search Results Section */}
      {showSearchResults && (
        <section className="py-8 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Резултати за: "{searchQuery}"
            </h2>
            {isSearching ? (
              <p className="text-gray-600">Се пребарува...</p>
            ) : (
              <p className="text-gray-600 mb-2">
                {hasProducts 
                  ? `Пронајдени се ${searchedProducts.length} производи` 
                  : hasCategories
                    ? `Пронајдени се ${filteredCategories.length} категории`
                    : 'Нема пронајдени резултати'}
              </p>
            )}
            <Button 
              variant="outline" 
              onClick={() => setShowSearchResults(false)}
              className="mt-4"
              asChild
            >
              <Link to="/">Прикажи ги сите категории</Link>
            </Button>
          </div>
        </section>
      )}

      {/* Hero section - hide when showing search results */}
      {!showSearchResults && <Hero />}

      {/* Product Search Results */}
      {showSearchResults && hasProducts && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Пронајдени производи
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {searchedProducts.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`}>
                  <Card className="group hover:shadow-lg transition-shadow duration-300">
                    <div className="relative overflow-hidden">
                      <img 
                        src={product.image_url || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&h=200&fit=crop'}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.categories && (
                        <Badge className="absolute top-4 right-4 bg-plumbing-blue text-white">
                          {product.categories.name}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-plumbing-blue transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-plumbing-blue">
                          {product.price} ден
                        </span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="group-hover:bg-plumbing-blue group-hover:text-white"
                        >
                          Прегледај →
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products section - only show when not searching and when there are featured products */}
      {!showSearchResults && featuredProducts && featuredProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Препорачани производи
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Нашите најпопуларни и најквалитетни производи за вашиот дом
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((featuredProduct) => (
                <Link key={featuredProduct.id} to={`/product/${featuredProduct.products.id}`}>
                  <Card className="group hover:shadow-lg transition-shadow duration-300">
                    <div className="relative overflow-hidden">
                      <img 
                        src={featuredProduct.products.image_url || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&h=200&fit=crop'}
                        alt={featuredProduct.products.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-4 right-4 bg-plumbing-blue text-white">
                        Препорачано
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-plumbing-blue transition-colors">
                        {featuredProduct.products.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {featuredProduct.products.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-plumbing-blue">
                          {featuredProduct.products.price} ден
                        </span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="group-hover:bg-plumbing-blue group-hover:text-white"
                        >
                          Прегледај →
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {showSearchResults ? 'Категории' : 'Категории производи'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {showSearchResults 
                ? 'Категории кои одговараат на вашето пребарување'
                : 'Погледнете го нашиот комплетен асортиман на плочки, санитарија, ламинати и водоводни материјали'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(showSearchResults ? filteredCategories : categories)?.map((category) => (
              <Link key={category.id} to={`/category/${category.slug}`}>
                <Card className="group hover:shadow-lg transition-shadow duration-300">
                  <div className="relative overflow-hidden">
                    <img 
                      src={getCategoryImage(category.slug || '')}
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 right-4 bg-white text-plumbing-blue">
                      Категорија
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-plumbing-blue transition-colors">
                      {category.name}
                    </h3>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="group-hover:bg-plumbing-blue group-hover:text-white"
                    >
                      Прегледај →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {showSearchResults && !hasProducts && !hasCategories && (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-2">Нема пронајдени резултати за вашето пребарување.</p>
              <p className="text-sm text-gray-500 mb-4">
                Проверете дали сте го напишале правилно зборот или пробајте со други зборови.
              </p>
              <Button asChild>
                <Link to="/">Прикажи ги сите категории</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Why choose us section - hide when showing search results */}
      {!showSearchResults && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Зошто да изберете Шерет?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Сè на едно место – за водовод, плочки, санитарија и ламинати.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-plumbing-blue rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-3">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA section - hide when showing search results */}
      {!showSearchResults && (
        <section className="py-16 plumbing-gradient text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Потребна ви е помош за избор на производи?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Нашиот тим од експерти е подготвен да ви помогне да изберете 
              најсоодветни решенија за вашите потреби
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/contact">Контактирајте нè</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-plumbing-blue" asChild>
                <Link to="/about">Дознајте повеќе</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Index;

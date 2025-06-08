
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Како да изберете правилни цевки за вашиот дом',
      excerpt: 'Водич за избор на најсоодветни цевки според потребите на вашиот водоводен систем.',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop',
      category: 'Совети',
      date: '15 Декември 2024',
      readTime: '5 мин'
    },
    {
      id: 2,
      title: 'Одржување на славини во зимскиот период',
      excerpt: 'Практични совети за заштита на вашите славини од замрзнување во текот на зимата.',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=250&fit=crop',
      category: 'Одржување',
      date: '10 Декември 2024',
      readTime: '7 мин'
    },
    {
      id: 3,
      title: 'Инсталација на термостатска славина',
      excerpt: 'Чекор по чекор водич за правилна инсталација на термостатска славина за туш.',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop',
      category: 'Инсталација',
      date: '5 Декември 2024',
      readTime: '10 мин'
    },
    {
      id: 4,
      title: 'Предности на мултислојните цевки',
      excerpt: 'Зошто мултислојните цевки се идеален избор за модерните водоводни системи.',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop',
      category: 'Производи',
      date: '1 Декември 2024',
      readTime: '6 мин'
    },
    {
      id: 5,
      title: 'Решавање проблеми со протекување',
      excerpt: 'Најчести причини за протекување и како да ги решите самостојно.',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=250&fit=crop',
      category: 'Поправки',
      date: '25 Ноември 2024',
      readTime: '8 мин'
    },
    {
      id: 6,
      title: 'Енергетски ефикасни бојлери',
      excerpt: 'Како да изберете енергетски ефикасен бојлер кој ќе ви заштеди пари.',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop',
      category: 'Енергија',
      date: '20 Ноември 2024',
      readTime: '9 мин'
    }
  ];

  const categories = ['Сите', 'Совети', 'Одржување', 'Инсталација', 'Производи', 'Поправки', 'Енергија'];

  return (
    <div>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Блог
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Совети, водичи и најнови вести од светот на водоводните и канализациските системи
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Categories filter */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === 'Сите' ? 'default' : 'outline'}
                size="sm"
                className={category === 'Сите' ? 'bg-plumbing-blue hover:bg-plumbing-dark-blue' : ''}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Blog posts grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-plumbing-blue">
                    {post.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime} читање</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 line-clamp-2 group-hover:text-plumbing-blue transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="hover:bg-plumbing-blue hover:text-white"
                  >
                    Прочитај повеќе
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load more button */}
          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-plumbing-blue hover:bg-plumbing-dark-blue"
            >
              Прикажи повеќе објави
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Blog;

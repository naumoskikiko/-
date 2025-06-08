
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero section */}
        <div className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                За Шерет
              </h1>
              <p className="text-xl text-gray-600">
                Од 2000 година, водечки добавувач на водоводни и канализациски решенија во Прилеп
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Our story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Нашата приказна</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Шерет е основан во 2000 година како семејна фирма со визија да обезбеди 
                  квалитетни водоводни и канализациски решенија за граѓаните на Прилеп и околината.
                </p>
                <p>
                  Почнувајќи како мала продавница, денес сме еден од водечките добавувачи 
                  во регионот, со широк асортиман на производи од најпознатите светски брендови.
                </p>
                <p>
                  Нашата мисија е да обезбедиме професионални решенија кои ќе одговорат 
                  на потребите и на професионалните водоинсталатери и на домаќинствата.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop"
                alt="Шерет продавница"
                className="rounded-lg shadow-lg w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Наши вредности</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-plumbing-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">К</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Квалитет</h3>
                  <p className="text-gray-600">
                    Работиме само со најквалитетни производи од познати светски брендови 
                    за да обезбедиме долготрајност и сигурност.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-plumbing-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">С</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Сервис</h3>
                  <p className="text-gray-600">
                    Нашиот тим од експерти е секогаш подготвен да ви помогне 
                    со професионални совети и поддршка.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-plumbing-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">Д</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Доверба</h3>
                  <p className="text-gray-600">
                    Со над 20 години искуство, изградивме репутација на доверлив 
                    партнер за сите водоводни потреби.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-plumbing-blue rounded-lg text-white p-8 mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">20+</div>
                <div className="text-blue-200">Години искуство</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">1000+</div>
                <div className="text-blue-200">Задоволни клиенти</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">500+</div>
                <div className="text-blue-200">Производи</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-blue-200">Поддршка</div>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Наш тим</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Нашиот професионален тим од експерти е подготвен да ви помогне 
              во изборот на најсоодветните решенија за вашите потреби. 
              Секој член од тимот има долгогодишно искуство во областа на 
              водоводни и канализациски системи.
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;

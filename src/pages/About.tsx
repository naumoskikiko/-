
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
                Од 1998 година, водечки дистрибутер на плочки, санитарија, ламинати и водоводни решенија во Прилеп
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Our story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Нашата приказна</h2>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Шерет – Традиција и Квалитет од 1998 година</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Шерет е основан во 1998 година како семејна фирма со јасна визија – да обезбеди 
                  квалитетни плочки, санитарија, ламинати и водоводни материјали за граѓаните на Прилеп и околината.
                </p>
                <p>
                  Започнавме како мала продавница, а денес, со повеќе од 27 години искуство, сме еден од 
                  водечките дистрибутери во регионот. Нудиме широк асортиман на квалитетни производи – 
                  се што е потребно за уредување на домот: плочки, санитарија, ламинати и водоводни материјали.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/lovable-uploads/0fa07993-a81b-4605-bab4-ccef8c33dd00.png"
                alt="Шерет продавница"
                className="rounded-lg shadow-lg w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Наши вредности</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                    <span className="text-white text-2xl font-bold">Д</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Доверба</h3>
                  <p className="text-gray-600">
                    Со над 27 години искуство, изградивме репутација на доверлив 
                    партнер за сите потреби за плочки, санитарија, ламинати и водоводни материјали.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-plumbing-blue rounded-lg text-white p-8 mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">27+</div>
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
              плочки, санитарија, ламинати и водоводни материјали.
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;

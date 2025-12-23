
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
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
    </section>
  );
};

export default Hero;

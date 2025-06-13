
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const handlePhoneClick = () => {
    window.location.href = 'tel:+38948523099';
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-plumbing-blue rounded-lg flex items-center justify-center">
                <img 
                  src="/lovable-uploads/327f0faf-cd17-4301-b439-a1030a14cef4.png" 
                  alt="Шерет лого" 
                  className="w-6 h-6"
                />
              </div>
              <h3 className="text-xl font-bold">Шерет</h3>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Водечки дистрибутер на плочки, санитарија, ламинати и водоводни решенија во Прилеп. 
              Со над 27 години искуство, обезбедуваме квалитетни производи и професионална услуга.
            </p>
            <p className="text-gray-300 mb-4 text-sm">
              27 години доверба во плочки, санитарија, ламинати и водоводни решенија.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-4 h-4 mr-2" />
                <span>Херој Карпош 43, 7500 Прилеп, Македонија</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-4 h-4 mr-2" />
                <button 
                  onClick={handlePhoneClick}
                  className="hover:text-white transition-colors"
                >
                  +389 48 523 099
                </button>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock className="w-4 h-4 mr-2" />
                <span>Пон-Пет: 8:00-19:00, Саб: 8:00-16:00</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Категории</h4>
            <ul className="space-y-2">
              <li><Link to="/category/pipes" className="text-gray-300 hover:text-white">Цевки</Link></li>
              <li><Link to="/category/fittings" className="text-gray-300 hover:text-white">Фитинзи</Link></li>
              <li><Link to="/category/faucets" className="text-gray-300 hover:text-white">Славини</Link></li>
              <li><Link to="/category/water-heaters" className="text-gray-300 hover:text-white">Бојлери</Link></li>
              <li><Link to="/category/sanitary-ware" className="text-gray-300 hover:text-white">Санитарии</Link></li>
              <li><Link to="/category/tiles" className="text-gray-300 hover:text-white">Плочки</Link></li>
              <li><Link to="/category/laminates" className="text-gray-300 hover:text-white">Ламинати</Link></li>
              <li><Link to="/category/accessories" className="text-gray-300 hover:text-white">Додатоци</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Компанија</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white">За нас</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Контакт</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Шерет. Сите права задржани.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

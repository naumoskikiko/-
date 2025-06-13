
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, Menu, X, Facebook, Instagram, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const categories = [
    { name: 'Цевки', nameEn: 'Pipes', path: '/category/pipes' },
    { name: 'Фитинзи', nameEn: 'Fittings', path: '/category/fittings' },
    { name: 'Славини', nameEn: 'Faucets', path: '/category/faucets' },
    { name: 'Бојлери', nameEn: 'Water Heaters', path: '/category/water-heaters' },
    { name: 'Санитарии', nameEn: 'Sanitary Ware', path: '/category/sanitary-ware' },
    { name: 'Плочки', nameEn: 'Tiles', path: '/category/tiles' },
    { name: 'Ламинати', nameEn: 'Laminates', path: '/category/laminates' },
    { name: 'Додатоци', nameEn: 'Accessories', path: '/category/accessories' }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Simple search implementation - redirect to appropriate category
      const query = searchQuery.toLowerCase().trim();
      const matchedCategory = categories.find(cat => 
        cat.name.toLowerCase().includes(query) || 
        cat.nameEn.toLowerCase().includes(query)
      );
      
      if (matchedCategory) {
        navigate(matchedCategory.path);
      } else {
        // For now, just redirect to homepage with search parameter
        navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      }
      setSearchQuery('');
    }
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+38948523099';
  };

  const handleFacebookClick = () => {
    window.open('https://www.facebook.com/profile.php?id=100090123581318', '_blank');
  };

  const handleInstagramClick = () => {
    window.open('https://www.instagram.com/sheret1998/', '_blank');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar with phone number */}
      <div className="bg-plumbing-blue text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handlePhoneClick}
              className="flex items-center space-x-1 hover:text-blue-200 transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>+389 48 523 099</span>
            </button>
            <span className="hidden sm:inline text-blue-200">|</span>
            <span className="hidden sm:inline">Прилеп, Македонија</span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/about" className="hover:text-blue-200">За нас</Link>
            <Link to="/contact" className="hover:text-blue-200">Контакт</Link>
            <Link to="/company" className="hover:text-blue-200">Компанија</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 min-w-0 flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-plumbing-blue rounded-lg flex items-center justify-center flex-shrink-0">
              <img 
                src="/lovable-uploads/327f0faf-cd17-4301-b439-a1030a14cef4.png" 
                alt="Шерет лого" 
                className="w-6 h-6 md:w-8 md:h-8"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-plumbing-blue">Шерет</h1>
              <p className="text-xs md:text-sm text-gray-600 leading-tight hidden sm:block">плочки, санитарија, ламинати и водоводни материјали</p>
            </div>
          </Link>

          {/* Search bar - hidden on mobile */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                placeholder="Пребарај производи..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plumbing-blue focus:border-transparent"
              />
              <button 
                type="submit"
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 hover:text-plumbing-blue"
              >
                <Search className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0">
            <Button variant="outline" size="sm" onClick={handleFacebookClick} className="hidden md:flex">
              <Facebook className="w-4 h-4 mr-2" />
              Facebook
            </Button>
            <Button variant="outline" size="sm" onClick={handleInstagramClick} className="hidden md:flex">
              <Instagram className="w-4 h-4 mr-2" />
              Instagram
            </Button>
            <Button size="sm" className="bg-plumbing-blue hover:bg-plumbing-dark-blue text-xs md:text-sm px-3 md:px-4" asChild>
              <Link to="/contact">Контакт</Link>
            </Button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="lg:hidden mt-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Пребарај производи..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plumbing-blue focus:border-transparent text-sm"
            />
            <button 
              type="submit"
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 hover:text-plumbing-blue"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className={`bg-gray-50 border-t ${isMenuOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-3">
            <div className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-8">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-plumbing-blue font-medium py-2 lg:py-0"
                onClick={() => setIsMenuOpen(false)}
              >
                Почетна
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.path}
                  to={category.path}
                  className="text-gray-700 hover:text-plumbing-blue font-medium py-2 lg:py-0"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
            
            {/* Mobile navigation links */}
            <div className="flex flex-col lg:hidden space-y-2 mt-4 pt-4 border-t border-gray-200">
              <Link to="/about" className="text-gray-700 hover:text-plumbing-blue py-2" onClick={() => setIsMenuOpen(false)}>За нас</Link>
              <Link to="/contact" className="text-gray-700 hover:text-plumbing-blue py-2" onClick={() => setIsMenuOpen(false)}>Контакт</Link>
              <Link to="/company" className="text-gray-700 hover:text-plumbing-blue py-2" onClick={() => setIsMenuOpen(false)}>Компанија</Link>
              <button onClick={handleFacebookClick} className="text-left text-gray-700 hover:text-plumbing-blue py-2 flex items-center">
                <Facebook className="w-4 h-4 mr-2" />
                Facebook
              </button>
              <button onClick={handleInstagramClick} className="text-left text-gray-700 hover:text-plumbing-blue py-2 flex items-center">
                <Instagram className="w-4 h-4 mr-2" />
                Instagram
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

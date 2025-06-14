
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, Menu, X, Facebook, Instagram, Phone } from 'lucide-react';
import { findMatchingCategory, getSearchSuggestions } from '@/utils/transliteration';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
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
      const matchedCategory = findMatchingCategory(searchQuery, categories);
      
      if (matchedCategory) {
        navigate(matchedCategory.path);
      } else {
        navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      }
      setSearchQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value.length >= 2) {
      const newSuggestions = getSearchSuggestions(value, categories);
      setSuggestions(newSuggestions);
      setShowSuggestions(newSuggestions.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    const matchedCategory = categories.find(cat => cat.name === suggestion);
    if (matchedCategory) {
      navigate(matchedCategory.path);
    }
    setSearchQuery('');
    setShowSuggestions(false);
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
            <span className="hidden sm:inline">Херој Карпош 43, Прилеп</span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/about" className="hover:text-blue-200">За нас</Link>
            <Link to="/contact" className="hover:text-blue-200">Контакт</Link>
            <Link to="/company" className="hover:text-blue-200">Компанија</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 min-w-0 flex-shrink-0">
            <div className="w-8 h-8 md:w-12 md:h-12 bg-plumbing-blue rounded-lg flex items-center justify-center flex-shrink-0">
              <img 
                src="/lovable-uploads/327f0faf-cd17-4301-b439-a1030a14cef4.png" 
                alt="Шерет лого" 
                className="w-5 h-5 md:w-8 md:h-8"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-plumbing-blue">Шерет</h1>
              <p className="text-xs md:text-sm text-gray-600 leading-tight hidden sm:block">плочки, санитарија, ламинати и водоводни материјали</p>
            </div>
          </Link>

          {/* Search bar - hidden on mobile */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8 relative">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                placeholder="Пребарај производи... (можете да пишувате и на латиница)"
                value={searchQuery}
                onChange={handleSearchInputChange}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                onFocus={() => {
                  if (suggestions.length > 0) setShowSuggestions(true);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plumbing-blue focus:border-transparent"
              />
              <button 
                type="submit"
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 hover:text-plumbing-blue"
              >
                <Search className="h-5 w-5" />
              </button>
              
              {/* Search suggestions dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full px-4 py-2 text-left hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg border-b last:border-b-0"
                    >
                      <span className="text-gray-900">{suggestion}</span>
                    </button>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-1 md:space-x-3 flex-shrink-0">
            <Button variant="outline" size="sm" onClick={handleFacebookClick} className="hidden md:flex">
              <Facebook className="w-4 h-4 mr-2" />
              Facebook
            </Button>
            <Button variant="outline" size="sm" onClick={handleInstagramClick} className="hidden md:flex">
              <Instagram className="w-4 h-4 mr-2" />
              Instagram
            </Button>
            <Button size="sm" className="bg-plumbing-blue hover:bg-plumbing-dark-blue text-xs md:text-sm px-2 md:px-4" asChild>
              <Link to="/contact">Контакт</Link>
            </Button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-1 ml-2"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="lg:hidden mt-3 relative">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Пребарај... (латиница или кирилица)"
              value={searchQuery}
              onChange={handleSearchInputChange}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-plumbing-blue focus:border-transparent text-sm"
            />
            <button 
              type="submit"
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400 hover:text-plumbing-blue"
            >
              <Search className="h-5 w-5" />
            </button>
            
            {/* Mobile search suggestions dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg border-b last:border-b-0"
                  >
                    <span className="text-gray-900">{suggestion}</span>
                  </button>
                ))}
              </div>
            )}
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


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Search, Phone, User, Settings } from 'lucide-react';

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

  const handleProfileClick = () => {
    window.open('https://www.facebook.com/profile.php?id=100090123581318', '_blank');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-plumbing-blue text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Phone className="w-4 h-4 mr-1" />
              +389 48 523 099
            </span>
            <span>Прилеп, Македонија</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/about" className="hover:text-blue-200">За нас</Link>
            <Link to="/contact" className="hover:text-blue-200">Контакт</Link>
            <Link to="/admin" className="hover:text-blue-200">Администрација</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-plumbing-blue rounded-lg flex items-center justify-center">
              <img 
                src="/lovable-uploads/327f0faf-cd17-4301-b439-a1030a14cef4.png" 
                alt="Шерет лого" 
                className="w-8 h-8"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-plumbing-blue">Шерет</h1>
              <p className="text-sm text-gray-600">плочки, санитарија, ламинати и водоводни материјали</p>
            </div>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative">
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
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={handleProfileClick}>
              <User className="w-4 h-4 mr-2" />
              Профил
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/admin">
                <Settings className="w-4 h-4 mr-2" />
                Админ
              </Link>
            </Button>
            <Button size="sm" className="bg-plumbing-blue hover:bg-plumbing-dark-blue" asChild>
              <Link to="/contact">Контакт</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="bg-gray-50 border-t">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            <div className="flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-plumbing-blue font-medium">
                Почетна
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.path}
                  to={category.path}
                  className="text-gray-700 hover:text-plumbing-blue font-medium"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

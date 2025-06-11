
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Users, Award, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const Company = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const { toast } = useToast();

  const ADMIN_EMAIL = 'admin@sheret.mk'; // This should be configured
  const ADMIN_PASSWORD = 'admin123'; // This should be more secure

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      toast({
        title: "Успешна најава",
        description: "Добредојдовте во админ панелот"
      });
      // Redirect to admin page
      window.location.href = '/admin';
    } else {
      toast({
        title: "Грешка",
        description: "Погрешен email или лозинка",
        variant: "destructive"
      });
    }
  };

  return (
    <div>
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Company Info Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">За Компанијата</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Шерет е водечка компанија во областа на водоводни материјали и санитарна опрема во Прилеп и регионот.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card>
              <CardHeader className="text-center">
                <Building2 className="w-12 h-12 text-plumbing-blue mx-auto mb-4" />
                <CardTitle>Наша Мисија</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Да обезбедиме квалитетни водоводни решенија и професионални услуги за нашите клиенти.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Users className="w-12 h-12 text-plumbing-blue mx-auto mb-4" />
                <CardTitle>Наш Тим</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Искусен тим од експерти кој ви помага да изберете најдобри решенија за вашите потреби.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Award className="w-12 h-12 text-plumbing-blue mx-auto mb-4" />
                <CardTitle>Квалитет</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Работиме само со најквалитетни брендови и гарантираме квалитет на сите наши производи.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Admin Access Section */}
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Администрација</CardTitle>
            </CardHeader>
            <CardContent>
              {!showLogin ? (
                <div className="text-center">
                  <p className="text-gray-600 mb-4">
                    Пристап за администратори на системот
                  </p>
                  <Button 
                    onClick={() => setShowLogin(true)}
                    className="bg-plumbing-blue hover:bg-plumbing-dark-blue"
                  >
                    Најави се како администратор
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@sheret.mk"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="password">Лозинка</Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      type="submit" 
                      className="flex-1 bg-plumbing-blue hover:bg-plumbing-dark-blue"
                    >
                      Најави се
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setShowLogin(false)}
                    >
                      Откажи
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Company;


import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Контактирајте нè
            </h1>
            <p className="text-xl text-gray-600">
              Секогаш сме тука за вас. Контактирајте нè за било какви прашања или потреби.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact form */}
            <div>
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Испратете порака</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Име *
                        </label>
                        <Input placeholder="Вашето име" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Презиме *
                        </label>
                        <Input placeholder="Вашето презиме" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <Input type="email" placeholder="vashe.ime@email.com" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Телефон
                      </label>
                      <Input type="tel" placeholder="+389 XX XXX XXX" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Предмет
                      </label>
                      <Input placeholder="Предмет на пораката" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Порака *
                      </label>
                      <Textarea 
                        rows={6}
                        placeholder="Опишете го вашето прашање или потреба..."
                      />
                    </div>
                    
                    <Button className="w-full bg-plumbing-blue hover:bg-plumbing-dark-blue">
                      Испрати порака
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact info and map */}
            <div className="space-y-8">
              {/* Contact cards */}
              <div className="grid grid-cols-1 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-plumbing-blue rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Адреса</h3>
                        <p className="text-gray-600">
                          ул. Главна бр. 123<br />
                          7000 Прилеп<br />
                          Република Северна Македонија
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-plumbing-blue rounded-lg flex items-center justify-center">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Телефон</h3>
                        <p className="text-gray-600">
                          +389 48 XXX XXX<br />
                          +389 7X XXX XXX (мобилен)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-plumbing-blue rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">Работно време</h3>
                        <div className="text-gray-600 space-y-1">
                          <p>Понedelник - Петок: 8:00 - 17:00</p>
                          <p>Сабота: 8:00 - 13:00</p>
                          <p>Недела: Затворено</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Map placeholder */}
              <Card>
                <CardContent className="p-0">
                  <div className="bg-gray-300 h-64 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p>Интерактивна мапа на локацијата</p>
                      <p className="text-sm">Прилеп, Македонија</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;

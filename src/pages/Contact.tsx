
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact = () => {
  const handlePhoneClick = () => {
    window.location.href = 'tel:+38948523099';
  };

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
              Секогаш сме тука за вас. Посетете нè во нашиот објект или контактирајте нè.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Business Information */}
            <div className="space-y-8">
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
                          Херој Карпош 48<br />
                          7500 Прилеп<br />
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
                        <button 
                          onClick={handlePhoneClick}
                          className="text-plumbing-blue hover:text-plumbing-dark-blue font-medium transition-colors"
                        >
                          +389 48 523 099
                        </button>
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
                          <p>Понеделник - Петок: 8:00 - 19:00</p>
                          <p>Сабота: 8:00 - 16:00</p>
                          <p>Недела: Затворено</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="space-y-8">
              <Card>
                <CardContent className="p-0">
                  <div className="bg-gray-300 h-96 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p>Интерактивна мапа на локацијата</p>
                      <p className="text-sm">Херој Карпош 48, Прилеп</p>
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

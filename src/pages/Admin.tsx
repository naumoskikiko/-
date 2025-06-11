
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductForm from '@/components/ProductForm';

const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Администрација</h1>
          <p className="text-gray-600">Управувајте со вашите производи</p>
        </div>
        
        <ProductForm />
      </div>
      
      <Footer />
    </div>
  );
};

export default Admin;

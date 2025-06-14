
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductForm from '@/components/ProductForm';
import AdminProductList from '@/components/AdminProductList';
import FeaturedProductsManager from '@/components/FeaturedProductsManager';

const Admin = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Администрација</h1>
          <p className="text-gray-600">Управувајте со вашите производи</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <ProductForm />
          </div>
          <div>
            <AdminProductList />
          </div>
        </div>

        <div className="mb-8">
          <FeaturedProductsManager />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Admin;

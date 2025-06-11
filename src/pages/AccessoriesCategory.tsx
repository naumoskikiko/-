
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const AccessoriesCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Додатоци"
        description="Различни додатоци за водоводни инсталации. Алатки, заптивачи и други неопходни компоненти."
        categorySlug="accessories"
      />
      <Footer />
    </div>
  );
};

export default AccessoriesCategory;

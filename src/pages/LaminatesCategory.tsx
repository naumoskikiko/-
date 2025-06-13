
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const LaminatesCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Ламинати"
        description="Квалитетни ламинати за под. Издржливи и елегантни решенија за вашиот дом."
        categorySlug="laminates"
      />
      <Footer />
    </div>
  );
};

export default LaminatesCategory;

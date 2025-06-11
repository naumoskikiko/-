
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PipesCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Цевки"
        description="Широк избор на квалитетни цевки за водовод и канализација. PVC, полиетилен, бакар и мултислојни цевки во различни димензии."
        categorySlug="pipes"
      />
      <Footer />
    </div>
  );
};

export default PipesCategory;

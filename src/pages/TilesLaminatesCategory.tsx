
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const TilesLaminatesCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Плочки и Ламинати"
        description="Широк избор на плочки и ламинати за под и ѕид. Модерни дизајни за домови и деловни простори."
        categorySlug="tiles-laminates"
      />
      <Footer />
    </div>
  );
};

export default TilesLaminatesCategory;

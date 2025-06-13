
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const TilesCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Плочки"
        description="Широк избор на плочки за под и ѕид. Модерни дизајни за домови и деловни простори."
        categorySlug="tiles"
      />
      <Footer />
    </div>
  );
};

export default TilesCategory;

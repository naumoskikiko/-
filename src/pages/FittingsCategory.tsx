
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const FittingsCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Фитинзи"
        description="Фитинзи за поврзување на цевки и системи. Широк избор на квалитетни фитинзи за различни типови на инсталации."
        categorySlug="fittings"
      />
      <Footer />
    </div>
  );
};

export default FittingsCategory;

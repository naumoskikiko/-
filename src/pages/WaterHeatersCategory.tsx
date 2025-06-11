
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const WaterHeatersCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Бојлери"
        description="Електрични и гасни бојлери за топла вода. Висококвалитетни решенија за домашни и комерцијални потреби."
        categorySlug="water-heaters"
      />
      <Footer />
    </div>
  );
};

export default WaterHeatersCategory;

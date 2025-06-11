
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const FaucetsCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Славини"
        description="Квалитетни славини за кујна, бања и надворешна употреба. Модерни дизајни со долготрајност и функционалност."
        categorySlug="faucets"
      />
      <Footer />
    </div>
  );
};

export default FaucetsCategory;

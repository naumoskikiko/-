
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const SanitaryWareCategory = () => {
  return (
    <div>
      <Header />
      <CategoryPage 
        title="Санитарии"
        description="Тоалетни шоли, мијалници и санитарна опрема. Модерни и функционални решенија за вашиот дом."
        categorySlug="sanitary-ware"
      />
      <Footer />
    </div>
  );
};

export default SanitaryWareCategory;


import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PipesCategory = () => {
  const products = [
    {
      id: 1,
      name: 'PVC Цевка 50mm',
      description: 'Квалитетна PVC цевка за водовод, диаметар 50mm',
      price: '180 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      inStock: true,
      category: 'pipes'
    },
    {
      id: 2,
      name: 'PVC Цевка 75mm',
      description: 'Јака PVC цевка за канализација, диаметар 75mm',
      price: '250 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      inStock: true,
      category: 'pipes'
    },
    {
      id: 3,
      name: 'Полиетиленска цевка 32mm',
      description: 'Флексибилна полиетиленска цевка за водовод',
      price: '120 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      inStock: false,
      category: 'pipes'
    },
    {
      id: 4,
      name: 'Бакарна цевка 15mm',
      description: 'Премиум бакарна цевка за топла вода',
      price: '320 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      inStock: true,
      category: 'pipes'
    },
    {
      id: 5,
      name: 'Мултислојна цевка 20mm',
      description: 'Модерна мултислојна цевка за топла и ладна вода',
      price: '280 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      inStock: true,
      category: 'pipes'
    },
    {
      id: 6,
      name: 'PVC Цевка 110mm',
      description: 'Голема PVC цевка за канализација, диаметар 110mm',
      price: '420 ден/м',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
      inStock: true,
      category: 'pipes'
    }
  ];

  return (
    <div>
      <Header />
      <CategoryPage 
        title="Цевки"
        description="Широк избор на квалитетни цевки за водовод и канализација. PVC, полиетилен, бакар и мултислојни цевки во различни димензии."
        products={products}
      />
      <Footer />
    </div>
  );
};

export default PipesCategory;

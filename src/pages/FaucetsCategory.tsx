
import CategoryPage from '@/components/CategoryPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const FaucetsCategory = () => {
  const products = [
    {
      id: 1,
      name: 'Кујнска славина со извлечлива глава',
      description: 'Модерна кујнска славина со извлечлива глава и два режима на вода',
      price: '3.500 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
      inStock: true,
      category: 'faucets'
    },
    {
      id: 2,
      name: 'Славина за мијалник',
      description: 'Елегантна славина за мијалник со керамички картуш',
      price: '2.200 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
      inStock: true,
      category: 'faucets'
    },
    {
      id: 3,
      name: 'Термостатска славина за туш',
      description: 'Безбедна термостатска славина со контрола на температура',
      price: '4.800 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
      inStock: false,
      category: 'faucets'
    },
    {
      id: 4,
      name: 'Славина за када',
      description: 'Луксузна славина за када со водопад ефект',
      price: '6.200 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
      inStock: true,
      category: 'faucets'
    },
    {
      id: 5,
      name: 'Сензорска славина',
      description: 'Автоматска славина со сензор за штедење вода',
      price: '5.500 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
      inStock: true,
      category: 'faucets'
    },
    {
      id: 6,
      name: 'Градинска славина',
      description: 'Отпорна градинска славина за надворешна употреба',
      price: '1.800 ден',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop',
      inStock: true,
      category: 'faucets'
    }
  ];

  return (
    <div>
      <Header />
      <CategoryPage 
        title="Славини"
        description="Квалитетни славини за кујна, бања и надворешна употреба. Модерни дизајни со долготрајност и функционалност."
        products={products}
      />
      <Footer />
    </div>
  );
};

export default FaucetsCategory;

import Hero from '@/sections/Hero';
import InfiniteSlider from '@/sections/InfiniteSlider';
import Categories from '@/sections/Categories';
import NewArrivals from '@/sections/NewArrivals';
import Bestsellers from '@/sections/Bestsellers';
import Testimonials from '@/sections/Testimonials';

const Home = () => {
  return (
    <main className="luxury-home min-h-screen">
      <Hero />
      <InfiniteSlider />
      <Categories />
      <NewArrivals />
      <Bestsellers />
      <Testimonials />
    </main>
  );
};

export default Home;

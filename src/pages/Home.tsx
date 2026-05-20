import Hero from '@/sections/Hero';
import FeaturedProducts from '@/sections/FeaturedProducts';
import CategoryGrid from '@/sections/CategoryGrid';
import Editorial from '@/sections/Editorial';
import NewArrivals from '@/sections/NewArrivals';

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
      <CategoryGrid />
      <Editorial />
      <NewArrivals />
    </main>
  );
}

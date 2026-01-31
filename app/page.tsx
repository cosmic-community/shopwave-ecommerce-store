import { getProducts, getCategories, getTestimonials } from '@/lib/cosmic';
import HeroSection from '@/components/HeroSection';
import ProductGrid from '@/components/ProductGrid';
import CategorySection from '@/components/CategorySection';
import TestimonialSection from '@/components/TestimonialSection';

export default async function HomePage() {
  const [products, categories, testimonials] = await Promise.all([
    getProducts(),
    getCategories(),
    getTestimonials(),
  ]);

  return (
    <>
      <HeroSection />
      
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Featured Products
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover our curated collection of premium products designed for modern living.
            </p>
          </div>
          <ProductGrid products={products} />
        </div>
      </section>

      <CategorySection categories={categories} />
      
      <TestimonialSection testimonials={testimonials} />
    </>
  );
}
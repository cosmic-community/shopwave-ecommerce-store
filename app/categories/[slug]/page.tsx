// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCategoryBySlug, getProductsByCategory, getCategories } from '@/lib/cosmic';
import ProductGrid from '@/components/ProductGrid';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    getCategoryBySlug(slug),
    getProductsByCategory(slug),
  ]);

  if (!category) {
    notFound();
  }

  const categoryImage = category.metadata?.image?.imgix_url;

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        {categoryImage && (
          <img
            src={`${categoryImage}?w=1920&h=640&fit=crop&auto=format,compress`}
            alt={category.metadata.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full">
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all products
            </Link>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
              {category.metadata.name}
            </h1>
            {category.metadata.description && (
              <p className="text-gray-300 text-lg max-w-2xl">
                {category.metadata.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {products.length > 0 ? (
            <>
              <p className="text-gray-400 mb-8">
                {products.length} product{products.length !== 1 ? 's' : ''} found
              </p>
              <ProductGrid products={products} />
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">
                No products found in this category yet.
              </p>
              <Link href="/#products" className="btn-primary inline-block mt-6">
                Browse all products
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
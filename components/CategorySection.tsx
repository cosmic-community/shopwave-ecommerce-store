import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/types';

interface CategorySectionProps {
  categories: Category[];
}

export default function CategorySection({ categories }: CategorySectionProps) {
  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our collections organized by category to find exactly what you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const imageUrl = category.metadata?.image?.imgix_url;
            
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group relative h-64 sm:h-80 rounded-2xl overflow-hidden"
              >
                {/* Background Image */}
                {imageUrl && (
                  <img
                    src={`${imageUrl}?w=1200&h=640&fit=crop&auto=format,compress`}
                    alt={category.metadata.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {category.metadata.name}
                  </h3>
                  {category.metadata.description && (
                    <p className="text-gray-300 mb-4 line-clamp-2">
                      {category.metadata.description}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-2 text-primary-400 font-medium group-hover:gap-4 transition-all">
                    Browse Collection
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
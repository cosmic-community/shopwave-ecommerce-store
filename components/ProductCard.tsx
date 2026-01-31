'use client';

import Link from 'next/link';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/components/CartProvider';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const imageUrl = product.metadata?.featured_image?.imgix_url;
  const price = product.metadata?.price || 0;
  const category = product.metadata?.category;
  const categorySlug = typeof category === 'string' ? category : category?.slug;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="group glass-card overflow-hidden hover:border-primary-500/30 transition-all duration-300">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="block relative aspect-square overflow-hidden bg-gray-800">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingBag className="w-16 h-16 text-gray-700" />
          </div>
        )}
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
              aria-label="Add to cart"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
            <Link
              href={`/products/${product.slug}`}
              className="btn-secondary py-2 px-4 text-sm flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              View
            </Link>
          </div>
        </div>

        {/* Category Badge */}
        {categorySlug && (
          <Link
            href={`/categories/${categorySlug}`}
            className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gray-900/80 backdrop-blur-sm text-xs text-gray-300 hover:bg-primary-600 hover:text-white transition-colors capitalize"
          >
            {categorySlug.replace('-', ' ')}
          </Link>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <span className="text-2xl font-bold gradient-text">
            ${price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
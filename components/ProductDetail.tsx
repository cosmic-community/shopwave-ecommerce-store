'use client';

import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Check, Truck, Shield } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/components/CartProvider';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addToCart, items } = useCart();
  const imageUrl = product.metadata?.featured_image?.imgix_url;
  const price = product.metadata?.price || 0;
  const description = product.metadata?.description || '';
  const category = product.metadata?.category;
  const categorySlug = typeof category === 'string' ? category : category?.slug;
  
  const isInCart = items.some((item) => item.product.id === product.id);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="glass-card overflow-hidden">
            {imageUrl ? (
              <img
                src={`${imageUrl}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={product.title}
                className="w-full aspect-square object-cover"
              />
            ) : (
              <div className="w-full aspect-square flex items-center justify-center bg-gray-800">
                <ShoppingBag className="w-24 h-24 text-gray-700" />
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Category */}
            {categorySlug && (
              <Link
                href={`/categories/${categorySlug}`}
                className="inline-flex self-start px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-sm text-primary-400 hover:bg-primary-500/20 transition-colors capitalize mb-4"
              >
                {categorySlug.replace('-', ' ')}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {product.title}
            </h1>

            {/* Price */}
            <div className="text-4xl font-bold gradient-text mb-6">
              ${price.toFixed(2)}
            </div>

            {/* Description */}
            {description && (
              <div
                className="prose prose-invert prose-lg max-w-none mb-8 text-gray-300"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}

            {/* Add to Cart Button */}
            <button
              onClick={() => addToCart(product)}
              className={`btn-primary w-full sm:w-auto flex items-center justify-center gap-2 mb-8 ${
                isInCart ? 'from-green-600 to-green-500 shadow-green-500/25' : ''
              }`}
            >
              {isInCart ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart - Add Another
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-800/50">
                <Truck className="w-6 h-6 text-primary-400" />
                <div>
                  <div className="text-white font-medium">Free Shipping</div>
                  <div className="text-sm text-gray-400">On orders over $50</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-800/50">
                <Shield className="w-6 h-6 text-primary-400" />
                <div>
                  <div className="text-white font-medium">2 Year Warranty</div>
                  <div className="text-sm text-gray-400">Full coverage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
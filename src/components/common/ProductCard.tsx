import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AddToCartModal } from './AddToCartModal';
import { ErrorBoundary } from './ErrorBoundary';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  redirectToShop?: boolean; // New prop to control redirect behavior
}

export function ProductCard({ product, redirectToShop = false }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const primaryImage = product.images[0];
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div className="group relative bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-50">
        <Link href={redirectToShop ? `/shop?search=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}` : `/product/${product.slug}`}>
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {hasDiscount && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded font-medium">
              -{discountPercentage}%
            </span>
          )}
          {product.featured && (
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded font-medium">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-2 right-2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white shadow-sm">
          <Heart className="h-4 w-4 text-gray-600" />
        </button>

        {/* Quick Add Button */}
        <div className="absolute inset-x-2 bottom-2 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-10">
          <Button
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg py-2 text-sm font-medium relative z-20 pointer-events-auto"
            disabled={!product.inStock}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsModalOpen(true);
            }}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        <Link
          href={redirectToShop ? `/shop?search=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}` : `/product/${product.slug}`}
          className="block"
        >
          <h3 className="font-medium text-sm text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-1">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-2">
          <span className="font-bold text-lg text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-500 line-through">
              ${product.compareAtPrice?.toFixed(2)}
            </span>
          )}
        </div>

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Add to Cart Modal */}
      <ErrorBoundary>
        <AddToCartModal
          product={product}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </ErrorBoundary>
    </div>
  );
}

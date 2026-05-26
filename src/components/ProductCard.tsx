'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent Link navigation
    addToCart(product, product.sizes[0]);
  };

  return (
    <Link href={`/product-detail/${product.id}`}>
      <div className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border-0 hover-lift">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[var(--color-olive-light)]/20 to-[var(--color-cream)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          {product.featured && (
            <div className="absolute top-4 right-4 gradient-gold text-[var(--color-black)] px-4 py-1.5 rounded-full text-sm shadow-lg flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        <div className="p-6 relative">
          {/* Decorative corner accent */}
          <div className="absolute top-0 left-6 w-12 h-0.5 gradient-gold transform -translate-y-full" />
          
          <h4 className="text-[var(--color-olive-dark)] mb-2 group-hover:text-[var(--color-gold)] transition-colors duration-300">
            {product.name}
          </h4>
          <p className="text-[var(--color-olive-medium)] text-sm mb-4 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Additional Info */}
          {product.acidity && (
            <div className="mb-4 inline-block">
              <span className="text-xs px-3 py-1 bg-[var(--color-olive-light)]/30 rounded-full text-[var(--color-olive-dark)]">
                {product.acidity} Acidity
              </span>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[var(--color-olive-light)]/30">
            <div>
              <p className="text-[var(--color-olive-medium)] text-xs">
                Starting at {product.sizes[0].size}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
'use client';

import { ProductCard } from '../../components/ProductCard';
import { products } from '../../data/products';

export default function ProductsPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-olive-dark)] mb-4">
            Our Collection
          </h1>
          <p className="text-[var(--color-olive-medium)] max-w-2xl mx-auto">
            Discover our range of premium extra virgin olive oils, each with its own unique character and flavor profile.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {products.map((product) => (
            <div key={product.id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
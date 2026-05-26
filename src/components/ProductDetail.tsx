'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // import router
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ShoppingCart, Star, Truck, Clock, Package, Droplet, MapPin, Calendar } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product, ProductSize } from '../types';
import { Check, Shield, Heart, Award, Leaf, Thermometer, Sparkles } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  // onNavigate removed
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const router = useRouter(); // use router
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0]);
  const { addToCart } = useCart();

  const handleBack = () => {
    router.push('/products');
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 text-[var(--color-olive-medium)] hover:text-[var(--color-gold)] mb-12 transition-all duration-300 hover:gap-3"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back to Collection</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--color-olive-light)]/20 to-[var(--color-cream)] shadow-2xl group">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {product.featured && (
              <div className="absolute top-8 right-8 gradient-gold text-[var(--color-black)] px-5 py-2 rounded-full shadow-xl flex items-center gap-2 backdrop-blur-sm">
                <Star className="w-4 h-4 fill-current" />
                Premium Selection
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>

          {/* Product Details */}
          <div className="flex flex-col animate-fadeInUp">
            <div className="mb-6">
              <div className="inline-block mb-4">
                <span className="px-4 py-1 bg-[var(--color-gold)]/10 text-[var(--color-gold)] rounded-full text-sm tracking-wider">
                  {product.name.includes('Mild') ? 'DELICATE & SMOOTH' : 'INTENSE & BOLD'}
                </span>
              </div>
              <h1 className="text-[var(--color-olive-dark)] mb-4">{product.name}</h1>
              <div className="w-20 h-1 gradient-gold mb-6 rounded-full" />
              <p className="text-[var(--color-olive-medium)] text-lg leading-relaxed">
                {product.description || (product.name.includes('Mild') 
                  ? 'A delicate and smooth extra virgin olive oil with mild fruity character. Perfect for dressings, light cooking, and those who prefer a subtle olive oil experience.'
                  : 'An intense and full-bodied extra virgin olive oil with pronounced peppery notes. Ideal for finishing dishes, dipping bread, and bold culinary creations.')}
              </p>
            </div>

            {/* Product Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 p-8 bg-white rounded-2xl border-0 shadow-md">
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 gradient-gold rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Droplet className="w-5 h-5 text-[var(--color-black)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--color-olive-medium)] mb-1">Acidity</p>
                  <p className="text-[var(--color-olive-dark)]">≤ 0.3%</p>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 gradient-gold rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-5 h-5 text-[var(--color-black)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--color-olive-medium)] mb-1">Origin</p>
                  <p className="text-[var(--color-olive-dark)]">Tunisia</p>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 gradient-gold rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-5 h-5 text-[var(--color-black)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--color-olive-medium)] mb-1">Harvest</p>
                  <p className="text-[var(--color-olive-dark)]">Fresh Harvest</p>
                </div>
              </div>
            </div>

            {/* Certification Badges */}
            <div className="mb-10 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full">
                <Leaf className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700">100% Organic</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-700">Cold Pressed</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full">
                <Award className="w-4 h-4 text-amber-600" />
                <span className="text-sm text-amber-700">Extra Virgin</span>
              </div>
            </div>

            {/* Size Options */}
            <div className="mb-10">
              <h4 className="text-[var(--color-olive-dark)] mb-5">Available Sizes</h4>
              <div className="grid grid-cols-3 gap-4">
                {product.sizes.map((size) => (
                  <button
                    key={size.size}
                    onClick={() => setSelectedSize(size)}
                    disabled={!size.inStock}
                    className={`relative p-5 rounded-2xl border-2 transition-all duration-300 ${
                      selectedSize.size === size.size
                        ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/10 scale-105 shadow-lg'
                        : 'border-[var(--color-olive-light)] hover:border-[var(--color-gold)] hover:scale-105'
                    } ${
                      !size.inStock
                        ? 'opacity-50 cursor-not-allowed'
                        : 'cursor-pointer'
                    }`}
                  >
                    <p className="text-[var(--color-olive-dark)] font-medium mb-2">{size.size}</p>
                    {!size.inStock && (
                      <p className="text-xs text-red-600 mt-2">Currently Unavailable</p>
                    )}
                    {selectedSize.size === size.size && size.inStock && (
                      <div className="absolute -top-2 -right-2 w-7 h-7 gradient-gold rounded-full flex items-center justify-center shadow-lg">
                        <Check className="w-4 h-4 text-[var(--color-black)]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Promise */}
            <div className="mt-auto pt-8 border-t-2 border-[var(--color-olive-light)]/30">
              <div className="flex items-start gap-4 p-5 bg-[var(--color-gold)]/5 rounded-2xl">
                <Shield className="w-8 h-8 text-[var(--color-gold)] flex-shrink-0" />
                <div>
                  <p className="text-[var(--color-olive-dark)] font-semibold mb-1">Quality Guarantee</p>
                  <p className="text-[var(--color-olive-medium)] text-sm leading-relaxed">
                    Hand-picked olives, cold-pressed within hours of harvest. 100% pure, organic extra virgin olive oil.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-3xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover-lift">
            <div className="flex items-center gap-3 mb-5 border-0">
              <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-[var(--color-black)]" />
              </div>
              <h3 className="text-[var(--color-olive-dark)]">Tasting Profile</h3>
            </div>
            <div className="w-16 h-1 gradient-gold mb-6 rounded-full" />
            {product.name.includes('Mild') ? (
              <>
                <p className="text-[var(--color-olive-medium)] leading-relaxed mb-4">
                  Delicate and smooth with mild fruity notes. Balanced and harmonious on the palate with subtle grassy undertones and a gentle finish.
                </p>
                <p className="text-[var(--color-olive-medium)] leading-relaxed">
                  Perfect for those who appreciate a subtle, elegant olive oil that enhances rather than overpowers dishes.
                </p>
              </>
            ) : (
              <>
                <p className="text-[var(--color-olive-medium)] leading-relaxed mb-4">
                  Intense and full-bodied with pronounced peppery notes. Complex aromas of fresh herbs, green apple, and a distinctive peppery finish that lingers.
                </p>
                <p className="text-[var(--color-olive-medium)] leading-relaxed">
                  Ideal for bold culinary creations and as a finishing oil that adds character to any dish.
                </p>
              </>
            )}
          </div>
          <div className="bg-white p-10 rounded-3xl border-0 shadow-md hover:shadow-xl transition-all duration-300 hover-lift">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-[var(--color-black)]" />
              </div>
              <h3 className="text-[var(--color-olive-dark)]">Pairing Suggestions</h3>
            </div>
            <div className="w-16 h-1 gradient-gold mb-6 rounded-full" />
            {product.name.includes('Mild') ? (
              <p className="text-[var(--color-olive-medium)] leading-relaxed">
                Perfect for dressings, mayonnaise, light sautéing, and baking. Excellent with fish, chicken, fresh vegetables, and mild cheeses. Also wonderful for dipping bread with balsamic vinegar.
              </p>
            ) : (
              <p className="text-[var(--color-olive-medium)] leading-relaxed">
                Ideal for finishing grilled meats, robust salads, roasted vegetables, and pasta dishes. Exceptional for dipping crusty bread and drizzling over soups. Complements strong cheeses and charcuterie.
              </p>
            )}
          </div>
        </div>

{/* Craftsmanship Story */}
<div className="mt-8 bg-white rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden border border-[var(--color-gold)]/20">
  <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-3xl" />
  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-olive-light)]/10 rounded-full blur-3xl" />
  
  <div className="relative z-10">
    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-[var(--color-gold)]/10 rounded-full">
      <Sparkles className="w-4 h-4 text-[var(--color-gold)]" />
      <span className="text-sm tracking-wide text-[var(--color-olive-dark)] font-semibold">THREE GENERATIONS OF EXPERTISE</span>
    </div>
    <h3 className="text-[var(--color-olive-dark)] mb-6 text-3xl">The DREVA Craftsmanship</h3>
    <div className="w-20 h-1 gradient-gold mb-6 rounded-full" />
    <p className="text-[var(--color-olive-medium)] mb-6 leading-relaxed text-lg">
      Each bottle of DREVA tells a story of authentic expertise passed down with love, from harvest to your table. Our olives are hand-picked directly from our own groves at their peak of ripeness. On the same day they are harvested, they are transported to the mill to be cold-pressed, preserving all natural qualities, aromas, and benefits.
    </p>
    <p className="text-[var(--color-olive-medium)] leading-relaxed text-lg">
      This process allows us to obtain a 100% organic, pure, and flavorful extra virgin olive oil. Finally, our oil is carefully packaged in elegant bottles, guaranteeing freshness, quality, and authenticity. When you choose DREVA, you experience more than olive oil—you become part of a family legacy rooted in passion and respect for nature.
    </p>
  </div>
</div>

        {/* Process Highlights */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="w-14 h-14 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7 text-[var(--color-gold)]" />
            </div>
            <h4 className="text-[var(--color-olive-dark)] mb-2">Hand Picked</h4>
            <p className="text-sm text-[var(--color-olive-medium)]">At peak ripeness from our groves</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="w-14 h-14 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-7 h-7 text-[var(--color-gold)]" />
            </div>
            <h4 className="text-[var(--color-olive-dark)] mb-2">Same-Day Pressing</h4>
            <p className="text-sm text-[var(--color-olive-medium)]">Harvested and pressed within hours</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="w-14 h-14 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Thermometer className="w-7 h-7 text-[var(--color-gold)]" />
            </div>
            <h4 className="text-[var(--color-olive-dark)] mb-2">Cold Pressed</h4>
            <p className="text-sm text-[var(--color-olive-medium)]">Preserves all natural qualities</p>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="w-14 h-14 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-7 h-7 text-[var(--color-gold)]" />
            </div>
            <h4 className="text-[var(--color-olive-dark)] mb-2">Elegant Bottling</h4>
            <p className="text-sm text-[var(--color-olive-medium)]">Guarantees freshness and authenticity</p>
          </div>
        </div>
      </div>
    </div>
  );
}
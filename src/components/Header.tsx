'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { usePathname } from 'next/navigation';

export function Header() {
  const { openCart, cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const getCurrentPage = () => {
    if (pathname === '/') return 'home';
    if (pathname === '/products') return 'products';
    if (pathname?.startsWith('/product-detail')) return 'product-detail';
    if (pathname === '/story') return 'story';
    return 'home';
  };

  const currentPage = getCurrentPage();

  const navigation = [
    { name: 'Home', page: 'home', path: '/' },
    { name: 'Shop', page: 'products', path: '/products' },
    { name: 'Our Story', page: 'story', path: '/story' },
  ];

  return (
    <header className="sticky top-0 z-40 glass-effect border-b border-[var(--color-olive-light)]/50 shadow-lg backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/Asset.png"
              alt="DREVA"
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <span className="font-serif text-2xl font-semibold bg-gradient-to-r from-[var(--color-olive-dark)] to-[var(--color-gold)] bg-clip-text text-transparent">
              DREVA
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            {navigation.map((item) => (
              <Link
                key={item.page}
                href={item.path}
                className={`relative py-2 px-1 transition-all duration-300 ${
                  currentPage === item.page
                    ? 'text-[var(--color-olive-dark)]'
                    : 'text-[var(--color-olive-medium)] hover:text-[var(--color-olive-dark)]'
                }`}
              >
                <span className="relative z-10">{item.name}</span>
                {currentPage === item.page && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 gradient-gold rounded-full" />
                )}
                <span className="absolute inset-0 bg-[var(--color-gold)]/0 hover:bg-[var(--color-gold)]/10 rounded transition-colors duration-300" />
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[var(--color-olive-dark)] hover:text-[var(--color-gold)] transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-olive-light)]/50 animate-fadeIn">
            {navigation.map((item) => (
              <Link
                key={item.page}
                href={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block w-full text-left px-4 py-3 transition-all duration-300 ${
                  currentPage === item.page
                    ? 'text-[var(--color-olive-dark)] bg-[var(--color-gold)]/10 border-l-4 border-[var(--color-gold)]'
                    : 'text-[var(--color-olive-medium)] hover:bg-[var(--color-olive-light)]/20'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
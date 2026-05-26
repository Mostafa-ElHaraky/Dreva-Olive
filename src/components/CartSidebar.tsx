'use client';

import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartSidebar() {
  const { cartItems, removeFromCart, updateQuantity, closeCart, isCartOpen, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity animate-fadeIn"
        onClick={closeCart}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[var(--color-cream)] z-50 shadow-2xl flex flex-col animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--color-olive-light)]/50 bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gradient-gold rounded-full flex items-center justify-center shadow-md">
              <ShoppingBag className="w-5 h-5 text-[var(--color-black)]" />
            </div>
            <div>
              <h3 className="text-[var(--color-olive-dark)]">Your Cart</h3>
              <p className="text-xs text-[var(--color-olive-medium)]">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>
            </div>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-[var(--color-olive-light)]/30 rounded-full transition-all duration-300 hover:rotate-90"
            aria-label="Close cart"
          >
            <X className="w-6 h-6 text-[var(--color-olive-dark)]" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-[var(--color-olive-light)]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-12 h-12 text-[var(--color-olive-light)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-2">Your cart is empty</h4>
              <p className="text-[var(--color-olive-medium)] text-sm mb-6">Add some premium olive oil to get started</p>
              <button 
                onClick={closeCart}
                className="px-6 py-3 gradient-gold text-[var(--color-black)] rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.selectedSize.size}`}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-[var(--color-olive-light)]/30 shadow-sm hover:shadow-md transition-all duration-300 animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[var(--color-olive-dark)] mb-1 truncate">{item.product.name}</h4>
                    <p className="text-[var(--color-olive-medium)] text-sm mb-3">
                      {item.selectedSize.size} • ${item.selectedSize.price}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 bg-[var(--color-olive-light)]/20 rounded-lg p-1">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize.size,
                              item.quantity - 1
                            )
                          }
                          className="w-7 h-7 bg-white hover:bg-[var(--color-gold)] rounded-md flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize.size,
                              item.quantity + 1
                            )
                          }
                          className="w-7 h-7 bg-white hover:bg-[var(--color-gold)] rounded-md flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedSize.size)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[var(--color-gold)] text-lg">
                      ${(item.selectedSize.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-[var(--color-olive-light)]/50 p-6 space-y-4 bg-white">
            {/* Subtotal with decorative line */}
            <div className="relative py-4">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-olive-medium)]">Subtotal</span>
                <span className="text-3xl text-gradient-gold">${cartTotal.toFixed(2)}</span>
              </div>
              <p className="text-xs text-[var(--color-olive-medium)] mt-2">Shipping calculated at checkout</p>
            </div>
            
            <button className="w-full py-4 gradient-olive text-[var(--color-cream)] rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-[1.02] relative overflow-hidden group">
              <span className="relative z-10">Proceed to Checkout</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>
            
            <button
              onClick={closeCart}
              className="w-full py-3 border-2 border-[var(--color-olive-dark)] text-[var(--color-olive-dark)] rounded-xl hover:bg-[var(--color-olive-dark)] hover:text-[var(--color-cream)] transition-all duration-300"
            >
              Continue Shopping
            </button>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 pt-4 text-xs text-[var(--color-olive-medium)]">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Secure Checkout
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Free Shipping $100+
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
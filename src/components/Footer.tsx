import React from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#556B2F] via-[#4a5e28] to-[#2F4F4F] text-white mt-auto relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-80" />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ 
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)'
      }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
            <div className="">
              <Image
                src="/Asset.png"
                alt="DREVA"
                width={100}  // Use larger dimensions
                height={170} // (1513/1635 * 400) = 370
                priority
                className="h-auto w-full max-w-[80px] object-contain" // Display small, but source is high quality
              />
            </div>
            </div>
            <p className="text-gray-300 max-w-md mb-6 leading-relaxed">
              Premium extra virgin olive oil from our family groves. Four generations of tradition, bottled for your table. Experience the taste of Mediterranean excellence.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-11 h-11 bg-[var(--color-olive-medium)]/50 hover:bg-[var(--color-gold)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 bg-[var(--color-olive-medium)]/50 hover:bg-[var(--color-gold)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 bg-[var(--color-olive-medium)]/50 hover:bg-[var(--color-gold)] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="mb-6 text-[var(--color-gold)] tracking-wider">Quick Links</h5>
            <ul className="space-y-3">
              <li>
                <a href="/story" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-300 flex items-center group">
                  <span className="w-0 group-hover:w-2 h-px bg-[var(--color-gold)] mr-0 group-hover:mr-2 transition-all duration-300" />
                  Our Story
                </a>
              </li>
              <li>
                <a href="/products" className="text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-300 flex items-center group">
                  <span className="w-0 group-hover:w-2 h-px bg-[var(--color-gold)] mr-0 group-hover:mr-2 transition-all duration-300" />
                  Our Products
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="mb-6 text-[var(--color-gold)] tracking-wider">Get In Touch</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0 mt-0.5" />
                <span className="text-sm">Mahdia, Tunisia</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" />
                <a 
                  href="https://wa.me/21695297649" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  WhatsApp: +216 95 297 649
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" />
                <a 
                  href="mailto:fatimid.trade@gmail.com" 
                  className="text-sm hover:text-[var(--color-gold)] transition-colors duration-300"
                >
                  fatimid.trade@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>


        {/* Bottom Bar */}
        <div className="border-t border-[var(--color-olive-medium)]/30 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; 2024 DREVA Olive Oil. All rights reserved. Crafted with passion since 1924.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-[var(--color-gold)] transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-gold)] transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-[var(--color-gold)] transition-colors duration-300">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
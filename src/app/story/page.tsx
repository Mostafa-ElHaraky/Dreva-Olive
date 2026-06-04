'use client';
import { Heart, Users, Award, Leaf } from 'lucide-react';

export default function StoryPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background video */}
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1574152855952-50120b00c6db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[var(--color-cream)]" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-white mb-6">Our Story</h1>
          <p className="text-xl text-gray-200">
            Three generations of passion, tradition, and excellence
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {/* 1890 */}
          <div className="relative pl-8 border-l-2 border-[var(--color-gold)] flex flex-col sm:flex-row gap-6 items-start">
            <div className="absolute -left-3 top-2 w-6 h-6 bg-[var(--color-gold)] rounded-full border-4 border-[var(--color-light-beige)]" />
            <div className="flex-shrink-0">
              <img
                src="/first-dad.JPG"
                alt="1890 - The Roots"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-[var(--color-gold)] shadow-md hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-grow">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-[var(--color-gold)] text-[var(--color-black)] rounded-full text-sm font-semibold">
                  1890
                </span>
              </div>
              <h3 className="text-[var(--color-olive-dark)] mb-3">The Roots</h3>
              <p className="text-[var(--color-olive-medium)]">
                Our family's first olive groves were planted in the Tunisian countryside, some of which still thrive today. With care passed down through generations, the foundation was laid for a legacy built on respect for the land and a love for the olive tree.
              </p>
            </div>
          </div>

          {/* Second generation */}
          <div className="relative pl-8 border-l-2 border-[var(--color-gold)] flex flex-col sm:flex-row gap-6 items-start">
            <div className="absolute -left-3 top-2 w-6 h-6 bg-[var(--color-gold)] rounded-full border-4 border-[var(--color-light-beige)]" />
            <div className="flex-shrink-0">
              <img
                src="/second-dad.JPG"
                alt="1950s - Expanding the Heritage"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-[var(--color-gold)] shadow-md hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-grow">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-[var(--color-gold)] text-[var(--color-black)] rounded-full text-sm font-semibold">
                  1950s
                </span>
              </div>
              <h3 className="text-[var(--color-olive-dark)] mb-3">Expanding the Heritage</h3>
              <p className="text-[var(--color-olive-medium)]">
                The second generation deepened the family's bond with the olive groves, expanding cultivation while safeguarding traditional methods. This era strengthened the commitment to quality that would define our future.
              </p>
            </div>
          </div>

          {/* Third generation - organic & recognition */}
          <div className="relative pl-8 border-l-2 border-[var(--color-gold)] flex flex-col sm:flex-row gap-6 items-start">
            <div className="absolute -left-3 top-2 w-6 h-6 bg-[var(--color-gold)] rounded-full border-4 border-[var(--color-light-beige)]" />
            <div className="flex-shrink-0">
              <img
                src="/third-dad.JPG"
                alt="1980s - Organic Pioneers"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-[var(--color-gold)] shadow-md hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-grow">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-[var(--color-gold)] text-[var(--color-black)] rounded-full text-sm font-semibold">
                  1980s
                </span>
              </div>
              <h3 className="text-[var(--color-olive-dark)] mb-3">Organic Pioneers</h3>
              <p className="text-[var(--color-olive-medium)]">
                The third generation embraced organic farming, earning international recognition for the exceptional quality of our olive oil. Our commitment to sustainable, chemical-free cultivation became a cornerstone of the family's values.
              </p>
            </div>
          </div>

          {/* Today - DREVA brand */}
          <div className="relative pl-8 border-l-2 border-[var(--color-gold)] flex flex-col sm:flex-row gap-6 items-start">
            <div className="absolute -left-3 top-2 w-6 h-6 bg-[var(--color-gold)] rounded-full border-4 border-[var(--color-light-beige)]" />
            <div className="flex-shrink-0">
              <img
                src="/fourth-dad.PNG"
                alt="Today - The Birth of DREVA"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-[var(--color-gold)] shadow-md hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-grow">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-[var(--color-gold)] text-[var(--color-black)] rounded-full text-sm font-semibold">
                  Today
                </span>
              </div>
              <h3 className="text-[var(--color-olive-dark)] mb-3">The Birth of DREVA</h3>
              <p className="text-[var(--color-olive-medium)]">
                Brahim Boussoffara, founder of the DREVA brand, carries forward three generations of expertise. Under his leadership, we hand‑pick olives at peak ripeness and cold‑press them within hours. The result is a 100% organic, pure extra virgin olive oil – offered in two distinct ranges: Soft and Robust – embodying the very essence of Tunisian excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[var(--color-olive-dark)] mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">Passion</h4>
              <p className="text-[var(--color-olive-medium)]">
                A love for olive trees and the craft, handed down with devotion from father to son for three generations.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">Excellence</h4>
              <p className="text-[var(--color-olive-medium)]">
                From hand‑picking to cold‑pressing, every step is executed with meticulous care to deliver the finest olive oil.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">Sustainability</h4>
              <p className="text-[var(--color-olive-medium)]">
                100% organic practices that respect nature and preserve our Tunisian groves for generations to come.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[var(--color-gold)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">Family</h4>
              <p className="text-[var(--color-olive-medium)]">
                A family legacy that welcomes every customer as part of our story, sharing the authentic taste of Tunisia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Family Image Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src="/fourth-dad.PNG"
                alt="Family founder Brahim Boussoffara"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[var(--color-olive-dark)] mb-6">Meet the Family</h2>
              <p className="text-[var(--color-olive-medium)] mb-6">
                DREVA was born from a passion for olive trees, lovingly cultivated by our family for three generations. Today, Brahim Boussoffara, the founder, continues this tradition, personally overseeing every step – from harvest to bottle.
              </p>
              <p className="text-[var(--color-olive-medium)] mb-6">
                Our groves, some of which have stood since 1890, are tended with the same care our ancestors showed. We hand‑pick olives at their peak and press them on the same day to capture the purest aromas and benefits.
              </p>
              <p className="text-[var(--color-olive-medium)]">
                When you choose DREVA, you taste more than exceptional olive oil – you become part of a story rooted in authenticity, tradition, and a deep respect for nature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section - Updated with black text on light background */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-black mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl text-[var(--color-gold)] mb-4">01</div>
              <h4 className="text-black mb-3">Hand Picking</h4>
              <p className="text-gray-700">
                Olives are hand‑picked at the peak of ripeness from our own groves
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-[var(--color-gold)] mb-4">02</div>
              <h4 className="text-black mb-3">Same‑Day Transport</h4>
              <p className="text-gray-700">
                Harvested olives are rushed to the mill within hours to preserve freshness
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-[var(--color-gold)] mb-4">03</div>
              <h4 className="text-black mb-3">Cold Pressing</h4>
              <p className="text-gray-700">
                Gentle cold‑pressing retains all natural qualities, aromas, and benefits
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-[var(--color-gold)] mb-4">04</div>
              <h4 className="text-black mb-3">Elegant Bottling</h4>
              <p className="text-gray-700">
                Carefully packaged to guarantee freshness, quality, and authenticity
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[var(--color-olive-dark)] mb-6">
            Experience the Taste of Tunisia
          </h2>
          <p className="text-[var(--color-olive-medium)] text-lg mb-8">
            Discover our Soft and Robust ranges – 100% organic extra virgin olive oils crafted with passion, tradition, and an unwavering commitment to excellence.
          </p>
          <button className="px-8 py-4 bg-[var(--color-gold)] text-[var(--color-black)] rounded-lg hover:bg-[var(--color-gold-light)] transition-colors">
            Shop Our Collection
          </button>
        </div>
      </section>
    </div>
  );
}
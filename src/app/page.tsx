import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Award, Leaf, Heart, Droplet, Clock, Truck, Star, Play, Users, TrendingUp, Shield } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { StoryVideo } from '../components/StoryVideo'; // ← Add this import


export const metadata: Metadata = {
  title: 'Home | DREVA – Premium Extra Virgin Olive Oil',
  description: 'Discover DREVA, a premium organic extra virgin olive oil from Tunisia. Hand-picked olives, cold-pressed, and bottled with care. Experience the authentic taste of our family groves since 1924.',
  openGraph: {
    title: 'DREVA – Premium Extra Virgin Olive Oil from Tunisia',
    description: 'Four generations of family tradition producing the finest extra virgin olive oil. Award-winning, 100% organic, cold-pressed.',
    url: 'https://dreva-olive.com',
    images: [
      {
        url: '/og-image.jpg', // Create this image (1200x630) in public folder
        width: 1200,
        height: 630,
        alt: 'DREVA Olive Oil Bottle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DREVA – Premium Extra Virgin Olive Oil',
    description: 'Experience the authentic taste of Tunisia with DREVA organic extra virgin olive oil.',
    images: ['/twitter-image.jpg'],
  },
  alternates: {
    canonical: 'https://dreva-olive.com',
  },
};

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden -mt-20 pt-20">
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-md mx-auto">
          <div className="mb-2 inline-block">
            <span className="px-3 py-0.5 border border-[var(--color-gold)] text-[var(--color-gold)] rounded-full text-xs tracking-[0.2em] backdrop-blur-sm bg-black/20">
              EST. 1924
            </span>
          </div>

          <div className="mb-2 flex justify-center">
            <Image
              src="/Asset.png"
              alt="DREVA"
              width={80}
              height={80}
              priority
              className="h-auto w-auto"
            />
          </div>

          <p className="text-sm mb-4 text-gray-200 mx-auto leading-relaxed max-w-xs">
            Four generations of family tradition producing the finest extra virgin olive oil.
          </p>

          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Link href="/products" className="group px-3 py-1.5 gradient-gold text-white rounded-lg text-xs">
              Explore Collection
            </Link>
            <Link href="/story" className="px-3 py-1.5 border border-white text-white rounded-lg text-xs backdrop-blur-sm bg-white/10">
              Our Story
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-gold)]/20 to-[var(--color-gold)]/5 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                <Award className="w-10 h-10 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">Award Winning</h4>
              <p className="text-[var(--color-olive-medium)] leading-relaxed">
                Internationally recognized for exceptional quality and taste
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-gold)]/20 to-[var(--color-gold)]/5 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                <Leaf className="w-10 h-10 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">100% Organic</h4>
              <p className="text-[var(--color-olive-medium)] leading-relaxed">
                Sustainably grown without pesticides or chemicals
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-gold)]/20 to-[var(--color-gold)]/5 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                <Heart className="w-10 h-10 text-[var(--color-gold)]" />
              </div>
              <h4 className="text-[var(--color-olive-dark)] mb-3">Family Legacy</h4>
              <p className="text-[var(--color-olive-medium)] leading-relaxed">
                Four generations of expertise and passion
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Preview */}
      <section className="relative py-24 overflow-hidden">
        {/* Background image */}
        <Image
          src="/landBG.jpg"
          alt="DREVA olive groves landscape"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/72" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-white mb-6">A Century of Excellence</h2>
              <p className="text-gray-200 mb-6">
                Since 1924, our family has dedicated itself to producing the finest olive oil. From our sun-drenched groves to your kitchen, every bottle tells a story of tradition, quality, and passion.
              </p>
              <p className="text-gray-200 mb-8">
                We hand-pick each olive at peak ripeness and cold-press within hours, ensuring the freshest, most flavorful oil possible. This is not just our business—it's our heritage.
              </p>
              <Link
                href="/story"
                className="px-8 py-4 bg-[var(--color-gold)] text-black rounded-lg hover:bg-[var(--color-gold-light)] transition-colors inline-flex items-center gap-2"
              >
                Read Our Story
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
            <StoryVideo />
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 bg-[var(--color-light-beige)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="px-4 py-1 bg-[var(--color-gold)]/10 text-[var(--color-gold)] rounded-full text-sm tracking-wider">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-olive-dark)] mt-4 mb-4">
              Tradition Meets Excellence
            </h2>
            <div className="w-24 h-1 gradient-gold mx-auto mb-6 rounded-full" />
            <p className="text-[var(--color-olive-medium)] max-w-2xl mx-auto leading-relaxed">
              We believe that the finest olive oil comes from respecting nature and honoring centuries-old traditions. Our groves are tended with care, and every bottle reflects our commitment to purity and flavor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Card 1 – Cold Pressed */}
            <div className="relative rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group h-80">
              <Image
                src="/dreva2.jpg"
                alt="Cold pressed olive oil extraction"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-10 h-10 bg-[var(--color-gold)] rounded-full flex items-center justify-center mb-3">
                  <Droplet className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">Cold Pressed</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Extracted within hours of harvest to preserve nutrients and authentic flavor.</p>
              </div>
            </div>
            {/* Card 2 – Harvest Freshness */}
            <div className="relative rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group h-80">
              <Image
                src="/dreva1.jpg"
                alt="Fresh olive harvest at peak ripeness"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-10 h-10 bg-[var(--color-gold)] rounded-full flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">Harvest Freshness</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Olives are picked at peak ripeness and processed immediately for optimal quality.</p>
              </div>
            </div>
            {/* Card 3 – Traceable Origin */}
            <div className="relative rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group h-80">
              <Image
                src="/dreva3.jpg"
                alt="Traceable origin olive grove"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-10 h-10 bg-[var(--color-gold)] rounded-full flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">Traceable Origin</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Every bottle can be traced back to the grove where it was grown.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-1 bg-[var(--color-gold)]/10 text-[var(--color-gold)] rounded-full text-sm tracking-wider">
                SIGNATURE COLLECTION
              </span>
            </div>
            <h2 className="text-[var(--color-olive-dark)] mb-4">Featured Collection</h2>
            <div className="w-24 h-1 gradient-gold mx-auto mb-4 rounded-full" />
            <p className="text-[var(--color-olive-medium)] max-w-2xl mx-auto leading-relaxed">
              Discover our most beloved oils, each crafted with care and tradition
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm border border-gray-100 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/products"
              className="group px-8 py-4 border-0 border-[var(--color-olive-dark)] text-[var(--color-olive-dark)] rounded-xl hover:bg-[var(--color-olive-dark)] hover:text-[var(--color-cream)] transition-all duration-300 inline-flex items-center gap-2 hover:scale-105 shadow-md hover:shadow-xl"
            >
              View All Products
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mediterranean Living */}
      <section className="py-28 bg-[#faf8f3] relative overflow-hidden">

        {/* Subtle olive branch watermark */}
        <div className="absolute inset-0 flex items-center justify-end pointer-events-none pr-8 opacity-[0.04]">
          <svg width="420" height="420" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 180 C60 140, 20 100, 40 60 C60 20, 100 40, 100 80 C100 40, 140 20, 160 60 C180 100, 140 140, 100 180Z" fill="#4a5c2f"/>
            <ellipse cx="65" cy="75" rx="18" ry="10" transform="rotate(-30 65 75)" fill="#4a5c2f"/>
            <ellipse cx="135" cy="75" rx="18" ry="10" transform="rotate(30 135 75)" fill="#4a5c2f"/>
            <ellipse cx="55" cy="105" rx="16" ry="9" transform="rotate(-40 55 105)" fill="#4a5c2f"/>
            <ellipse cx="145" cy="105" rx="16" ry="9" transform="rotate(40 145 105)" fill="#4a5c2f"/>
            <ellipse cx="70" cy="135" rx="14" ry="8" transform="rotate(-20 70 135)" fill="#4a5c2f"/>
            <ellipse cx="130" cy="135" rx="14" ry="8" transform="rotate(20 130 135)" fill="#4a5c2f"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">

            {/* Left — cinematic image */}
            <div className="relative h-[480px] lg:h-[580px] overflow-hidden rounded-xl shadow-xl group">
              <Image
                src="/dreva4.jpg"
                alt="Mediterranean lifestyle — olive oil, light, and simplicity"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
              />
              {/* very light warm overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 to-transparent" />
            </div>

            {/* Right — editorial text */}
            <div className="lg:pl-20 pt-12 lg:pt-0">

              {/* Label */}
              <p className="text-xs tracking-[0.35em] text-[var(--color-gold)] uppercase mb-5">
                Mediterranean Living
              </p>

              {/* Bronze accent line */}
              <div className="w-10 h-px bg-[var(--color-gold)] mb-8" />

              {/* Headline — large, restrained */}
              <h2 className="text-4xl lg:text-5xl font-bold text-[var(--color-olive-dark)] leading-[1.15] mb-8 max-w-sm">
                A tradition of balance, simplicity, and nourishment.
              </h2>

              {/* Body — short and editorial */}
              <p className="text-[var(--color-olive-medium)] leading-relaxed mb-12 max-w-md text-[15px]">
                For generations, extra virgin olive oil has been at the heart of Mediterranean life — bringing people together around the table through simple, honest food.
              </p>

              {/* Minimal em-dash details */}
              <div className="space-y-5 border-t border-[var(--color-gold)]/20 pt-8">
                {[
                  'Naturally rich in antioxidants and polyphenols',
                  'Cold-pressed within hours of harvest',
                  'Crafted from organically grown olives',
                ].map((line) => (
                  <p key={line} className="text-sm text-[var(--color-olive-medium)] flex items-start gap-3 leading-relaxed">
                    <span className="text-[var(--color-gold)] mt-px select-none">—</span>
                    {line}
                  </p>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[var(--color-light-beige)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="px-4 py-1 bg-[var(--color-gold)]/10 text-[var(--color-gold)] rounded-full text-sm tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-olive-dark)] mt-4 mb-4">
              What Our Customers Say
            </h2>
            <div className="w-24 h-1 gradient-gold mx-auto mb-6 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[var(--color-gold)]" />
                ))}
              </div>
              <p className="text-[var(--color-olive-medium)] mb-4 italic">
                "The finest olive oil I have ever tasted. The Robust variety has a wonderful peppery finish that elevates any dish."
              </p>
              <p className="font-semibold text-[var(--color-olive-dark)]">— Maria S.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[var(--color-gold)]" />
                ))}
              </div>
              <p className="text-[var(--color-olive-medium)] mb-4 italic">
                "I appreciate the commitment to organic farming. The Mild variety is perfect for my family – smooth and versatile."
              </p>
              <p className="font-semibold text-[var(--color-olive-dark)]">— David L.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-[var(--color-gold)]" />
                ))}
              </div>
              <p className="text-[var(--color-olive-medium)] mb-4 italic">
                "A true taste of tradition. Knowing that each bottle comes from a family with four generations of expertise makes it special."
              </p>
              <p className="font-semibold text-[var(--color-olive-dark)]">— Elena R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recipes Inspiration */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="px-4 py-1 bg-[var(--color-gold)]/10 text-[var(--color-gold)] rounded-full text-sm tracking-wider">
              Culinary Inspiration
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-olive-dark)] mt-4 mb-4">
              Recipes to Elevate Your Cooking
            </h2>
            <div className="w-24 h-1 gradient-gold mx-auto mb-6 rounded-full" />
            <p className="text-[var(--color-olive-medium)] max-w-2xl mx-auto leading-relaxed">
              Discover delicious ways to enjoy our olive oil – from simple drizzles to gourmet creations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <Image
                src="/mediterranean_salad.jpg"
                alt="Mediterranean salad with fresh vegetables and olive oil"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-semibold mb-2">Mediterranean Salad</h3>
                <p className="text-gray-200 text-sm">Fresh vegetables, feta, and our Robust olive oil</p>
                <button className="mt-3 text-[var(--color-gold)] text-sm font-medium">View Recipe →</button>
              </div>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <Image
                src="/garlic_bread.jpg"
                alt="Garlic and herb bread drizzled with olive oil"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-semibold mb-2">Garlic & Herb Bread</h3>
                <p className="text-gray-200 text-sm">Crispy bread with a drizzle of Mild olive oil</p>
                <button className="mt-3 text-[var(--color-gold)] text-sm font-medium">View Recipe →</button>
              </div>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <Image
                src="/aglio_olio.jpg"
                alt="Aglio e olio pasta with extra virgin olive oil"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-semibold mb-2">Aglio e Olio</h3>
                <p className="text-gray-200 text-sm">Simple pasta with garlic, chili, and our extra virgin olive oil</p>
                <button className="mt-3 text-[var(--color-gold)] text-sm font-medium">View Recipe →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
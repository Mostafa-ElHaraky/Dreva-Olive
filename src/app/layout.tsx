import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { CartProvider } from '../context/CartContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CartSidebar } from '../components/CartSidebar';
import '../styles/globals.css';

// Configure fonts with Next.js
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dreva-olive.com'),
  title: {
    default: 'DREVA – Premium Extra Virgin Olive Oil from Tunisia',
    template: '%s | DREVA',
  },
  description: 'Discover DREVA, an exceptional organic extra virgin olive oil born from three generations of passion. Hand-picked olives, cold-pressed, and bottled with care. Taste the authentic flavor of Tunisia.',
  keywords: ['extra virgin olive oil', 'Tunisian olive oil', 'organic olive oil', 'DREVA', 'premium olive oil', 'cold-pressed olive oil', 'authentic olive oil'],
  authors: [{ name: 'Brahim Boussoffara' }],
  creator: 'DREVA',
  publisher: 'DREVA',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dreva-olive.com',
    title: 'DREVA – Premium Extra Virgin Olive Oil from Tunisia',
    description: 'DREVA: much more than an olive oil… an experience of taste, nature and excellence. Organic extra virgin olive oil, hand-picked and cold-pressed from our family groves since 1890.',
    siteName: 'DREVA',
    images: [
      {
        url: '/meta.png', // Create this image (1200x630)
        width: 1200,
        height: 630,
        alt: 'DREVA Olive Oil Bottle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DREVA – Premium Extra Virgin Olive Oil from Tunisia',
    description: 'Experience the authentic taste of Tunisia with DREVA organic extra virgin olive oil.',
    creator: '@dreva_olive',
    site: '@dreva_olive',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://dreva-olive.com',
  },
  category: 'food',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartSidebar />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
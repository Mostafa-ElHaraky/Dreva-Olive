import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'DREVA Robust',
    description: 'Intense and full-bodied extra virgin olive oil with pronounced peppery notes. Hand-picked olives cold-pressed within hours of harvest for maximum flavor and aroma.',
    price: 0, // Removed pricing - for presentation only
    sizes: [
      { size: '250ml', price: 0, inStock: true },
      { size: '500ml', price: 0, inStock: true },
      { size: '750ml', price: 0, inStock: true },
    ],
    image: '/robust1.jpg',
    featured: true,
    acidity: '≤ 0.3%',
    origin: 'Tunisia',
    harvest: 'Current Harvest',
  },
  {
    id: '2',
    name: 'DREVA Mild',
    description: 'Delicate and smooth extra virgin olive oil with mild fruity character. Perfect for those who prefer a subtle, elegant olive oil that enhances rather than overpowers dishes.',
    price: 0, // Removed pricing - for presentation only
    sizes: [
      { size: '250ml', price: 0, inStock: true },
      { size: '500ml', price: 0, inStock: true },
      { size: '750ml', price: 0, inStock: true },
    ],
    image: '/drevaMild.jpg',
    featured: true,
    acidity: '≤ 0.3%',
    origin: 'Tunisia',
    harvest: 'Current Harvest',
  },
];
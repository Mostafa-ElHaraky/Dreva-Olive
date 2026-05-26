export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: ProductSize[];
  image: string;
  featured: boolean;
  acidity?: string;
  origin?: string;
  harvest?: string;
}

export interface ProductSize {
  size: string;
  price: number;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: ProductSize;
  quantity: number;
}

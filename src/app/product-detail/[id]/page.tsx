import { notFound } from 'next/navigation';
import ProductDetail from '../../../components/ProductDetail';
import { products } from '../../../data/products';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(), // ensure string
  }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Convert both to string for comparison
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
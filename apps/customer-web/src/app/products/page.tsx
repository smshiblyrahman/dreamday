import { Header } from '@/components/Header';
import { ProductList } from '@/components/ProductList';

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">All Products</h1>
        <ProductList />
      </main>
    </div>
  );
}

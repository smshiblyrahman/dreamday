import { Header } from '@/components/Header';
import { CartPageClient } from '@/components/CartPageClient';

export default function CartPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <CartPageClient />
      </main>
    </div>
  );
}

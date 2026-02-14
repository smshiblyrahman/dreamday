import Link from 'next/link';
import { Header } from '@/components/Header';
import { CategoryGrid } from '@/components/CategoryGrid';
import { FeaturedProducts } from '@/components/FeaturedProducts';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <section className="mb-10">
          <div className="rounded-2xl bg-green-500 text-white p-8 md:p-12 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">DreamDay — Grocery & Daily Essentials</h1>
            <p className="text-lg opacity-90 mb-6">Order online. Fast delivery to your door.</p>
            <Link href="/products" className="inline-block bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">Shop Now</Link>
          </div>
        </section>
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Categories</h2>
          <CategoryGrid />
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-4">Featured Products</h2>
          <FeaturedProducts />
        </section>
      </main>
    </div>
  );
}

import { Header } from '@/components/Header';
import { CategoryProducts } from '@/components/CategoryProducts';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <CategoryProducts slug={params.slug} />
      </main>
    </div>
  );
}

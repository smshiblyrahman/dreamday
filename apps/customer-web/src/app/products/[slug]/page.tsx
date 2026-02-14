import { Header } from '@/components/Header';
import { ProductDetail } from '@/components/ProductDetail';

export default function ProductPage(props: { params: { slug: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <ProductDetail slug={props.params.slug} />
      </main>
    </div>
  );
}

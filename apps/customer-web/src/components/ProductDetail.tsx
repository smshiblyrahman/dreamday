'use client';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export function ProductDetail(props: { slug: string }) {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const token = useAuthStore((s) => s.accessToken);
  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', props.slug],
    queryFn: async () => {
      const res = await fetch(API + '/products/' + props.slug);
      if (!res.ok) throw new Error('Not found');
      return res.json();
    },
  });

  async function addToCart() {
    if (!isAuthenticated) { router.push('/login'); return; }
    if (!product?.id) return;
    const res = await fetch(API + '/cart/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ productId: product.id, quantity: 1 }),
    });
    if (res.ok) router.push('/cart');
  }

  if (isLoading) return <div className="h-96 bg-gray-200 rounded-xl animate-pulse" />;
  if (error || !product) return <p className="text-red-600">Product not found.</p>;
  const price = typeof product.basePrice === 'string' ? parseFloat(product.basePrice) : product.basePrice;
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
        {product.thumbnailImage ? <img src={product.thumbnailImage} alt={product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400">-</div>}
      </div>
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-green-600 font-semibold text-xl mb-4">BDT {price.toFixed(2)}</p>
        {product.description && <p className="text-gray-600 mb-6">{product.description}</p>}
        <button onClick={addToCart} className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600">Add to Cart</button>
      </div>
    </div>
  );
}

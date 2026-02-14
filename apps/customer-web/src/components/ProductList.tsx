'use client';
import { useQuery } from '@tanstack/react-query';
import { ProductCard } from './ProductCard';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export function ProductList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch(API + '/products?limit=20');
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
  });
  if (isLoading) return <div className="h-64 bg-gray-200 rounded-xl animate-pulse" />;
  if (error) return <p className="text-red-600">Failed to load products.</p>;
  const items = data?.data ?? data ?? [];
  if (!items.length) return <p className="text-gray-500">No products. Run seed.</p>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

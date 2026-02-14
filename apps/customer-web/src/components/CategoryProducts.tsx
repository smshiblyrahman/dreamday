'use client';

import { useQuery } from '@tanstack/react-query';
import { ProductCard } from './ProductCard';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

export function CategoryProducts({ slug }: { slug: string }) {
  const { data: category, isLoading } = useQuery({
    queryKey: ['category', slug],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/categories/${slug}`);
      if (!res.ok) throw new Error('Category not found');
      return res.json();
    },
  });

  if (isLoading) return <div className="h-64 bg-gray-200 rounded-xl animate-pulse" />;
  const products = category?.products ?? [];
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">{category?.name ?? slug}</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {!products.length && <p className="text-gray-500">No products in this category.</p>}
    </>
  );
}

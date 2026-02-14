'use client';
import { useQuery } from '@tanstack/react-query';
import { ProductCard } from './ProductCard';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

async function fetchFeatured() {
  const res = await fetch(API + '/products/featured?limit=8');
  if (!res.ok) throw new Error('Failed');
  return res.json();
}

export function FeaturedProducts() {
  const { data, isLoading, error } = useQuery({ queryKey: ['featured'], queryFn: fetchFeatured });
  if (isLoading) return <div className="h-64 bg-gray-200 rounded-xl animate-pulse" />;
  if (error || !data?.length) return <p className="text-gray-500">No featured products.</p>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

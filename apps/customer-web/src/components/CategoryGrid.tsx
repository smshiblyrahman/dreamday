'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export function CategoryGrid() {
  const { data: categories, isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }
  if (error || !categories?.length) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {[
          { name: 'Vegetables', slug: 'vegetables' },
          { name: 'Dairy', slug: 'dairy' },
          { name: 'Beverages', slug: 'beverages' },
          { name: 'Snacks', slug: 'snacks' },
        ].map((c) => (
          <Link
            key={c.slug}
            href={`/categories/${c.slug}`}
            className="p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-500 hover:shadow-md transition"
          >
            <span className="font-medium">{c.name}</span>
          </Link>
        ))}
      </div>
    );
  }

  const flat = categories.flatMap((c: any) => (c.children ? c.children : [c])).slice(0, 12);
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {flat.map((cat: any) => (
        <Link
          key={cat.id}
          href={`/categories/${cat.slug}`}
          className="p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-500 hover:shadow-md transition"
        >
          <span className="font-medium">{cat.name}</span>
        </Link>
      ))}
    </div>
  );
}

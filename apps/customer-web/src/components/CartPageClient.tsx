'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

export function CartPageClient() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const token = useAuthStore((s) => s.accessToken);
  const { data: cart, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const res = await fetch(`${API}/cart`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    enabled: !!token,
  });

  if (!isAuthenticated) return <div className="text-center py-12"><p className="text-gray-600 mb-4">Please log in to view your cart.</p><Link href="/login" className="text-green-600 font-medium">Login</Link></div>;
  if (isLoading) return <div className="h-64 bg-gray-200 rounded-xl animate-pulse" />;
  const items = cart?.items ?? [];
  if (!items.length) return <div className="text-center py-12"><p className="text-gray-600 mb-4">Your cart is empty.</p><Link href="/products" className="text-green-600 font-medium">Browse products</Link></div>;

  const subtotal = items.reduce((sum: number, i: any) => sum + Number(i.product?.basePrice ?? 0) * i.quantity, 0);
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        {items.map((item: any) => (
          <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl border">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0" />
            <div className="flex-1"><p className="font-medium">{item.product?.name}</p><p className="text-gray-500">৳{Number(item.product?.basePrice ?? 0).toFixed(2)} × {item.quantity}</p></div>
            <p className="font-semibold">৳{(Number(item.product?.basePrice ?? 0) * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-6 rounded-xl border h-fit">
        <p className="font-semibold mb-2">Subtotal: ৳{subtotal.toFixed(2)}</p>
        <Link href="/checkout/address" className="block w-full text-center bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600">Proceed to Checkout</Link>
      </div>
    </div>
  );
}

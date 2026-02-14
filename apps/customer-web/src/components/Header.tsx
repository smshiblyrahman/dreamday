'use client';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';

export function Header() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-green-600">DreamDay</Link>
        <nav className="flex items-center gap-4">
          <Link href="/products">Products</Link>
          <Link href="/cart">Cart</Link>
          {isAuthenticated && user ? (
            <Link href="/account">{user.name || user.phone}</Link>
          ) : (
            <Link href="/login" className="bg-green-500 text-white px-4 py-2 rounded-lg">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

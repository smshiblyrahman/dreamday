import { Header } from '@/components/Header';
import Link from 'next/link';

export default function AccountPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">My Account</h1>
        <div className="space-y-4">
          <Link
            href="/account/profile"
            className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-500"
          >
            Profile
          </Link>
          <Link
            href="/account/addresses"
            className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-500"
          >
            Addresses
          </Link>
          <Link
            href="/orders"
            className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-primary-500"
          >
            Order History
          </Link>
        </div>
      </main>
    </div>
  );
}

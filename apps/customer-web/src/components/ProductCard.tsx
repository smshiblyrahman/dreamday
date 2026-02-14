'use client';
import Link from 'next/link';

interface ProductCardProps {
  product: { id: string; name: string; slug: string; basePrice: string | number; thumbnailImage?: string | null };
}

export function ProductCard({ product }: ProductCardProps) {
  const price = typeof product.basePrice === 'string' ? parseFloat(product.basePrice) : product.basePrice;
  return (
    <Link href={'/products/' + product.slug} className="block bg-white rounded-xl border overflow-hidden hover:shadow-lg">
      <div className="aspect-square bg-gray-100">
        {product.thumbnailImage ? <img src={product.thumbnailImage} alt={product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400">-</div>}
      </div>
      <div className="p-3">
        <h3 className="font-medium line-clamp-2">{product.name}</h3>
        <p className="text-green-600 font-semibold mt-1">BDT {price.toFixed(2)}</p>
      </div>
    </Link>
  );
}

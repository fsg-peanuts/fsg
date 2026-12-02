'use client';
import Link from 'next/link';
import { ProductCard } from '@/components/commerce/ProductCard';
import { useFavourites } from '@/components/providers/FavouritesProvider';
import { buttonClass } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { CatalogueSkeleton } from '@/components/ui/Skeleton';
import { PRODUCTS } from '@/lib/data/catalogue';

export function FavouritesPage() {
  const { slugs, hydrated, clear } = useFavourites();
  if (!hydrated) return <CatalogueSkeleton />;
  const products = slugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  if (products.length === 0) {
    return (
      <EmptyState title="No favourites yet" action={<div className="flex flex-wrap justify-center gap-3"><Link href="/shop/" className={buttonClass('primary')}>Browse the collection</Link><Link href="/atelier/" className={buttonClass('secondary')}>Find your Fauzey</Link></div>}>
        Tap the heart on any product to save it here. Favourites stay on this device.
      </EmptyState>
    );
  }
  return (
    <div>
      <p role="status" aria-live="polite" className="mb-6 text-sm text-muted">{products.length} saved {products.length === 1 ? 'product' : 'products'}. Saved on this device only.</p>
      <ul className="grid grid-cols-1 gap-x-5 gap-y-14 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => <li key={p.slug}><ProductCard product={p} headingLevel={2} /></li>)}
      </ul>
      <button type="button" onClick={clear} className="mt-10 text-sm underline underline-offset-4">Remove all favourites</button>
    </div>
  );
}

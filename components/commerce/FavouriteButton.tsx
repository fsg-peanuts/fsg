'use client';
import { Heart } from 'lucide-react';
import { useFavourites } from '@/components/providers/FavouritesProvider';

export function FavouriteButton({ slug, name, variant = 'overlay' }: { slug: string; name: string; variant?: 'overlay' | 'inline' }) {
  const { has, toggle, hydrated } = useFavourites();
  const on = hydrated && has(slug);
  const icon = <Heart aria-hidden className={`h-5 w-5 transition-colors ${on ? 'fill-espresso text-espresso' : 'text-espresso'}`} />;
  if (variant === 'inline') {
    return (
      <button type="button" aria-pressed={on} onClick={() => toggle(slug)} className="inline-flex min-h-[2.75rem] items-center gap-2 text-sm font-semibold text-espresso underline-offset-4 hover:underline">
        {icon}<span>{on ? 'Saved to favourites' : 'Save to favourites'}</span><span className="sr-only">: {name}</span>
      </button>
    );
  }
  return (
    <button type="button" aria-pressed={on} aria-label={`Favourite: ${name}`} onClick={() => toggle(slug)} className="absolute right-2 top-2 z-10 grid h-11 w-11 place-items-center border border-rule bg-snow/95 transition-colors hover:border-espresso">
      {icon}
    </button>
  );
}

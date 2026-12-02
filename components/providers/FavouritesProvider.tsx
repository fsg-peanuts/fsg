'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { track } from '@/lib/analytics';
import { sanitizeFavourites, toggleFavourite } from '@/lib/commerce/favourites';
import { FAVOURITES_STORAGE_KEY } from '@/lib/config/commerce';
import { PRODUCTS } from '@/lib/data/catalogue';

interface FavouritesApi {
  slugs: string[];
  hydrated: boolean;
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  clear: () => void;
}

const Ctx = createContext<FavouritesApi | null>(null);
const VALID = new Set(PRODUCTS.map((p) => p.slug));

export function useFavourites(): FavouritesApi {
  const v = useContext(Ctx);
  if (!v) throw new Error('useFavourites must be used inside <FavouritesProvider>');
  return v;
}

function read(): string[] {
  try { return sanitizeFavourites(JSON.parse(localStorage.getItem(FAVOURITES_STORAGE_KEY) ?? '[]'), VALID); } catch { return []; }
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSlugs(read());
    setHydrated(true);
    const onStorage = (e: StorageEvent) => { if (e.key === FAVOURITES_STORAGE_KEY) setSlugs(read()); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(slugs)); } catch { /* storage unavailable */ }
  }, [slugs, hydrated]);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);
  const toggle = useCallback((slug: string) => { setSlugs((s) => toggleFavourite(s, slug)); track('favourite_toggle', { slug }); }, []);
  const clear = useCallback(() => setSlugs([]), []);
  const value = useMemo(() => ({ slugs, hydrated, has, toggle, clear }), [slugs, hydrated, has, toggle, clear]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/config/site';
import { BASE_PATH } from '@/lib/utils/assets';

export const dynamic = 'force-static';

/** Web app manifest. start_url and scope include the base path so install works on github.io/fauzey-peanut/. */
export default function manifest(): MetadataRoute.Manifest {
  const b = BASE_PATH;
  return {
    id: `${b}/`,
    name: SITE.name,
    short_name: 'Fauzey',
    description: SITE.description,
    start_url: `${b}/`,
    scope: `${b}/`,
    display: 'standalone',
    background_color: '#F0D9A7',
    theme_color: '#611F0A',
    lang: 'en-GH',
    categories: ['food', 'shopping'],
    icons: [
      { src: `${b}/icons/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `${b}/icons/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `${b}/icons/icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Shop', url: `${b}/shop/` },
      { name: 'My bag', url: `${b}/bag/` },
      { name: 'Favourites', url: `${b}/favourites/` },
    ],
  };
}

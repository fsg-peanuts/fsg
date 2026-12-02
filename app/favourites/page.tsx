import { FavouritesPage } from '@/components/commerce/FavouritesPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = { ...pageMetadata({ title: 'Your favourites', description: 'Fauzey products you have saved on this device.', path: '/favourites/' }), robots: { index: false, follow: true } };

export default function Page() {
  return (
    <div className="page-x pb-28 pt-14 sm:pt-20">
      <h1 className="display-lg mb-10">Your favourites</h1>
      <FavouritesPage />
    </div>
  );
}

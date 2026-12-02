import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { pageMetadata } from '@/lib/seo';

export const metadata = { ...pageMetadata({ title: 'You are offline', description: 'This page is not available offline yet.', path: '/offline/' }), robots: { index: false, follow: false } };

export default function OfflinePage() {
  return (
    <div className="page-x section-y">
      <EmptyState level={1} title="You are offline" action={<div className="flex flex-wrap justify-center gap-3"><ButtonLink href="/shop/">Browse saved products</ButtonLink><ButtonLink href="/bag/" variant="secondary">View my bag</ButtonLink></div>}>
        This page has not been saved on your device yet. Pages you have already visited, and your bag, still work without a connection.
      </EmptyState>
    </div>
  );
}

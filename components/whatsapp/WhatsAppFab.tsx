'use client';
import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { whatsappLink } from '@/lib/config/site';

/** Small floating chat button. Sits above the sticky mobile buy bar on product pages. */
export function WhatsAppFab() {
  const pathname = usePathname() ?? '';
  const aboveStickyBar = pathname.startsWith('/products/');
  return (
    <aside aria-label="Chat">
      <a
        href={whatsappLink('Hello Fauzey, I have a question.')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('whatsapp_click', { source: 'fab' })}
        aria-label="Chat with Fauzey on WhatsApp (opens in a new tab)"
        data-tone="dark"
        className={`fixed right-4 z-40 grid h-14 w-14 place-items-center bg-espresso text-butter shadow-[0_0_0_1px_#B46F39] transition-colors hover:bg-chestnut sm:right-6 ${aboveStickyBar ? 'bottom-24 md:bottom-6' : 'bottom-5 sm:bottom-6'}`}
      >
        <MessageCircle aria-hidden className="h-6 w-6" />
      </a>
    </aside>
  );
}

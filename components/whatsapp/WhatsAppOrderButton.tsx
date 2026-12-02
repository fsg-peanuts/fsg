'use client';
import { MessageCircle } from 'lucide-react';
import { buttonClass } from '@/components/ui/Button';
import { track } from '@/lib/analytics';
import { whatsappOrderLink } from '@/lib/whatsapp';

/** Opens WhatsApp with a prefilled order message. No payment happens on this website. */
export function WhatsAppOrderButton({ message, label = 'Order on WhatsApp', source, variant = 'secondary', className = '', disabled = false }: { message: string; label?: string; source: string; variant?: 'primary' | 'secondary'; className?: string; disabled?: boolean }) {
  if (disabled) {
    return <span aria-disabled="true" className={buttonClass(variant, 'md', `opacity-50 ${className}`)}><MessageCircle aria-hidden className="h-4 w-4" />{label}</span>;
  }
  return (
    <a href={whatsappOrderLink(message)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { source })} className={buttonClass(variant, 'md', className)}>
      <MessageCircle aria-hidden className="h-4 w-4" />
      {label}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

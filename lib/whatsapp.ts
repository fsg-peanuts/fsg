import type { BagSummary } from '@/lib/commerce/bag';
import { PRICE_PENDING_LABEL, formatMoney } from '@/lib/commerce/format';
import { SITE, whatsappLink } from '@/lib/config/site';

/**
 * WhatsApp message builders. WhatsApp is a conversation, not a payment: messages always ask Fauzey to
 * confirm price, delivery and how to pay. Prices appear only when configured in lib/data/prices.ts.
 */
const CLOSING = 'Please confirm the price, delivery and how to pay. Thank you.';

export interface ProductOrderInput {
  productName: string;
  sizeLabel: string;
  quantity: number;
  unitPrice: number | null;
}

export function productOrderMessage({ productName, sizeLabel, quantity, unitPrice }: ProductOrderInput): string {
  const price = unitPrice === null ? '' : ` @ ${formatMoney(unitPrice)} each`;
  return [`Hello ${SITE.name}, I would like to order:`, `- ${quantity} x ${productName} (${sizeLabel})${price}`, '', CLOSING].join('\n');
}

export function bagOrderMessage(summary: BagSummary, giftNote?: string): string {
  const lines = summary.lines.map((l) => `- ${l.quantity} x ${l.product.name} (${l.variant.sizeLabel})${l.unitPrice === null ? '' : ` @ ${formatMoney(l.unitPrice)} each`}`);
  const subtotal = summary.fullyPriced ? `Subtotal: ${formatMoney(summary.subtotal)}` : `Subtotal: ${PRICE_PENDING_LABEL.toLowerCase()}, please confirm`;
  const note = giftNote?.trim() ? ['', `Gift note: ${giftNote.trim()}`] : [];
  return [`Hello ${SITE.name}, I would like to order:`, ...lines, '', subtotal, ...note, '', CLOSING].join('\n');
}

export const whatsappOrderLink = (message: string) => whatsappLink(message);

/** Share-sheet link with no recipient (the user picks a contact). */
export const whatsappShareLink = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

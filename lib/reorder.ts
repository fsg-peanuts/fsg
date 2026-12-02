import type { Product, OrderItemSnapshot, ProductVariant } from '@/lib/domain/types';

export interface ReorderAdd { variantId: string; quantity: number; label: string }
export interface ReorderPlan { adds: ReorderAdd[]; skipped: string[] }

type SkuLookup = (sku: string) => { product: Product; variant: ProductVariant } | undefined;

/**
 * Turns a previous order request into bag additions. Only SKU and quantity are reused: prices are always
 * re-read from today's catalogue, and items that no longer exist are reported as skipped.
 */
export function planReorder(items: OrderItemSnapshot[], lookup: SkuLookup): ReorderPlan {
  const merged = new Map<string, ReorderAdd>();
  const skipped: string[] = [];
  for (const item of items) {
    const hit = lookup(item.sku);
    if (!hit || item.quantity < 1) { skipped.push(`${item.productName} (${item.sizeLabel})`); continue; }
    const prev = merged.get(hit.variant.id);
    merged.set(hit.variant.id, { variantId: hit.variant.id, quantity: (prev?.quantity ?? 0) + item.quantity, label: `${hit.product.name}, ${hit.variant.sizeLabel}` });
  }
  return { adds: [...merged.values()], skipped };
}

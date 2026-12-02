'use client';
import { History } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useBag } from '@/components/providers/BagProvider';
import { buttonClass } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { track } from '@/lib/analytics';
import { getVariantBySku } from '@/lib/data/catalogue';
import { loadOrderRequest, type OrderRequest } from '@/lib/orders';
import { planReorder } from '@/lib/reorder';

/** "Order again": refills the bag from the last order request saved on this device. */
export function ReorderPrompt({ className = '' }: { className?: string }) {
  const [order, setOrder] = useState<OrderRequest | null>(null);
  const { add } = useBag();
  const { toast } = useToast();
  useEffect(() => { setOrder(loadOrderRequest()); }, []);
  if (!order) return null;

  const plan = planReorder(order.items, getVariantBySku);
  if (plan.adds.length === 0) return null;
  const date = new Date(order.createdAt).toLocaleDateString('en-GH', { day: 'numeric', month: 'short', year: 'numeric' });

  function reorder() {
    plan.adds.forEach((a) => add(a.variantId, a.quantity));
    track('reorder', { reference: order?.reference, lines: plan.adds.length });
    toast(`Added ${plan.adds.length} ${plan.adds.length === 1 ? 'item' : 'items'} from your last order request to your bag.`, { label: 'View bag', href: '/bag/' });
    setOrder(null);
  }

  return (
    <section aria-label="Order again" className={`border border-rule bg-snow p-5 text-left ${className}`}>
      <p className="flex items-center gap-2 font-serif text-2xl text-espresso"><History aria-hidden className="h-5 w-5" />Order again</p>
      <p className="mt-1 text-sm text-muted">Your last order request, {date}.</p>
      <ul className="mt-3 space-y-1 text-sm">
        {plan.adds.map((a) => <li key={a.variantId}>{a.quantity} × {a.label}</li>)}
      </ul>
      {plan.skipped.length > 0 && <p className="mt-2 text-xs text-muted">No longer available: {plan.skipped.join(', ')}.</p>}
      <button type="button" onClick={reorder} className={buttonClass('primary', 'md', 'mt-4 w-full sm:w-auto')}>Add these to my bag</button>
      <p className="mt-2 text-xs text-muted">Prices are checked again today.</p>
    </section>
  );
}

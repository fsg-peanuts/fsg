import { ShieldAlert } from 'lucide-react';
import { allergenInfo } from '@/lib/config/allergens';

/** Prominent notice for product pages. */
export function AllergenNotice({ productCode, className = '' }: { productCode: string; className?: string }) {
  const a = allergenInfo(productCode);
  return (
    <aside aria-label="Allergen information" className={`flex gap-3 border border-espresso bg-snow p-4 ${className}`}>
      <ShieldAlert aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-espresso" />
      <div className="text-[0.95rem]">
        <p className="font-semibold text-espresso">{a.headline}</p>
        {a.packWording && <p className="mt-1"><span className="font-semibold">As printed on the pack:</span> {a.packWording}</p>}
        <p className="mt-1 text-muted">{a.advice}</p>
      </div>
    </aside>
  );
}

/** Small marker for product cards. */
export function AllergenChip({ productCode }: { productCode: string }) {
  return (
    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-espresso">
      <ShieldAlert aria-hidden className="h-3.5 w-3.5" />
      {allergenInfo(productCode).short}
    </p>
  );
}

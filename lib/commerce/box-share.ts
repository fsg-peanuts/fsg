/**
 * Shareable Build Your Box links, e.g.  /gifts/build-your-box/?box=5&items=PB-250.2_CP-500.1
 *   box   = 3 | 5 | 8
 *   items = variantId.quantity joined by "_"   (variant ids never contain "." or "_")
 * Links are untrusted input: unknown ids, bad quantities and overflow are dropped, never trusted.
 */
export const BOX_SIZES = [3, 5, 8] as const;
export type BoxSize = (typeof BOX_SIZES)[number];

export interface SharedBox { size: BoxSize; slots: string[]; dropped: number }

export function encodeBox(size: BoxSize, slots: string[]): string {
  const counts = new Map<string, number>();
  for (const id of slots) counts.set(id, (counts.get(id) ?? 0) + 1);
  const items = [...counts.entries()].map(([id, n]) => `${id}.${n}`).join('_');
  return `box=${size}&items=${items}`;
}

export function decodeBox(params: { get(name: string): string | null }, allowed: ReadonlySet<string>): SharedBox | null {
  const raw = params.get('items');
  if (!raw || raw.length > 400) return null;

  const wanted: string[] = [];
  let dropped = 0;
  for (const part of raw.split('_')) {
    const m = /^([A-Za-z0-9-]{1,20})\.(\d{1,2})$/.exec(part);
    const qty = m ? Number(m[2]) : 0;
    if (!m || !allowed.has(m[1]) || qty < 1) { dropped++; continue; }
    for (let i = 0; i < qty; i++) wanted.push(m[1]);
  }
  if (wanted.length === 0) return null;

  const asked = Number(params.get('box'));
  const size: BoxSize = (BOX_SIZES as readonly number[]).includes(asked) ? (asked as BoxSize) : (BOX_SIZES.find((s) => s >= wanted.length) ?? 8);
  const slots = wanted.slice(0, Math.max(size, 0));
  dropped += wanted.length - slots.length;
  return { size, slots, dropped };
}

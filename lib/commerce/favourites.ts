/** Pure favourites logic (product slugs). Stored on the visitor's device only. */
export function toggleFavourite(list: string[], slug: string): string[] {
  return list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
}

/** Keeps only known, unique slugs from whatever was in storage. */
export function sanitizeFavourites(raw: unknown, valid: ReadonlySet<string>): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  for (const v of raw) if (typeof v === 'string' && valid.has(v)) seen.add(v);
  return [...seen];
}

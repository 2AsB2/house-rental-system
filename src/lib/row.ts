/** Lay houses out in the order they stand on the ground (siteConfig.row). */
export type RowSlot<H> = { kind: "house"; house: H; no: number } | { kind: "parking" };

export function layoutRow<H extends { slug: string }>(houses: H[], order: readonly string[]): RowSlot<H>[] {
  const bySlug = new Map(houses.map((h) => [h.slug, h]));
  const slots: RowSlot<H>[] = [];
  let no = 0;
  for (const key of order) {
    if (key === "parking") slots.push({ kind: "parking" });
    const house = bySlug.get(key);
    if (!house) continue;
    slots.push({ kind: "house", house, no: ++no });
    bySlug.delete(key);
  }
  for (const house of bySlug.values()) slots.push({ kind: "house", house, no: ++no });
  return slots;
}

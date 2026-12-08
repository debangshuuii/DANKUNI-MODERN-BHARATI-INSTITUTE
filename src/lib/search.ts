export type SearchItem = { title: string; href: string; description: string; section: string; kind: "Page" | "News" | "Event" | "Notice" | "Document" };

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");

/** Lightweight weighted search over the site index. */
export function searchIndex(items: SearchItem[], q: string, limit = 30): SearchItem[] {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of items) {
    const title = norm(item.title);
    const desc = norm(item.description);
    const sec = norm(item.section);
    let score = 0;
    let all = true;
    for (const t of terms) {
      let s = 0;
      if (title.startsWith(t)) s += 12;
      else if (title.split(" ").some((w) => w.startsWith(t))) s += 8;
      else if (title.includes(t)) s += 5;
      if (sec.includes(t)) s += 3;
      if (desc.includes(t)) s += 2;
      if (!s) all = false;
      score += s;
    }
    if (all && score) scored.push({ item, score: score + (item.kind === "Page" ? 1 : 0) });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item);
}

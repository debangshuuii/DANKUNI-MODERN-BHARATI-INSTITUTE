"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { searchIndex, type SearchItem } from "@/lib/search";
import { loadSearchIndex } from "@/components/layout/SearchPalette";

export function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("q") ?? "";
  const [q, setQ] = useState(initial);
  const [index, setIndex] = useState<SearchItem[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => { loadSearchIndex().then(setIndex).catch(() => setError(true)); }, []);
  useEffect(() => setQ(initial), [initial]);
  const results = useMemo(() => (index ? searchIndex(index, q, 60) : []), [index, q]);

  return (
    <div>
      <form role="search" onSubmit={(e) => { e.preventDefault(); router.replace(`/search?q=${encodeURIComponent(q)}`); }} className="relative">
        <label htmlFor="site-search" className="sr-only">Search the website</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-accent" aria-hidden="true" />
        <input id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages, admissions, events, notices…" className="field !py-4 pl-12 text-lg" autoFocus />
      </form>
      <div className="mt-10" aria-live="polite">
        {error && <p className="text-red-800">Search is temporarily unavailable.</p>}
        {!index && !error && <p className="text-ink-mute">Loading…</p>}
        {index && q && <p className="mb-6 text-sm text-ink-mute">{results.length} result{results.length === 1 ? "" : "s"} for “{q}”</p>}
        <ul className="divide-y divide-line border-y border-line">
          {results.map((r, i) => (
            <li key={r.href + i}>
              <Link href={r.href} className="group block py-5">
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">{r.kind} · {r.section}</span>
                <span className="mt-1 block font-display text-xl text-brand-deep group-hover:text-brand">{r.title}</span>
                <span className="mt-1 line-clamp-2 block text-sm text-ink-soft">{r.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        {index && q && !results.length && <p className="py-10 text-center text-ink-soft">No matches. Try a broader term such as “admission”, “fees” or “library”.</p>}
      </div>
    </div>
  );
}

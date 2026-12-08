"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Loader2, Search, X } from "lucide-react";
import { searchIndex, type SearchItem } from "@/lib/search";

const quick = [
  { title: "Admission Enquiry", href: "/admissions/enquiry" },
  { title: "Apply Online", href: "/admissions/apply" },
  { title: "Academic Calendar", href: "/news/calendar" },
  { title: "Notice Board", href: "/news/notices" },
  { title: "Fee Structure", href: "/admissions/fee-structure" },
  { title: "Contact Us", href: "/contact" },
];

let cachedIndex: SearchItem[] | null = null;
export async function loadSearchIndex(): Promise<SearchItem[]> {
  if (cachedIndex) return cachedIndex;
  const res = await fetch("/api/search");
  if (!res.ok) throw new Error("Search index unavailable");
  cachedIndex = (await res.json()) as SearchItem[];
  return cachedIndex;
}

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<SearchItem[] | null>(null);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setActive(0);
    document.body.style.overflow = "hidden";
    setTimeout(() => inputRef.current?.focus(), 30);
    loadSearchIndex().then(setIndex).catch(() => setError(true));
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => (index ? searchIndex(index, q, 12) : []), [index, q]);
  useEffect(() => setActive(0), [q]);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (!results.length) {
      if (e.key === "Enter" && q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`);
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter") { e.preventDefault(); go(results[active].href); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[8vh] sm:pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute inset-0 bg-brand-deep/60 backdrop-blur-sm" aria-label="Close search" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the website"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl overflow-hidden bg-ivory shadow-lift"
            style={{ borderRadius: 3 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search className="h-5 w-5 text-accent" aria-hidden="true" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder="Search pages, admissions, events, notices…"
                className="h-16 flex-1 bg-transparent text-lg text-ink placeholder:text-ink-mute focus:outline-none"
                aria-label="Search query"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="search-results"
                aria-activedescendant={results.length ? `sr-${active}` : undefined}
              />
              <button onClick={onClose} className="grid h-9 w-9 place-items-center text-ink-mute hover:text-brand" aria-label="Close search">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {!index && !error && (
                <p className="flex items-center gap-2 px-4 py-6 text-sm text-ink-mute"><Loader2 className="h-4 w-4 animate-spin" /> Loading search…</p>
              )}
              {error && <p className="px-4 py-6 text-sm text-red-800">Search is temporarily unavailable. Please try again.</p>}
              {index && !q && (
                <div className="p-3">
                  <p className="mb-2 px-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">Quick links</p>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {quick.map((l) => (
                      <Link key={l.href} href={l.href} onClick={onClose} className="group flex items-center justify-between px-3 py-2.5 text-[0.95rem] text-ink hover:bg-white">
                        {l.title}
                        <ArrowRight className="h-4 w-4 text-accent opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {index && q && results.length === 0 && (
                <div className="px-4 py-8 text-center">
                  <p className="text-ink">No results for “{q}”.</p>
                  <p className="mt-1 text-sm text-ink-mute">Try a different word, or browse the menu.</p>
                </div>
              )}
              <ul id="search-results" role="listbox">
                {results.map((r, i) => (
                  <li key={r.href + i} id={`sr-${i}`} role="option" aria-selected={i === active}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(r.href)}
                      className={`flex w-full items-start gap-4 px-4 py-3 text-left transition-colors ${i === active ? "bg-white" : ""}`}
                    >
                      <span className="mt-1 shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-accent">{r.kind}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-brand-deep">{r.title}</span>
                        <span className="block truncate text-sm text-ink-mute">{r.section} · {r.description}</span>
                      </span>
                      {i === active && <CornerDownLeft className="mt-1 h-4 w-4 shrink-0 text-ink-mute" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-2.5 text-xs text-ink-mute">
              <span>↑ ↓ to navigate · Enter to open · Esc to close</span>
              {q && (
                <Link href={`/search?q=${encodeURIComponent(q)}`} onClick={onClose} className="font-semibold text-brand hover:underline">
                  All results
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

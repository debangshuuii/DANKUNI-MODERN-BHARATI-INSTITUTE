"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { NEWS_CATEGORIES, NEWS_LABELS as labels, newsCategoryLabel, type NewsArticle, type NewsCategory } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { Filters } from "@/components/ui/Filters";
import { Photo } from "@/components/ui/Photo";
import { EmptyState, SampleBadge } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";


export function NewsCard({ a, large = false }: { a: NewsArticle; large?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col">
      <Link href={`/news/${a.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <Photo label={a.imageLabel} src={a.image} className={`${large ? "aspect-[16/10]" : "aspect-[4/3]"} w-full`} caption={false} sizes={large ? "(min-width:1024px) 55vw, 100vw" : "(min-width:1024px) 30vw, 100vw"} imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      </Link>
      <div className="mt-5 flex items-center gap-3 text-xs">
        <span className="font-semibold uppercase tracking-[0.16em] text-accent">{newsCategoryLabel(a.category)}</span>
        <span className="h-px w-4 bg-line" aria-hidden="true" />
        <time dateTime={a.date} className="text-ink-mute">{fmtDate(a.date)}</time>
      </div>
      <h3 className={`mt-3 leading-snug ${large ? "text-display-md" : "text-display-sm"}`}>
        <Link href={`/news/${a.slug}`} className="link-underline"><T>{a.title}</T></Link>
      </h3>
      <p className="mt-3 flex-1 text-[0.95rem] text-ink-soft"><T>{a.excerpt}</T></p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Link href={`/news/${a.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Read more <span className="sr-only">about {a.title}</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        {a.placeholder && <SampleBadge />}
      </div>
    </article>
  );
}

export function NewsBrowser({ items, compact = false }: { items: NewsArticle[]; compact?: boolean }) {
  const [cat, setCat] = useState<NewsCategory | "all">("all");
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((a) => (cat === "all" || a.category === cat) && (!s || `${a.title} ${a.excerpt}`.toLowerCase().includes(s)));
  }, [items, cat, q]);
  const featured = filtered.find((a) => a.featured) ?? filtered[0];
  const rest = filtered.filter((a) => a !== featured).slice(0, compact ? 3 : undefined);
  const options = [{ value: "all" as const, label: "All" }, ...NEWS_CATEGORIES.map((c) => ({ value: c, label: labels[c] }))];

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Filters label="Filter news by category" options={options} value={cat} onChange={setCat} />
        {!compact && (
          <label className="relative block md:w-72">
            <span className="sr-only">Search news</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search news" className="field !py-2.5 pl-10" type="search" />
          </label>
        )}
      </div>
      {!featured ? (
        <EmptyState title="No articles found" text={items.length ? "Try another category or search term." : "News articles published by the school will appear here."} />
      ) : (
        <AnimatePresence mode="wait">
          <motion.div key={cat + q} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <div className={`grid gap-x-10 gap-y-14 ${compact ? "lg:grid-cols-12" : ""}`}>
              <div className={compact ? "lg:col-span-7" : ""}>
                <NewsCard a={featured} large />
              </div>
              <div className={compact ? "grid content-start gap-10 lg:col-span-5" : "grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"}>
                {rest.map((a) =>
                  compact ? (
                    <article key={a.id} className="group grid grid-cols-[120px_1fr] gap-5 border-b border-line pb-8 last:border-0 sm:grid-cols-[160px_1fr]">
                      <Link href={`/news/${a.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                        <Photo label={a.imageLabel} src={a.image} className="aspect-square w-full" caption={false} sizes="160px" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                      </Link>
                      <div>
                        <p className="text-xs"><span className="font-semibold uppercase tracking-[0.14em] text-accent">{newsCategoryLabel(a.category)}</span> <span className="text-ink-mute">· {fmtDate(a.date, { day: "numeric", month: "short" })}</span></p>
                        <h3 className="mt-2 font-display text-lg leading-snug"><Link href={`/news/${a.slug}`} className="link-underline"><T>{a.title}</T></Link></h3>
                        {a.placeholder && <SampleBadge className="mt-3" />}
                      </div>
                    </article>
                  ) : (
                    <NewsCard key={a.id} a={a} />
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

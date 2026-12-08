"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Paperclip } from "lucide-react";
import type { Notice } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { Filters } from "@/components/ui/Filters";
import { EmptyState, SampleBadge } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";

export function NoticeBoard({ items, limit }: { items: Notice[]; limit?: number }) {
  const cats = useMemo(() => Array.from(new Set(items.map((n) => n.category))), [items]);
  const [cat, setCat] = useState("all");
  const [importantOnly, setImportantOnly] = useState(false);
  const shown = items.filter((n) => (cat === "all" || n.category === cat) && (!importantOnly || n.important)).slice(0, limit);
  return (
    <div>
      {!limit && (
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Filters label="Filter notices" options={[{ value: "all", label: "All notices" }, ...cats.map((c) => ({ value: c, label: c }))]} value={cat} onChange={setCat} />
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
            <input type="checkbox" checked={importantOnly} onChange={(e) => setImportantOnly(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--brand))]" />
            Important only
          </label>
        </div>
      )}
      {shown.length === 0 ? (
        <EmptyState title="No notices to show" text="Circulars and notices published by the school will appear here." />
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {shown.map((n) => (
            <li key={n.id} className="grid gap-3 py-6 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:gap-8">
              <time dateTime={n.date} className="font-display text-sm text-ink-mute">{fmtDate(n.date, { day: "2-digit", month: "short", year: "numeric" })}</time>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-accent">{n.category}</span>
                  {n.important && (
                    <span className="inline-flex items-center gap-1 bg-red-800/10 px-2 py-0.5 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-red-800">
                      <AlertCircle className="h-3 w-3" aria-hidden="true" /> Important
                    </span>
                  )}
                  {n.placeholder && <SampleBadge />}
                </div>
                <p className="mt-1.5 font-medium text-brand-deep"><T>{n.title}</T></p>
              </div>
              {n.attachmentUrl ? (
                <a href={n.attachmentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
                  <Paperclip className="h-4 w-4" /> Attachment <span className="sr-only">for {n.title}</span>
                </a>
              ) : (
                <span className="text-xs text-ink-mute">No attachment</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Award } from "lucide-react";
import { ACHIEVEMENT_CATEGORIES, ACHIEVEMENT_LABELS, type Achievement, type AchievementCategory } from "@/lib/types";
import { Filters } from "@/components/ui/Filters";
import { EmptyState, SampleBadge } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";

export function AchievementsBrowser({ items, initial = "all", limit, hideFilters = false }: { items: Achievement[]; initial?: AchievementCategory | "all"; limit?: number; hideFilters?: boolean }) {
  const [cat, setCat] = useState<AchievementCategory | "all">(initial);
  const filtered = useMemo(() => items.filter((a) => cat === "all" || a.category === cat), [items, cat]);
  const shown = limit ? filtered.slice(0, limit) : filtered;
  const options = [
    { value: "all" as const, label: "All", count: items.length },
    ...ACHIEVEMENT_CATEGORIES.map((c) => ({ value: c, label: ACHIEVEMENT_LABELS[c], count: items.filter((a) => a.category === c).length })),
  ];
  return (
    <div>
      {!hideFilters && <div className="mb-8"><Filters label="Filter achievements" options={options} value={cat} onChange={setCat} /></div>}
      {shown.length === 0 ? (
        <EmptyState title="No achievements published yet" text="Verified achievements in this category will appear here once published by the school." />
      ) : (
        <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {shown.map((a) => (
              <motion.li layout key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group relative flex flex-col bg-ivory p-7 transition-colors hover:bg-white">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-accent">{ACHIEVEMENT_LABELS[a.category]}</span>
                  <Award className="h-6 w-6 text-brand/30 transition-colors group-hover:text-accent" strokeWidth={1.25} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug"><T>{a.title}</T></h3>
                <p className="mt-1 text-sm font-semibold text-brand"><T>{a.studentName}</T></p>
                <p className="mt-3 flex-1 text-sm text-ink-soft"><T>{a.description}</T></p>
                <p className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-ink-mute">
                  <span><T>{a.level}</T></span>
                  <span><T>{a.year}</T></span>
                </p>
                {a.placeholder && <SampleBadge className="mt-4 self-start" />}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

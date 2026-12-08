"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { EVENT_CATEGORIES, EVENT_LABELS, type EventCategory, type SchoolEvent } from "@/lib/types";
import { EmptyState, SampleBadge } from "@/components/ui/SampleBadge";
import { T } from "@/components/ui/Text";

const colours: Record<EventCategory, string> = {
  academic: "bg-brand text-ivory",
  exam: "bg-red-800 text-white",
  holiday: "bg-emerald-800 text-white",
  event: "bg-accent text-brand-deep",
  ptm: "bg-sky-800 text-white",
};
const dot: Record<EventCategory, string> = { academic: "bg-brand", exam: "bg-red-800", holiday: "bg-emerald-800", event: "bg-accent", ptm: "bg-sky-800" };

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function occursOn(e: SchoolEvent, day: string) {
  const start = ymd(new Date(e.date));
  const end = e.endDate ? ymd(new Date(e.endDate)) : start;
  return day >= start && day <= end;
}

export function EventCalendar({ events }: { events: SchoolEvent[] }) {
  const [cursor, setCursor] = useState<Date | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [cats, setCats] = useState<EventCategory[]>([...EVENT_CATEGORIES]);
  useEffect(() => {
    const d = new Date();
    setCursor(new Date(d.getFullYear(), d.getMonth(), 1));
  }, []);

  const visible = useMemo(() => events.filter((e) => cats.includes(e.category)), [events, cats]);

  const grid = useMemo(() => {
    if (!cursor) return [];
    const first = new Date(cursor);
    const offset = (first.getDay() + 6) % 7;
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset);
    return Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  }, [cursor]);

  if (!cursor) return <div className="h-[560px] animate-pulse border border-line bg-white/40" aria-busy="true" aria-label="Loading calendar" />;

  const monthLabel = cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const today = ymd(new Date());
  const monthKey = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`;
  const monthEvents = visible.filter((e) => {
    const s = ymd(new Date(e.date)).slice(0, 7);
    const en = e.endDate ? ymd(new Date(e.endDate)).slice(0, 7) : s;
    return s <= monthKey && en >= monthKey;
  });
  const listEvents = selected ? visible.filter((e) => occursOn(e, selected)) : monthEvents;
  const move = (d: number) => { setSelected(null); setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + d, 1)); };
  const toggle = (c: EventCategory) => setCats((cs) => (cs.includes(c) ? (cs.length > 1 ? cs.filter((x) => x !== c) : cs) : [...cs, c]));

  return (
    <div className="grid gap-10 xl:grid-cols-[1fr_340px]">
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl text-brand-deep" aria-live="polite">{monthLabel}</h2>
          <div className="flex items-center gap-2">
            <button onClick={() => { const d = new Date(); setSelected(null); setCursor(new Date(d.getFullYear(), d.getMonth(), 1)); }} className="h-10 border border-line px-4 text-sm font-semibold text-brand hover:border-brand">Today</button>
            <button onClick={() => move(-1)} className="grid h-10 w-10 place-items-center border border-line text-brand hover:border-brand" aria-label="Previous month"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => move(1)} className="grid h-10 w-10 place-items-center border border-line text-brand hover:border-brand" aria-label="Next month"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div role="group" aria-label="Filter by event type" className="mb-5 flex flex-wrap gap-2">
          {EVENT_CATEGORIES.map((c) => (
            <button key={c} onClick={() => toggle(c)} aria-pressed={cats.includes(c)} className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-medium transition-opacity ${cats.includes(c) ? "border-line bg-white" : "border-transparent opacity-45"}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${dot[c]}`} aria-hidden="true" /> {EVENT_LABELS[c]}
            </button>
          ))}
        </div>
        <div className="overflow-hidden border border-line bg-white/50">
          <div className="grid grid-cols-7 border-b border-line bg-ivory-dim/60">
            {WEEK.map((w) => <div key={w} className="py-2.5 text-center text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">{w}</div>)}
          </div>
          <div className="grid grid-cols-7">
            {grid.map((d) => {
              const key = ymd(d);
              const inMonth = d.getMonth() === cursor.getMonth();
              const evs = visible.filter((e) => occursOn(e, key));
              const isSel = selected === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelected(isSel ? null : key)}
                  aria-pressed={isSel}
                  aria-label={`${d.toLocaleDateString("en-IN", { day: "numeric", month: "long" })}${evs.length ? `, ${evs.length} event${evs.length > 1 ? "s" : ""}` : ""}`}
                  className={`relative flex min-h-[64px] flex-col items-start gap-1 border-b border-r border-line p-1.5 text-left transition-colors sm:min-h-[96px] sm:p-2 [&:nth-child(7n)]:border-r-0 ${inMonth ? "" : "bg-ivory-dim/40 text-ink-mute/60"} ${isSel ? "bg-brand/[0.06] ring-1 ring-inset ring-brand" : "hover:bg-white"}`}
                >
                  <span className={`grid h-7 w-7 place-items-center text-sm ${key === today ? "rounded-full bg-accent font-semibold text-brand-deep" : ""}`}>{d.getDate()}</span>
                  <span className="flex flex-wrap gap-1 sm:hidden">{evs.map((e) => <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${dot[e.category]}`} />)}</span>
                  <span className="hidden w-full space-y-1 sm:block">
                    {evs.slice(0, 2).map((e) => (
                      <span key={e.id} className={`block truncate px-1.5 py-0.5 text-[0.68rem] font-medium ${colours[e.category]}`}>{e.title}</span>
                    ))}
                    {evs.length > 2 && <span className="block text-[0.68rem] text-ink-mute">+{evs.length - 2} more</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <aside aria-label="Events list">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl">{selected ? new Date(selected + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long" }) : "This month"}</h3>
          {selected && <button onClick={() => setSelected(null)} className="text-sm font-semibold text-brand hover:underline">Show month</button>}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={(selected ?? "") + monthKey + cats.join()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {listEvents.length === 0 ? (
              <div className="mt-5"><EmptyState title="No events" text="Nothing is scheduled for this period." /></div>
            ) : (
              <ul className="mt-5 space-y-3">
                {listEvents.map((e) => (
                  <li key={e.id} className="border border-line bg-white/70 p-4">
                    <div className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-mute">
                      <span className={`h-2 w-2 rounded-full ${dot[e.category]}`} aria-hidden="true" /> {EVENT_LABELS[e.category]}
                    </div>
                    <p className="mt-2 font-medium text-brand-deep"><T>{e.title}</T></p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink-soft">
                      <CalendarDays className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {new Date(e.date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
                      {e.endDate && ` – ${new Date(e.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`}
                    </p>
                    {e.location && <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft"><MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> {e.location}</p>}
                    {e.placeholder && <SampleBadge className="mt-3" />}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </aside>
    </div>
  );
}

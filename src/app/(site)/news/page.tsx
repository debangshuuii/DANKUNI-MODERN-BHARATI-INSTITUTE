import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getEvents, getNews, getNotices } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { NewsBrowser } from "@/components/features/NewsBrowser";
import { NoticeBoard } from "@/components/features/NoticeBoard";
import { EVENT_LABELS } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { T } from "@/components/ui/Text";

export const metadata: Metadata = pageMeta({ title: "News & Events", description: "Latest news, announcements, competitions and events from Dankuni Modern Bharati Institute.", path: "/news" });

export default async function NewsIndex() {
  const [news, events, notices] = await Promise.all([getNews(), getEvents(), getNotices()]);
  const upcoming = events.filter((e) => new Date(e.endDate ?? e.date) >= new Date(new Date().toDateString())).slice(0, 4);
  return (
    <>
      <PageHero eyebrow="News & Events" title="Stories from across the school." lede="News, announcements, competitions and events — published by the school office." crumbs={[{ label: "Home", href: "/" }, { label: "News & Events", href: "/news" }]} photo="Students presenting projects at the science exhibition" />
      <div className="container py-16 md:py-24">
        <NewsBrowser items={news} />
      </div>
      <section className="border-t border-line bg-ivory-dim/50 py-16 md:py-24">
        <div className="container grid gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-display-md">Upcoming</h2>
              <Link href="/news/calendar" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">Full calendar <ArrowRight className="h-4 w-4" /></Link>
            </div>
            {upcoming.length ? (
              <ul className="divide-y divide-line border-y border-line">
                {upcoming.map((e) => (
                  <li key={e.id} className="grid grid-cols-[4.5rem_1fr] gap-5 py-5">
                    <div className="text-center">
                      <span className="block font-display text-3xl leading-none text-brand">{new Date(e.date).getDate()}</span>
                      <span className="text-xs uppercase tracking-[0.14em] text-ink-mute">{fmtDate(e.date, { month: "short" })}</span>
                    </div>
                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">{EVENT_LABELS[e.category]}</p>
                      <p className="mt-1 font-medium text-brand-deep"><T>{e.title}</T></p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="text-ink-mute">No upcoming events have been published.</p>}
          </div>
          <div>
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-display-md">Notice board</h2>
              <Link href="/news/notices" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">All notices <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <NoticeBoard items={notices} limit={4} />
          </div>
        </div>
      </section>
    </>
  );
}

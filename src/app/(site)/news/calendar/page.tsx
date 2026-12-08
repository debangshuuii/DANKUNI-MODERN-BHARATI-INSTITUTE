import type { Metadata } from "next";
import { getEvents } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { EventCalendar } from "@/components/features/EventCalendar";

export const metadata: Metadata = pageMeta({ title: "Event Calendar", description: "Holidays, examinations, parent–teacher meetings and school events at Dankuni Modern Bharati Institute.", path: "/news/calendar" });

export default async function CalendarPage() {
  return (
    <>
      <PageHero eyebrow="News & Events" title="Event calendar" lede="Holidays, examinations, parent–teacher meetings and school events. Select a day to see its details." compact crumbs={[{ label: "Home", href: "/" }, { label: "News & Events", href: "/news" }, { label: "Calendar", href: "/news/calendar" }]} />
      <div className="container py-14 md:py-20"><EventCalendar events={await getEvents()} /></div>
    </>
  );
}

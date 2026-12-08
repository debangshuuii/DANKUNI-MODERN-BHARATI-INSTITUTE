import { NextResponse } from "next/server";
import { allRoutes } from "@/content/navigation";
import { getDocuments, getEvents, getNews, getNotices } from "@/lib/data";
import { fmtDate } from "@/lib/format";
import type { SearchItem } from "@/lib/search";
import { sections } from "@/content/navigation";

export const revalidate = 300;

const strip = (s: string) => s.replace(/[\[\]]/g, "");

export async function GET() {
  const [news, events, notices, docs] = await Promise.all([getNews(), getEvents(), getNotices(), getDocuments()]);
  // Include the text of each page's headings so searches like "fees" or "uniform" find the right page.
  const pageText = new Map<string, string>();
  for (const s of sections) for (const p of s.pages) pageText.set(`/${s.slug}/${p.slug}`, [p.lede, ...p.blocks.map((b) => ("heading" in b ? b.heading : ""))].join(" "));
  const items: SearchItem[] = [
    ...allRoutes().map((r) => ({ title: strip(r.title), href: r.href, description: strip(`${r.description} ${pageText.get(r.href) ?? ""}`).slice(0, 400), section: r.section ?? "Page", kind: "Page" as const })),
    ...news.map((n) => ({ title: strip(n.title), href: `/news/${n.slug}`, description: strip(n.excerpt), section: `News · ${fmtDate(n.date)}`, kind: "News" as const })),
    ...events.map((e) => ({ title: strip(e.title), href: "/news/calendar", description: `${fmtDate(e.date)}${e.location ? ` · ${e.location}` : ""}`, section: "Calendar", kind: "Event" as const })),
    ...notices.map((n) => ({ title: strip(n.title), href: "/news/notices", description: `${n.category} · ${fmtDate(n.date)}`, section: "Notice Board", kind: "Notice" as const })),
    ...docs.map((d) => ({ title: strip(d.title), href: "/downloads", description: "Download Centre", section: "Downloads", kind: "Document" as const })),
  ];
  return NextResponse.json(items);
}

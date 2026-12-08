import type { Metadata } from "next";
import { getNotices } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { NoticeBoard } from "@/components/features/NoticeBoard";

export const metadata: Metadata = pageMeta({ title: "Notice Board", description: "Official notices and circulars from Dankuni Modern Bharati Institute.", path: "/news/notices" });

export default async function NoticesPage() {
  return (
    <>
      <PageHero eyebrow="News & Events" title="Notice board" lede="Official notices and circulars from the school office, newest first." compact crumbs={[{ label: "Home", href: "/" }, { label: "News & Events", href: "/news" }, { label: "Notice Board", href: "/news/notices" }]} />
      <div className="container max-w-5xl py-14 md:py-20"><NoticeBoard items={await getNotices()} /></div>
    </>
  );
}

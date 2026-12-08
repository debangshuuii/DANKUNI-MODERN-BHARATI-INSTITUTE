import type { Metadata } from "next";
import { getAlbums } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryBrowser } from "@/components/features/Gallery";

export const metadata: Metadata = pageMeta({ title: "Gallery", description: "Photographs of campus, classrooms, sports, celebrations and events at Dankuni Modern Bharati Institute.", path: "/gallery" });

export default async function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments from the school year." lede="Campus, classrooms, sport, celebrations and events. Select any photograph to view it full screen." crumbs={[{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery" }]} photo="Annual function stage production" />
      <div className="container py-14 md:py-20"><GalleryBrowser albums={await getAlbums()} /></div>
    </>
  );
}

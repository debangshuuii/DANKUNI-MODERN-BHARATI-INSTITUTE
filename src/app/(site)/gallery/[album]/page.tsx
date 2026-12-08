import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAlbum, getAlbums } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { fmtDate } from "@/lib/format";
import { PageHero } from "@/components/ui/PageHero";
import { AlbumViewer } from "@/components/features/Gallery";

export async function generateStaticParams() {
  return (await getAlbums()).map((a) => ({ album: a.slug }));
}
export async function generateMetadata({ params }: { params: { album: string } }): Promise<Metadata> {
  const a = await getAlbum(params.album);
  return a ? pageMeta({ title: `${a.title} — Gallery`, description: a.description, path: `/gallery/${a.slug}` }) : {};
}

export default async function AlbumPage({ params }: { params: { album: string } }) {
  const a = await getAlbum(params.album);
  if (!a) notFound();
  return (
    <>
      <PageHero eyebrow={`Album · ${a.images.length} photographs${a.date ? ` · ${fmtDate(a.date)}` : ""}`} title={a.title} lede={a.description} compact crumbs={[{ label: "Home", href: "/" }, { label: "Gallery", href: "/gallery" }, { label: a.title, href: `/gallery/${a.slug}` }]} />
      <div className="container py-14 md:py-20">
        <AlbumViewer album={a} />
        <Link href="/gallery" className="btn btn-ghost mt-12"><ArrowLeft className="h-4 w-4" /> All albums</Link>
      </div>
    </>
  );
}

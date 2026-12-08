import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/school";
import { allRoutes } from "@/content/navigation";
import { getAlbums, getFaculty, getNews } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [news, albums, faculty] = await Promise.all([getNews(), getAlbums(), getFaculty()]);
  const now = new Date();
  return [
    ...allRoutes().filter((r) => r.href !== "/search").map((r) => ({ url: `${siteUrl}${r.href}`, lastModified: now, changeFrequency: "monthly" as const, priority: r.href === "/" ? 1 : r.href.split("/").length === 2 ? 0.8 : 0.6 })),
    ...news.filter((n) => !n.placeholder).map((n) => ({ url: `${siteUrl}/news/${n.slug}`, lastModified: new Date(n.date), changeFrequency: "yearly" as const, priority: 0.5 })),
    ...albums.filter((a) => !a.placeholder).map((a) => ({ url: `${siteUrl}/gallery/${a.slug}`, lastModified: now, priority: 0.4 })),
    ...faculty.filter((f) => !f.placeholder).map((f) => ({ url: `${siteUrl}/academics/faculty/${f.slug}`, lastModified: now, priority: 0.4 })),
  ];
}

import "server-only";
import { cache } from "react";
import { createPublicClient } from "./supabase/server";
import {
  seedAchievements, seedAlbums, seedAnnouncements, seedDocuments, seedEvents, seedFaculty, seedNews, seedNotices, seedTestimonials,
} from "@/content/seed";
import type {
  Achievement, Announcement, DocumentItem, FacultyMember, GalleryAlbum, NewsArticle, Notice, SchoolEvent, Testimonial,
} from "./types";

/**
 * Data access layer.
 * - Supabase connected → published rows from the CMS (RLS restricts anonymous reads to published content).
 * - Not connected       → clearly-flagged sample entries from src/content/seed.ts.
 * - Query error          → logged, and an empty list is returned so the page renders its empty state.
 */

type Row = Record<string, any>;

async function query<T>(table: string, build: (q: any) => any, map: (r: Row) => T, fallback: T[]): Promise<T[]> {
  const sb = createPublicClient();
  if (!sb) return fallback;
  try {
    const { data, error } = await build(sb.from(table));
    if (error) throw error;
    return (data as Row[]).map(map);
  } catch (err) {
    console.error(`[data] ${table}:`, err);
    return [];
  }
}

export const getAnnouncements = cache(() =>
  query<Announcement>(
    "announcements",
    (q) => q.select("*").eq("active", true).order("priority", { ascending: true }).limit(8),
    (r) => ({ id: r.id, text: r.text, href: r.href, priority: r.priority }),
    seedAnnouncements,
  ),
);

const mapNews = (r: Row): NewsArticle => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  category: r.category,
  date: r.published_at,
  excerpt: r.excerpt ?? "",
  body: String(r.body ?? "").split(/\n{2,}/).map((p: string) => p.trim()).filter(Boolean),
  image: r.image_url,
  imageLabel: r.image_label ?? r.title,
  featured: !!r.featured,
  albumSlug: r.album_slug ?? null,
});

export const getNews = cache(() =>
  query<NewsArticle>(
    "news_articles",
    (q) => q.select("*").eq("status", "published").order("published_at", { ascending: false }).limit(200),
    mapNews,
    seedNews,
  ),
);

export const getArticle = cache(async (slug: string) => (await getNews()).find((a) => a.slug === slug) ?? null);

export const getEvents = cache(() =>
  query<SchoolEvent>(
    "events",
    (q) => q.select("*").eq("published", true).order("starts_at", { ascending: true }).limit(500),
    (r) => ({ id: r.id, title: r.title, date: r.starts_at, endDate: r.ends_at, category: r.category, location: r.location, description: r.description }),
    seedEvents,
  ),
);

export const getNotices = cache(() =>
  query<Notice>(
    "notices",
    (q) => q.select("*").eq("published", true).order("published_at", { ascending: false }).limit(200),
    (r) => ({ id: r.id, title: r.title, category: r.category, date: r.published_at, important: !!r.important, attachmentUrl: r.attachment_url }),
    seedNotices,
  ),
);

export const getAchievements = cache(() =>
  query<Achievement>(
    "achievements",
    (q) => q.select("*").eq("published", true).order("year", { ascending: false }),
    (r) => ({ id: r.id, title: r.title, studentName: r.student_name, category: r.category, level: r.level ?? "", year: r.year ?? "", description: r.description ?? "" }),
    seedAchievements,
  ),
);

export const getTestimonials = cache(() =>
  query<Testimonial>(
    "testimonials",
    // Only testimonials whose consent has been confirmed by an administrator are ever shown.
    (q) => q.select("*").eq("published", true).eq("consent_confirmed", true).order("created_at", { ascending: false }),
    (r) => ({ id: r.id, quote: r.quote, name: r.name, relation: r.relation }),
    seedTestimonials,
  ),
);

export const getAlbums = cache(async (): Promise<GalleryAlbum[]> => {
  const sb = createPublicClient();
  if (!sb) return seedAlbums;
  try {
    const { data, error } = await sb
      .from("gallery_albums")
      .select("*, gallery_images(*)")
      .eq("published", true)
      .order("event_date", { ascending: false });
    if (error) throw error;
    return (data as Row[]).map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.title,
      category: a.category,
      description: a.description ?? "",
      date: a.event_date,
      images: ((a.gallery_images ?? []) as Row[])
        .sort((x, y) => (x.sort ?? 0) - (y.sort ?? 0))
        .map((i) => ({ id: i.id, src: i.src, caption: i.caption ?? "", aspect: i.aspect ?? "landscape" })),
    }));
  } catch (err) {
    console.error("[data] gallery:", err);
    return [];
  }
});

export const getAlbum = cache(async (slug: string) => (await getAlbums()).find((a) => a.slug === slug) ?? null);

export const getDocuments = cache(() =>
  query<DocumentItem>(
    "documents",
    (q) => q.select("*").eq("published", true).order("published_at", { ascending: false }),
    (r) => ({ id: r.id, title: r.title, category: r.category, fileUrl: r.file_url, date: r.published_at }),
    seedDocuments,
  ),
);

export const getFaculty = cache(() =>
  query<FacultyMember>(
    "faculty",
    (q) => q.select("*").eq("published", true).order("sort", { ascending: true }),
    (r) => ({ id: r.id, slug: r.slug, name: r.name, designation: r.designation, department: r.department, qualifications: r.qualifications ?? "", experience: r.experience, photo: r.photo_url, bio: r.bio }),
    seedFaculty,
  ),
);

export const getFacultyMember = cache(async (slug: string) => (await getFaculty()).find((f) => f.slug === slug) ?? null);

export type PageOverride = { lede?: string | null; paragraphs: string[]; updatedAt?: string | null };

/** Optional CMS override for any content page, keyed by its path (e.g. "/academics/curriculum"). */
export const getPageOverride = cache(async (path: string): Promise<PageOverride | null> => {
  const sb = createPublicClient();
  if (!sb) return null;
  try {
    const { data, error } = await sb.from("pages").select("*").eq("path", path).eq("published", true).maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return {
      lede: data.lede,
      paragraphs: String(data.body ?? "").split(/\n{2,}/).map((p: string) => p.trim()).filter(Boolean),
      updatedAt: data.updated_at,
    };
  } catch (err) {
    console.error("[data] pages:", err);
    return null;
  }
});

export type Programme = { id: string; stage: string; title: string; summary: string };
export const getProgrammes = cache(() =>
  query<Programme>(
    "academic_programmes",
    (q) => q.select("*").eq("published", true).order("sort", { ascending: true }),
    (r) => ({ id: r.id, stage: r.stage, title: r.title, summary: r.summary ?? "" }),
    [],
  ),
);

export type ContactOverride = Partial<{ email: string; phone: string; admissions_email: string; admissions_phone: string; address: string; office_hours: string }>;
export const getContactOverride = cache(async (): Promise<ContactOverride> => {
  const sb = createPublicClient();
  if (!sb) return {};
  try {
    const { data } = await sb.from("site_settings").select("value").eq("key", "contact").maybeSingle();
    return (data?.value as ContactOverride) ?? {};
  } catch {
    return {};
  }
});

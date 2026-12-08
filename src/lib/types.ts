export type Announcement = { id: string; text: string; href?: string | null; priority: number; placeholder?: boolean };

export const NEWS_CATEGORIES = ["news", "announcements", "competitions", "events"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type NewsArticle = {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  date: string;
  excerpt: string;
  body: string[];
  image: string | null;
  imageLabel: string;
  featured: boolean;
  placeholder?: boolean;
  albumSlug?: string | null;
};

export const EVENT_CATEGORIES = ["academic", "exam", "holiday", "event", "ptm"] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];
export const EVENT_LABELS: Record<EventCategory, string> = {
  academic: "Academic date",
  exam: "Examination",
  holiday: "Holiday",
  event: "School event",
  ptm: "Parent–teacher meeting",
};

export type SchoolEvent = {
  id: string;
  title: string;
  date: string;
  endDate?: string | null;
  category: EventCategory;
  location?: string | null;
  description?: string | null;
  placeholder?: boolean;
};

export type Notice = {
  id: string;
  title: string;
  category: string;
  date: string;
  important: boolean;
  attachmentUrl: string | null;
  placeholder?: boolean;
};

export const ACHIEVEMENT_CATEGORIES = ["academic", "sports", "olympiad", "competition", "cultural", "institutional"] as const;
export type AchievementCategory = (typeof ACHIEVEMENT_CATEGORIES)[number];
export const ACHIEVEMENT_LABELS: Record<AchievementCategory, string> = {
  academic: "Academic",
  sports: "Sports",
  olympiad: "Olympiads",
  competition: "Competitions",
  cultural: "Cultural",
  institutional: "Awards & Recognition",
};

export type Achievement = {
  id: string;
  title: string;
  studentName: string;
  category: AchievementCategory;
  level: string;
  year: string;
  description: string;
  placeholder?: boolean;
};

export type Testimonial = { id: string; quote: string; name: string; relation: string; placeholder?: boolean };

export type GalleryImage = { id: string; src: string | null; caption: string; aspect?: "portrait" | "landscape" | "square" };
export type GalleryAlbum = {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  date: string | null;
  images: GalleryImage[];
  placeholder?: boolean;
};

export const DOCUMENT_CATEGORIES = ["admissions", "calendar", "syllabus", "disclosure", "policy", "forms", "publications"] as const;
export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number];
export const DOCUMENT_LABELS: Record<DocumentCategory, string> = {
  admissions: "Prospectus & Admissions",
  calendar: "Academic Calendar",
  syllabus: "Syllabus",
  disclosure: "Mandatory Disclosures",
  policy: "School Policies",
  forms: "Forms",
  publications: "Publications & Notices",
};
export type DocumentItem = { id: string; title: string; category: DocumentCategory; fileUrl: string | null; date: string | null };

export type FacultyMember = {
  id: string;
  slug: string;
  name: string;
  designation: string;
  department: string;
  qualifications: string;
  experience?: string | null;
  photo: string | null;
  bio?: string | null;
  placeholder?: boolean;
};

export type SubmitResult =
  | { ok: true; reference?: string; message: string }
  | { ok: false; code: "not_configured" | "validation" | "server"; message: string; fieldErrors?: Record<string, string> };

export const NEWS_LABELS: Record<NewsCategory, string> = { news: "News", announcements: "Announcements", competitions: "Competitions", events: "Events" };
export const newsCategoryLabel = (c: NewsCategory) => NEWS_LABELS[c] ?? c;

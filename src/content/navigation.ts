import { about } from "./about";
import { academics } from "./academics";
import { admissions } from "./admissions";
import { campus } from "./campus";
import { beyond, studentLife } from "./beyond";
import type { Section } from "./types";

export const sections: Section[] = [about, academics, admissions, campus, beyond, studentLife];
export const getSection = (slug: string) => sections.find((s) => s.slug === slug);

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = {
  label: string;
  href: string;
  /** Mega-menu columns */
  groups?: { title: string; links: NavLink[] }[];
  feature?: { title: string; text: string; href: string; cta: string; photo: string };
};

const linksFor = (s: Section, slugs?: string[]): NavLink[] =>
  s.pages
    .filter((p) => !slugs || slugs.includes(p.slug))
    .sort((a, b) => (slugs ? slugs.indexOf(a.slug) - slugs.indexOf(b.slug) : 0))
    .map((p) => ({ label: p.navTitle ?? p.title, href: `/${s.slug}/${p.slug}` }));

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Admissions",
    href: "/admissions",
    groups: [
      { title: "Applying", links: [{ label: "Admission Overview", href: "/admissions" }, ...linksFor(admissions, ["procedure", "eligibility", "important-dates", "documents", "guidelines"])] },
      { title: "Online", links: linksFor(admissions, ["apply", "enquiry", "status", "faq", "fee-structure", "prospectus"]) },
    ],
    feature: { title: "Admissions [ACADEMIC YEAR]", text: "Begin with an enquiry — our admissions team will guide you through each step.", href: "/admissions/enquiry", cta: "Make an enquiry", photo: "Families on a campus tour" },
  },
  {
    label: "News & Events",
    href: "/news",
    groups: [
      {
        title: "Stay informed",
        links: [
          { label: "Latest News", href: "/news", description: "Stories from across the school" },
        ],
      },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const utilityNav: NavLink[] = [
  { label: "Parent Portal", href: "/parent-portal" },
  { label: "Student Portal", href: "/student-portal" },
  { label: "Alumni", href: "/student-life/alumni" },
  { label: "Careers", href: "/careers" },
  { label: "Mandatory Disclosure", href: "/mandatory-disclosure" },
  { label: "Prospectus", href: "/admissions/prospectus" },
];

/** Every public route, used by the sitemap, the search index and the QA link crawler. */
export function allRoutes(): { href: string; title: string; description: string; section?: string }[] {
  const out: { href: string; title: string; description: string; section?: string }[] = [
    { href: "/", title: "Home", description: "Welcome to Dankuni Modern Bharati Institute." },
  ];
  for (const s of sections) {
    out.push({ href: `/${s.slug}`, title: s.title, description: s.description, section: s.title });
    for (const p of s.pages) out.push({ href: `/${s.slug}/${p.slug}`, title: p.title, description: p.description, section: s.title });
  }
  out.push(
    { href: "/news", title: "News & Events", description: "Latest news from the school.", section: "News & Events" },
    { href: "/news/calendar", title: "Event Calendar", description: "Academic calendar of holidays, examinations and events.", section: "News & Events" },
    { href: "/news/notices", title: "Notice Board", description: "School notices and circulars.", section: "News & Events" },
    { href: "/gallery", title: "Gallery", description: "Photographs from campus life and events.", section: "Gallery" },
    { href: "/contact", title: "Contact Us", description: "Contact details, map, directions and enquiry form.", section: "Contact" },
    { href: "/downloads", title: "Download Centre", description: "Prospectus, syllabus, calendar, policies and forms.", section: "Resources" },
    { href: "/mandatory-disclosure", title: "Mandatory Public Disclosure", description: "Statutory disclosure information.", section: "Resources" },
    { href: "/parent-portal", title: "Parent Portal", description: "Access the parent portal.", section: "Portals" },
    { href: "/student-portal", title: "Student Portal", description: "Access the student portal.", section: "Portals" },
    { href: "/careers", title: "Careers", description: "Teaching and staff opportunities.", section: "Careers" },
    { href: "/search", title: "Search", description: "Search the website.", section: "Search" },
    { href: "/privacy", title: "Privacy Policy", description: "How we handle personal information.", section: "Legal" },
    { href: "/terms", title: "Terms of Use", description: "Terms for using this website.", section: "Legal" },
  );
  return out;
}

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
    label: "About Us",
    href: "/about",
    groups: [
      { title: "Our School", links: [{ label: "Overview", href: "/about" }, ...linksFor(about, ["history", "vision-mission", "philosophy", "milestones"])] },
      { title: "People & Governance", links: linksFor(about, ["principals-message", "leadership", "management", "awards", "school-song"]) },
    ],
    feature: { title: "A message from the Principal", text: "How we think about children, learning and the years ahead.", href: "/about/principals-message", cta: "Read the message", photo: "Portrait of the Principal" },
  },
  {
    label: "Academics",
    href: "/academics",
    groups: [
      { title: "Stages", links: [{ label: "Academic Overview", href: "/academics" }, ...linksFor(academics, ["pre-primary", "primary", "middle-school", "secondary", "senior-secondary"])] },
      { title: "Teaching & Learning", links: linksFor(academics, ["curriculum", "methodology", "faculty", "examinations", "counselling"]) },
      { title: "Information", links: linksFor(academics, ["academic-calendar", "school-timings", "results", "resources"]) },
    ],
  },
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
    label: "Campus",
    href: "/campus",
    groups: [
      { title: "Learning Spaces", links: [{ label: "Campus Overview", href: "/campus" }, ...linksFor(campus, ["smart-classrooms", "science-labs", "computer-labs", "library", "auditorium", "art-music"])] },
      { title: "Care & Amenities", links: linksFor(campus, ["sports", "play-areas", "medical-room", "canteen", "transport", "safety", "facilities"]) },
    ],
  },
  {
    label: "Beyond Academics",
    href: "/beyond-academics",
    groups: [
      { title: "Sports", links: linksFor(beyond, ["sports-athletics", "football", "cricket", "basketball", "yoga", "martial-arts"]) },
      { title: "Arts", links: linksFor(beyond, ["music", "dance", "art-craft", "debate"]) },
      { title: "Clubs & Service", links: linksFor(beyond, ["robotics", "science-exhibitions", "clubs", "competitions", "community-service"]) },
    ],
  },
  {
    label: "Student Life",
    href: "/student-life",
    groups: [
      { title: "Everyday", links: [{ label: "Overview", href: "/student-life" }, ...linksFor(studentLife, ["daily-life", "houses", "leadership", "clubs-societies"])] },
      { title: "Occasions", links: linksFor(studentLife, ["annual-functions", "celebrations", "excursions", "publications", "achievements", "alumni"]) },
    ],
  },
  {
    label: "News & Events",
    href: "/news",
    groups: [
      {
        title: "Stay informed",
        links: [
          { label: "Latest News", href: "/news", description: "Stories from across the school" },
          { label: "Event Calendar", href: "/news/calendar", description: "Upcoming dates and events" },
          { label: "Notice Board", href: "/news/notices", description: "Circulars and announcements" },
          { label: "Download Centre", href: "/downloads", description: "Forms, syllabus and policies" },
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

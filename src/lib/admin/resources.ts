import { CONTENT, ADMISSIONS, type Role } from "./roles";
import { allRoutes } from "@/content/navigation";
import { ACHIEVEMENT_CATEGORIES, DOCUMENT_CATEGORIES, EVENT_CATEGORIES, NEWS_CATEGORIES } from "@/lib/types";

export type FieldType = "text" | "textarea" | "select" | "date" | "datetime" | "checkbox" | "number" | "image" | "file" | "slug" | "readonly" | "json";
export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  options?: readonly string[];
  required?: boolean;
  help?: string;
  bucket?: "media" | "documents";
  /** Only for display in lists/detail; never written by the form. */
  readOnly?: boolean;
};

export type Resource = {
  key: string;
  table: string;
  label: string;
  singular: string;
  group: "Content" | "Admissions" | "Media";
  roles: Role[];
  fields: FieldDef[];
  list: string[];
  order: { column: string; ascending: boolean };
  /** Submissions come from the public site; staff may only update status/notes. */
  submission?: boolean;
  /** Only super admins may delete. */
  restrictDelete?: boolean;
  publicPath?: (row: Record<string, any>) => string | null;
};

const published: FieldDef = { name: "published", label: "Published (visible on the website)", type: "checkbox" };

export const resources: Resource[] = [
  {
    key: "announcements", table: "announcements", label: "Announcements", singular: "Announcement", group: "Content", roles: CONTENT,
    fields: [
      { name: "text", label: "Announcement text", type: "text", required: true, help: "Shown in the bar at the top of every page. Keep under 120 characters." },
      { name: "href", label: "Link (optional)", type: "text", help: "A page on this site, e.g. /admissions" },
      { name: "priority", label: "Order", type: "number", help: "Lower numbers appear first." },
      { name: "active", label: "Active", type: "checkbox" },
    ],
    list: ["text", "priority", "active"], order: { column: "priority", ascending: true },
  },
  {
    key: "news", table: "news_articles", label: "News Articles", singular: "Article", group: "Content", roles: CONTENT,
    fields: [
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", required: true, help: "Lowercase letters, numbers and hyphens. Leave blank to generate from the headline." },
      { name: "category", label: "Category", type: "select", options: NEWS_CATEGORIES, required: true },
      { name: "published_at", label: "Publication date", type: "datetime", required: true },
      { name: "excerpt", label: "Short description", type: "textarea", required: true },
      { name: "body", label: "Article body", type: "textarea", help: "Separate paragraphs with a blank line.", required: true },
      { name: "image_url", label: "Featured image", type: "image", bucket: "media" },
      { name: "image_label", label: "Image description (alt text)", type: "text" },
      { name: "album_slug", label: "Linked gallery album (slug, optional)", type: "text" },
      { name: "featured", label: "Featured article", type: "checkbox" },
      { name: "status", label: "Status", type: "select", options: ["draft", "published"], required: true },
    ],
    list: ["title", "category", "status", "published_at"], order: { column: "published_at", ascending: false },
    publicPath: (r) => (r.status === "published" ? `/news/${r.slug}` : null),
  },
  {
    key: "events", table: "events", label: "Events & Calendar", singular: "Event", group: "Content", roles: CONTENT,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "category", label: "Type", type: "select", options: EVENT_CATEGORIES, required: true },
      { name: "starts_at", label: "Starts", type: "datetime", required: true },
      { name: "ends_at", label: "Ends (optional, for multi-day)", type: "datetime" },
      { name: "location", label: "Location", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      published,
    ],
    list: ["title", "category", "starts_at", "published"], order: { column: "starts_at", ascending: false },
  },
  {
    key: "notices", table: "notices", label: "Notice Board", singular: "Notice", group: "Content", roles: CONTENT,
    fields: [
      { name: "title", label: "Notice title", type: "text", required: true },
      { name: "category", label: "Category", type: "text", required: true, help: "e.g. Examinations, Accounts, Transport, General" },
      { name: "published_at", label: "Publication date", type: "datetime", required: true },
      { name: "important", label: "Mark as important", type: "checkbox" },
      { name: "attachment_url", label: "Attachment (PDF)", type: "file", bucket: "documents" },
      published,
    ],
    list: ["title", "category", "important", "published_at"], order: { column: "published_at", ascending: false },
  },
  {
    key: "gallery", table: "gallery_albums", label: "Gallery Albums", singular: "Album", group: "Media", roles: CONTENT,
    fields: [
      { name: "title", label: "Album title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", required: true },
      { name: "category", label: "Category", type: "select", options: ["Campus", "Classrooms", "Sports", "Annual Function", "Cultural Events", "Science Exhibitions", "School Celebrations", "Student Activities", "Educational Trips", "Achievements"], required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "event_date", label: "Event date", type: "date" },
      published,
    ],
    list: ["title", "category", "event_date", "published"], order: { column: "event_date", ascending: false },
    publicPath: (r) => (r.published ? `/gallery/${r.slug}` : null),
  },
  {
    key: "faculty", table: "faculty", label: "Faculty Profiles", singular: "Faculty member", group: "Content", roles: CONTENT,
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", required: true },
      { name: "designation", label: "Designation", type: "text", required: true },
      { name: "department", label: "Department", type: "text", required: true },
      { name: "qualifications", label: "Qualifications", type: "text" },
      { name: "experience", label: "Teaching experience", type: "text", help: "Only enter verified information." },
      { name: "bio", label: "Short profile", type: "textarea" },
      { name: "photo_url", label: "Photograph", type: "image", bucket: "media" },
      { name: "sort", label: "Display order", type: "number" },
      { ...published, help: "Publish only with the teacher’s approval." },
    ],
    list: ["name", "department", "designation", "published"], order: { column: "sort", ascending: true },
    publicPath: (r) => (r.published ? `/academics/faculty/${r.slug}` : null),
  },
  {
    key: "achievements", table: "achievements", label: "Achievements", singular: "Achievement", group: "Content", roles: CONTENT,
    fields: [
      { name: "title", label: "Achievement", type: "text", required: true },
      { name: "student_name", label: "Student / team / school", type: "text", required: true },
      { name: "category", label: "Category", type: "select", options: ACHIEVEMENT_CATEGORIES, required: true },
      { name: "level", label: "Level", type: "text", help: "e.g. District, State, National, International" },
      { name: "year", label: "Year", type: "text" },
      { name: "description", label: "Details", type: "textarea", help: "Record exactly as on the certificate or official result." },
      { ...published, help: "Publish only verified achievements." },
    ],
    list: ["title", "student_name", "category", "year", "published"], order: { column: "year", ascending: false },
  },
  {
    key: "testimonials", table: "testimonials", label: "Testimonials", singular: "Testimonial", group: "Content", roles: CONTENT,
    fields: [
      { name: "quote", label: "Testimonial", type: "textarea", required: true },
      { name: "name", label: "Name", type: "text", required: true },
      { name: "relation", label: "Relation to school", type: "text", required: true, help: "e.g. Parent of a Class V student; Alumnus, Batch of 2015" },
      { name: "consent_confirmed", label: "Written consent to publish is on file", type: "checkbox", help: "Testimonials never appear publicly unless this is ticked." },
      published,
    ],
    list: ["name", "relation", "consent_confirmed", "published"], order: { column: "created_at", ascending: false },
  },
  {
    key: "documents", table: "documents", label: "Documents & Downloads", singular: "Document", group: "Media", roles: CONTENT,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "category", label: "Category", type: "select", options: DOCUMENT_CATEGORIES, required: true },
      { name: "file_url", label: "PDF file", type: "file", bucket: "documents", required: true },
      { name: "published_at", label: "Date", type: "date" },
      published,
    ],
    list: ["title", "category", "published_at", "published"], order: { column: "published_at", ascending: false },
  },
  {
    key: "pages", table: "pages", label: "Page Content", singular: "Page update", group: "Content", roles: CONTENT,
    fields: [
      { name: "path", label: "Page", type: "select", options: allRoutes().map((r) => r.href).filter((h) => h !== "/" && h !== "/search"), required: true, help: "The introduction and text below appear at the top of the chosen page, above its standard content." },
      { name: "lede", label: "Introduction (replaces the page’s intro line)", type: "textarea" },
      { name: "body", label: "Additional text", type: "textarea", help: "Separate paragraphs with a blank line." },
      published,
    ],
    list: ["path", "published", "updated_at"], order: { column: "updated_at", ascending: false },
    publicPath: (r) => (r.published ? r.path : null),
  },
  {
    key: "programmes", table: "academic_programmes", label: "Academic Programmes", singular: "Programme", group: "Content", roles: CONTENT,
    fields: [
      { name: "stage", label: "Stage", type: "select", options: ["Pre-Primary", "Primary", "Middle School", "Secondary", "Senior Secondary"], required: true },
      { name: "title", label: "Programme title", type: "text", required: true },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "sort", label: "Display order", type: "number" },
      published,
    ],
    list: ["title", "stage", "published"], order: { column: "sort", ascending: true },
  },
  {
    key: "enquiries", table: "admission_enquiries", label: "Admission Enquiries", singular: "Enquiry", group: "Admissions", roles: ADMISSIONS, submission: true, restrictDelete: true,
    fields: [
      { name: "reference", label: "Reference", type: "readonly", readOnly: true },
      { name: "created_at", label: "Received", type: "readonly", readOnly: true },
      { name: "parent_name", label: "Parent / guardian", type: "readonly", readOnly: true },
      { name: "email", label: "Email", type: "readonly", readOnly: true },
      { name: "phone", label: "Phone", type: "readonly", readOnly: true },
      { name: "child_name", label: "Child", type: "readonly", readOnly: true },
      { name: "grade", label: "Class sought", type: "readonly", readOnly: true },
      { name: "source", label: "Heard about us via", type: "readonly", readOnly: true },
      { name: "message", label: "Message", type: "readonly", readOnly: true },
      { name: "status", label: "Status", type: "select", options: ["new", "contacted", "visit_scheduled", "applied", "closed"], required: true },
      { name: "notes", label: "Internal notes", type: "textarea" },
    ],
    list: ["reference", "parent_name", "grade", "status", "created_at"], order: { column: "created_at", ascending: false },
  },
  {
    key: "applications", table: "applications", label: "Applications", singular: "Application", group: "Admissions", roles: ADMISSIONS, submission: true, restrictDelete: true,
    fields: [
      { name: "reference", label: "Reference", type: "readonly", readOnly: true },
      { name: "created_at", label: "Submitted", type: "readonly", readOnly: true },
      { name: "student_name", label: "Student", type: "readonly", readOnly: true },
      { name: "grade", label: "Class applied for", type: "readonly", readOnly: true },
      { name: "email", label: "Email", type: "readonly", readOnly: true },
      { name: "student", label: "Student information", type: "json", readOnly: true },
      { name: "parent", label: "Parent / guardian information", type: "json", readOnly: true },
      { name: "academic", label: "Academic background", type: "json", readOnly: true },
      { name: "contact", label: "Contact information", type: "json", readOnly: true },
      { name: "status", label: "Status", type: "select", options: ["submitted", "under_review", "interaction_scheduled", "offered", "waitlisted", "not_offered", "enrolled", "withdrawn"], required: true },
      { name: "notes", label: "Internal notes", type: "textarea" },
    ],
    list: ["reference", "student_name", "grade", "status", "created_at"], order: { column: "created_at", ascending: false },
  },
  {
    key: "messages", table: "contact_messages", label: "Messages", singular: "Message", group: "Admissions", roles: ADMISSIONS, submission: true, restrictDelete: true,
    fields: [
      { name: "reference", label: "Reference", type: "readonly", readOnly: true },
      { name: "created_at", label: "Received", type: "readonly", readOnly: true },
      { name: "kind", label: "Form", type: "readonly", readOnly: true },
      { name: "name", label: "Name", type: "readonly", readOnly: true },
      { name: "email", label: "Email", type: "readonly", readOnly: true },
      { name: "phone", label: "Phone", type: "readonly", readOnly: true },
      { name: "department", label: "Department", type: "readonly", readOnly: true },
      { name: "subject", label: "Subject", type: "readonly", readOnly: true },
      { name: "message", label: "Message", type: "readonly", readOnly: true },
      { name: "status", label: "Status", type: "select", options: ["new", "in_progress", "resolved"], required: true },
      { name: "notes", label: "Internal notes", type: "textarea" },
    ],
    list: ["reference", "kind", "name", "subject", "status", "created_at"], order: { column: "created_at", ascending: false },
  },
];

export const getResource = (key: string) => resources.find((r) => r.key === key);

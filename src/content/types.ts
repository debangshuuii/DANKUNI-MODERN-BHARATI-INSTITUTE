export type IconName =
  | "book" | "flask" | "cpu" | "library" | "theater" | "trophy" | "palette" | "music" | "users" | "compass"
  | "shield" | "bus" | "heart" | "utensils" | "tree" | "building" | "graduation" | "calendar" | "clock"
  | "file" | "star" | "lightbulb" | "globe" | "mic" | "bot" | "microscope" | "sprout" | "landmark"
  | "award" | "target" | "eye" | "feather" | "scale" | "puzzle" | "pen" | "monitor" | "dumbbell"
  | "handshake" | "map" | "camera" | "sparkles" | "brain" | "medal" | "flag" | "leaf" | "home" | "search";

export type Block =
  | { type: "prose"; heading?: string; paragraphs: string[] }
  | { type: "features"; heading: string; intro?: string; items: { title: string; text: string; icon?: IconName }[] }
  | { type: "facts"; heading: string; rows: [string, string][] }
  | { type: "list"; heading: string; items: string[]; columns?: 1 | 2 }
  | { type: "steps"; heading: string; items: { title: string; text: string }[] }
  | { type: "faq"; heading: string; items: { q: string; a: string }[] }
  | { type: "table"; heading: string; caption?: string; columns: string[]; rows: string[][] }
  | { type: "quote"; text: string; cite: string }
  | { type: "people"; heading: string; intro?: string; people: { name: string; role: string; note?: string }[] }
  | { type: "timeline"; heading: string; items: { year: string; title: string; text: string }[] }
  | { type: "callout"; title: string; text: string; href: string; cta: string }
  | {
      type: "component";
      name:
        | "principal-message"
        | "faculty"
        | "calendar"
        | "achievements"
        | "application-form"
        | "enquiry-form"
        | "status-checker"
        | "documents"
        | "contact"
        | "houses"
        | "notices"
        | "alumni-form"
        | "career-form";
      props?: Record<string, string>;
    };

export type PageContent = {
  slug: string;
  title: string;
  /** Short label used in menus when different from title */
  navTitle?: string;
  eyebrow?: string;
  lede: string;
  /** SEO meta description */
  description: string;
  icon: IconName;
  /** Label for the photograph slot — tells the editor what image belongs here */
  photo: string;
  blocks: Block[];
};

export type Section = {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  lede: string;
  description: string;
  photo: string;
  /** Rendered on the section index (overview) page before the page grid */
  overview: Block[];
  pages: PageContent[];
};

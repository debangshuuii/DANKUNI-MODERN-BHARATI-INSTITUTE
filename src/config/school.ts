/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL SCHOOL CONFIGURATION
 *  Every institutional fact displayed on the website is read from this file
 *  (or from the CMS once Supabase is connected).
 *
 *  Convention: any value wrapped in [SQUARE BRACKETS] is an editable placeholder.
 *  Placeholders are rendered with a subtle dashed underline so they are easy to
 *  spot during content review. Replace them with verified information only.
 *  Never enter statistics, affiliations or achievements that cannot be verified.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const school = {
  name: "Dankuni Modern Bharati Institute",
  shortName: "DMBI",
  tagline: "Where Curiosity Becomes Capability",
  location: { city: "Dankuni", state: "West Bengal", country: "India" },
  established: "2008",
  board: "WBCHSE & WBBSE",
  affiliationNumber: "[AFFILIATION NUMBER]",
  schoolCode: "[SCHOOL CODE]",
  type: "Co-Educational",
  grades: "KG TO GRADE XII",
  academicYear: "[ACADEMIC YEAR, e.g. 2027–28]",

  principal: {
    name: "Bhawana Rai",
    designation: "Principal",
    qualifications: "[QUALIFICATIONS]",
    /** Path inside /public, e.g. "/images/principal.jpg". Leave null to show a placeholder. */
    portrait: "/images/principal.jpg" as string | null,
  },

  contact: {
    email: "dmbi9883108399@gmail.com",
    admissionsEmail: "[ADMISSIONS EMAIL]",
    phone: "9883108399",
    admissionsPhone: "[ADMISSIONS NUMBER]",
    whatsapp: "[WHATSAPP NUMBER]",
    address: {
      line1: "Ward No 9 North Subhash Pally, Near Shani Mandir",
      line2: "Subhash Pally, Monoharpur",
      city: "Dankuni",
      state: "West Bengal",
      pincode: "712311",
    },
    /** Full Google Maps embed URL (Share → Embed a map → copy the src). Leave empty to show a placeholder panel. */
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14724.319230613955!2d88.29276900716141!3d22.68807279068325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f88372f5e3de3d%3A0x6417863ca6322e54!2sDankuni%20Modern%20Bharati%20Institute!5e0!3m2!1sen!2sin!4v1796738786944!5m2!1sen!2sin",
    /** Google Maps directions link for the "Get directions" button. */
    mapDirectionsUrl: "https://maps.app.goo.gl/XEv4XMoFXByfdR3n8",
    officeHours: [
      { days: "Monday – Friday", hours: "10:00 AM – 5:00 PM" },
      { days: "Saturday", hours: "10:00 AM – 1:00 PM" },
      { days: "Sunday & holidays", hours: "Closed" },
    ],
    departments: [
      { name: "Admissions Office", email: "[ADMISSIONS EMAIL]", phone: "[ADMISSIONS NUMBER]" },
      { name: "Principal's Office", email: "[PRINCIPAL OFFICE EMAIL]", phone: "[PRINCIPAL OFFICE NUMBER]" },
      { name: "Accounts & Fees", email: "[ACCOUNTS EMAIL]", phone: "[ACCOUNTS NUMBER]" },
      { name: "Transport Desk", email: "[TRANSPORT EMAIL]", phone: "[TRANSPORT NUMBER]" },
      { name: "Examinations Cell", email: "[EXAMINATIONS EMAIL]", phone: "[EXAMINATIONS NUMBER]" },
      { name: "Human Resources (Careers)", email: "[HR EMAIL]", phone: "[HR NUMBER]" },
    ],
  },

  /** Leave a URL empty to hide that channel everywhere on the site. */
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
    linkedin: "",
    x: "",
  },

  /** External portal URLs (ERP / LMS). Leave empty to show the portal information page only. */
  portals: {
    parent: "",
    student: "",
  },

  brand: {
    /** Logo path inside /public (SVG preferred). Leave null to use the generated monogram crest. */
    logo: "/images/logo.png" as string | null,
    /** Monogram letters used by the generated crest until a logo is supplied. */
    monogram: "S",
    /** Hex colours. Change these to the school's official palette — the whole site adapts. */
    primary: "#14253F", // deep navy
    primaryDeep: "#0B1729",
    secondary: "#B39062", // muted champagne gold
    ivory: "#F7F3EB",
    ink: "#1E2229",
  },

  /**
   * "School at a glance" statistics. Each value is null until verified data is supplied.
   * When null, the homepage shows a placeholder instead of a number (counters never animate fake values).
   */
  stats: [
    { label: "Years of education", value: null as number | null, suffix: "+", note: "Since 2008" },
    { label: "Students enrolled", value: null as number | null, suffix: "", note: "[CURRENT ACADEMIC YEAR]" },
    { label: "Qualified educators", value: null as number | null, suffix: "", note: "Teaching faculty" },
    { label: "Academic stages", value: null as number | null, suffix: "", note: "Pre-primary to senior secondary" },
    { label: "Campus facilities", value: null as number | null, suffix: "", note: "Laboratories, library, sports" },
  ],

  /** Senior-secondary streams offered — edit to match the school. */
  streams: ["[SCIENCE]", "[COMMERCE]", "[HUMANITIES]"],

  /** Houses for the house system. */
  houses: [
    { name: "[HOUSE ONE]", colour: "#7A2E2E", value: "[HOUSE VALUE]" },
    { name: "[HOUSE TWO]", colour: "#1F4D3A", value: "[HOUSE VALUE]" },
    { name: "[HOUSE THREE]", colour: "#1E3A6B", value: "[HOUSE VALUE]" },
    { name: "[HOUSE FOUR]", colour: "#8A6A1F", value: "[HOUSE VALUE]" },
  ],
} as const;

export type School = typeof school;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const fullAddress = () => {
  const a = school.contact.address;
  return [a.line1, a.line2, `${a.city}, ${a.state} ${a.pincode}`].filter(Boolean).join(", ");
};

export const isPlaceholder = (value: string | null | undefined) =>
  !value || /^\[.*\]$/.test(value.trim());

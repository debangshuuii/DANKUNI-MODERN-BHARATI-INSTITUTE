/**
 * Local fallback content used ONLY when Supabase is not connected.
 * Every entry is flagged `placeholder: true` and rendered with a visible "Sample" badge,
 * so no sample can be mistaken for real school news, results or testimonials.
 * Once Supabase is configured, all of this is replaced by live CMS data.
 */
import type {
  Announcement, NewsArticle, SchoolEvent, Notice, Achievement, Testimonial, GalleryAlbum, DocumentItem, FacultyMember,
} from "@/lib/types";

export const seedAnnouncements: Announcement[] = [
  { id: "a1", text: "Admissions for [ACADEMIC YEAR] — registration details to be announced", href: "/admissions", priority: 1, placeholder: true },
  { id: "a2", text: "[EXAMINATION UPDATE — e.g. half-yearly examination schedule published]", href: "/news/notices", priority: 2, placeholder: true },
  { id: "a3", text: "[UPCOMING EVENT — e.g. Annual Function on DATE]", href: "/news/calendar", priority: 3, placeholder: true },
];

const iso = (offsetDays: number) => {
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString();
};

const body = (kind: string) => [
  `[OPENING PARAGRAPH — Summarise the ${kind}: what happened, when and who took part.]`,
  "[DETAIL — Describe the most interesting moments, the work students did and what they learned. Quote a teacher or student only with their consent.]",
  "[CLOSING — Thank those involved and mention what comes next.]",
];

export const seedNews: NewsArticle[] = [
  { id: "n1", slug: "sample-science-exhibition", title: "[Headline: Annual Science Exhibition]", category: "events", date: iso(-3), excerpt: "[Short description of the exhibition — themes, participating classes and highlights.]", body: body("science exhibition"), image: null, imageLabel: "Students presenting projects at the science exhibition", featured: true, placeholder: true },
  { id: "n2", slug: "sample-admissions-announcement", title: "[Headline: Admissions open for ACADEMIC YEAR]", category: "announcements", date: iso(-6), excerpt: "[Short description — classes open for admission, key dates and how to apply.]", body: body("admissions announcement"), image: null, imageLabel: "School entrance with admissions banner", featured: false, placeholder: true },
  { id: "n3", slug: "sample-inter-school-debate", title: "[Headline: Inter-school debate competition]", category: "competitions", date: iso(-11), excerpt: "[Short description — the motion, participating schools and verified results.]", body: body("competition"), image: null, imageLabel: "Debaters on stage in the auditorium", featured: false, placeholder: true },
  { id: "n4", slug: "sample-sports-day", title: "[Headline: Annual Sports Day]", category: "events", date: iso(-18), excerpt: "[Short description — events held, house results and chief guest.]", body: body("sports day"), image: null, imageLabel: "Students racing on the athletics track", featured: false, placeholder: true },
  { id: "n5", slug: "sample-community-drive", title: "[Headline: Community service initiative]", category: "news", date: iso(-25), excerpt: "[Short description — the initiative, partner organisation and student contribution.]", body: body("community initiative"), image: null, imageLabel: "Students volunteering at a community drive", featured: false, placeholder: true },
  { id: "n6", slug: "sample-olympiad-results", title: "[Headline: Olympiad participation]", category: "competitions", date: iso(-32), excerpt: "[Short description — Olympiad name, number of participants and verified results.]", body: body("Olympiad"), image: null, imageLabel: "Students writing an Olympiad paper", featured: false, placeholder: true },
];

export const seedEvents: SchoolEvent[] = [
  { id: "e1", title: "[Sample] Parent–Teacher Meeting", date: iso(4), category: "ptm", location: "Respective classrooms", placeholder: true },
  { id: "e2", title: "[Sample] Unit Test begins", date: iso(9), endDate: iso(13), category: "exam", placeholder: true },
  { id: "e3", title: "[Sample] Public holiday", date: iso(15), category: "holiday", placeholder: true },
  { id: "e4", title: "[Sample] Inter-house Quiz", date: iso(19), category: "event", location: "Auditorium", placeholder: true },
  { id: "e5", title: "[Sample] Term ends", date: iso(26), category: "academic", placeholder: true },
  { id: "e6", title: "[Sample] Annual Function rehearsal", date: iso(33), category: "event", location: "Auditorium", placeholder: true },
];

export const seedNotices: Notice[] = [
  { id: "t1", title: "[Sample notice — Examination schedule]", category: "Examinations", date: iso(-1), important: true, attachmentUrl: null, placeholder: true },
  { id: "t2", title: "[Sample notice — Fee payment reminder]", category: "Accounts", date: iso(-4), important: false, attachmentUrl: null, placeholder: true },
  { id: "t3", title: "[Sample notice — Holiday announcement]", category: "General", date: iso(-7), important: false, attachmentUrl: null, placeholder: true },
  { id: "t4", title: "[Sample notice — Transport route change]", category: "Transport", date: iso(-10), important: false, attachmentUrl: null, placeholder: true },
];

export const seedAchievements: Achievement[] = [
  { id: "c1", title: "[Verified academic achievement]", studentName: "[STUDENT NAME]", category: "academic", level: "[LEVEL]", year: "[YEAR]", description: "[Describe the achievement exactly as recorded on the certificate or official result.]", placeholder: true },
  { id: "c2", title: "[Verified sports achievement]", studentName: "[STUDENT / TEAM NAME]", category: "sports", level: "[DISTRICT / STATE / NATIONAL]", year: "[YEAR]", description: "[Tournament, event and position.]", placeholder: true },
  { id: "c3", title: "[Olympiad result]", studentName: "[STUDENT NAME]", category: "olympiad", level: "[LEVEL]", year: "[YEAR]", description: "[Olympiad name, organiser and rank or award.]", placeholder: true },
  { id: "c4", title: "[Competition result]", studentName: "[STUDENT / TEAM NAME]", category: "competition", level: "[LEVEL]", year: "[YEAR]", description: "[Competition name and result.]", placeholder: true },
  { id: "c5", title: "[Cultural achievement]", studentName: "[STUDENT NAME]", category: "cultural", level: "[LEVEL]", year: "[YEAR]", description: "[Event, discipline and recognition.]", placeholder: true },
  { id: "c6", title: "[Institutional award]", studentName: "Dankuni Modern Bharati Institute", category: "institutional", level: "[AWARDING BODY]", year: "[YEAR]", description: "[Name of the award and the awarding organisation.]", placeholder: true },
];

export const seedTestimonials: Testimonial[] = [
  { id: "s1", quote: "[Verified parent testimonial — publish only with the parent’s written consent.]", name: "[PARENT NAME]", relation: "Parent of a Class [X] student", placeholder: true },
  { id: "s2", quote: "[Verified alumni testimonial — publish only with the alumnus’s written consent.]", name: "[ALUMNUS NAME]", relation: "Alumnus, Batch of [YEAR]", placeholder: true },
  { id: "s3", quote: "[Verified student testimonial — publish only with student and parent consent.]", name: "[STUDENT NAME]", relation: "Student, Class [X]", placeholder: true },
];

const albumDefs: [string, string, string, string[]][] = [
  ["campus", "Campus", "The buildings, courtyards and grounds of the school.", ["Main academic building", "Central courtyard", "Entrance gate", "Walkway between blocks", "Garden and green spaces", "Campus at dusk"]],
  ["classrooms", "Classrooms", "Everyday learning in our classrooms.", ["Primary classroom", "Group work in progress", "Smart classroom lesson", "Reading corner", "Senior classroom", "Student presentation"]],
  ["sports", "Sports", "Training, matches and Sports Day.", ["Football practice", "Basketball match", "Athletics sprint", "Cricket nets", "Yoga session", "Sports Day march past"]],
  ["annual-function", "Annual Function", "The school’s annual celebration on stage.", ["Opening performance", "Choir on stage", "Dance production", "Drama scene", "Prize distribution", "Finale"]],
  ["cultural-events", "Cultural Events", "Festivals and cultural programmes.", ["Festival celebration", "Traditional dance", "Rangoli competition", "Music recital", "Independence Day", "Republic Day"]],
  ["science-exhibitions", "Science Exhibitions", "Projects and models from the science exhibition.", ["Working model", "Chemistry demonstration", "Robotics display", "Judges at a stall", "Biology project", "Team presentation"]],
  ["celebrations", "School Celebrations", "Founders’ Day, Teachers’ Day and more.", ["Founders’ Day assembly", "Teachers’ Day", "Children’s Day", "Investiture ceremony", "Graduation", "House celebration"]],
  ["student-activities", "Student Activities", "Clubs, workshops and everyday activities.", ["Art club", "Eco club planting", "Debate practice", "Quiz club", "Photography walk", "Coding workshop"]],
  ["educational-trips", "Educational Trips", "Learning beyond the campus.", ["Museum visit", "Science centre", "Heritage walk", "Nature trail", "Industry visit", "Planetarium"]],
  ["achievements", "Achievements", "Moments of recognition.", ["Trophy presentation", "Certificate ceremony", "Team with medals", "Olympiad awardees", "Inter-school winners", "Award ceremony"]],
];

export const seedAlbums: GalleryAlbum[] = albumDefs.map(([slug, title, description, labels], i) => ({
  id: `g${i}`,
  slug,
  title,
  category: title,
  description,
  date: null,
  placeholder: true,
  images: labels.map((label, j) => ({ id: `${slug}-${j}`, src: null, caption: label, aspect: (["portrait", "landscape", "square", "landscape", "portrait", "landscape"] as const)[(j + i) % 6] })),
}));

export const seedDocuments: DocumentItem[] = [
  { id: "d1", title: "School Prospectus [ACADEMIC YEAR]", category: "admissions", fileUrl: null, date: null },
  { id: "d2", title: "Admission Guidelines [ACADEMIC YEAR]", category: "admissions", fileUrl: null, date: null },
  { id: "d3", title: "Fee Structure [ACADEMIC YEAR]", category: "admissions", fileUrl: null, date: null },
  { id: "d4", title: "Academic Calendar [ACADEMIC YEAR]", category: "calendar", fileUrl: null, date: null },
  { id: "d5", title: "Syllabus — Primary (Classes I–V)", category: "syllabus", fileUrl: null, date: null },
  { id: "d6", title: "Syllabus — Middle (Classes VI–VIII)", category: "syllabus", fileUrl: null, date: null },
  { id: "d7", title: "Syllabus — Secondary (Classes IX–X)", category: "syllabus", fileUrl: null, date: null },
  { id: "d8", title: "Syllabus — Senior Secondary (Classes XI–XII)", category: "syllabus", fileUrl: null, date: null },
  { id: "d9", title: "Mandatory Public Disclosure", category: "disclosure", fileUrl: null, date: null },
  { id: "d10", title: "Affiliation Letter", category: "disclosure", fileUrl: null, date: null },
  { id: "d11", title: "Fire Safety Certificate", category: "disclosure", fileUrl: null, date: null },
  { id: "d12", title: "Child Protection Policy", category: "policy", fileUrl: null, date: null },
  { id: "d13", title: "Anti-Bullying Policy", category: "policy", fileUrl: null, date: null },
  { id: "d14", title: "Transport Request Form", category: "forms", fileUrl: null, date: null },
  { id: "d15", title: "Leave Application Form", category: "forms", fileUrl: null, date: null },
  { id: "d16", title: "School Magazine [YEAR]", category: "publications", fileUrl: null, date: null },
];

const departments = ["English", "Mathematics", "Science", "Social Science", "Languages", "Computer Science", "Physical Education", "Performing Arts"];
export const seedFaculty: FacultyMember[] = departments.map((dept, i) => ({
  id: `f${i}`,
  slug: `sample-teacher-${i + 1}`,
  name: "[TEACHER NAME]",
  designation: i === 0 ? "Head of Department" : "[DESIGNATION]",
  department: dept,
  qualifications: "[QUALIFICATIONS]",
  experience: "[YEARS — only if verified]",
  photo: null,
  bio: `[Short professional profile for a ${dept} teacher — subjects taught, areas of interest and responsibilities. Publish only with the teacher’s approval.]`,
  placeholder: true,
}));

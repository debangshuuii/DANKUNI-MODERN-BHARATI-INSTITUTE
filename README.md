# School Website — Next.js + Supabase

A complete, multi-page website for a school: about 115 public pages, an editorial homepage, working forms, a calendar, a gallery, site search and a secure admin dashboard.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · Lucide · Supabase (Postgres, Auth, Storage) · Zod

---

## 1. Quick start

```bash
npm install
cp .env.example .env.local    # leave Supabase keys blank to preview without a database
npm run dev                   # http://localhost:3000
npm run build && npm start    # production build
```

You can run the site **without Supabase**. In that mode:

- Content is read from local files. News, events, notices, achievements, testimonials, faculty and gallery items show only clearly labelled **"Sample — replace via admin"** entries.
- Forms still validate in the browser and on the server, but they never claim success. They tell the visitor that online submission isn't enabled yet and give the school's phone number and email.
- `/admin` explains how to connect the database.

## 2. Enter the school's information

| What | Where |
|---|---|
| Name, tagline, board, year founded, principal, contacts, address, social links, portal URLs, brand colours, statistics, houses | `src/config/school.ts` |
| Photographs | `src/config/photos.ts` (map each slot's label to a file in `/public/images`) |
| Logo | Put it at `/public/images/logo.svg` and set `brand.logo` in `school.ts` |
| Page copy (About, Academics, Admissions, Campus, Beyond Academics, Student Life) | `src/content/*.ts` |
| Navigation and mega-menus | `src/content/navigation.ts` |

**Placeholders.** Any text in `[SQUARE BRACKETS]` is a placeholder. On the site it shows with a dashed gold underline so reviewers can find it easily. Replace placeholders only with **verified** information. Never enter statistics, results, testimonials or achievements that the school can't back up.

**Statistics.** The "School at a glance" counters only animate once you enter a real number in `school.stats`. Until then they show "[Verified figure]".

**Brand colours.** Change `brand.primary`, `brand.secondary` and the rest in `school.ts`. The whole site re-themes automatically through CSS variables.

**Photographs.** Every image slot has a descriptive label, for example "Library reading room with tall shelves". Until a photo is supplied, the slot shows a designed stand-in with that label. To replace one, add the file to `/public/images` and map the label to it in `src/config/photos.ts`. Use only photographs the school owns or has a licence for.

## 3. Connect Supabase (database, login, file storage)

1. Create a Supabase project.
2. In the SQL editor, run **`supabase/schema.sql`**. It creates every table, the Row Level Security policies, the storage buckets and the storage policies.
3. Set the following in `.env.local` (and in your hosting provider):
   ```
   NEXT_PUBLIC_SITE_URL=https://www.yourschool.edu.in
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...     # server only — never expose
   ```
4. Under Supabase **Authentication → Users**, add the first staff user. Then promote that user to Super Admin:
   ```sql
   update public.profiles set role = 'super_admin', full_name = 'Your Name' where email = 'you@school.edu.in';
   ```
5. Sign in at **`/admin`**. Invite other staff from **Users & roles**.

### Roles

| Role | Access |
|---|---|
| Super Admin | Everything, including user management and deleting submissions |
| Administrator | All content, admissions records, contact settings |
| Editor | Website content: announcements, news, events, notices, gallery, faculty, achievements, testimonials, documents, page updates, programmes |
| Admissions Staff | Admission enquiries, applications, contact / alumni / careers messages |

Every admin page and server action checks the user's role on the server. The database enforces the same rules again through Row Level Security.

### Security model

- **Public visitors** can only *read published* rows. The anonymous key cannot write to any table.
- **Forms** go through Next.js route handlers (`src/app/api/*`). These validate input with Zod, check a honeypot field, rate-limit each IP address, and only then write to the database with the service-role key, on the server.
- **A reference number is shown only after the database confirms the insert.** If storing fails, the visitor sees "Not submitted". If any document uploads succeeded before the insert failed, those uploads are rolled back.
- **Application documents** go into a **private** bucket after their file contents are checked to confirm they really are PDF, JPG or PNG. Staff can open them only through signed links that expire after 5 minutes.
- **Testimonials** never appear on the public site unless an editor has ticked *consent confirmed*. The database policy enforces this too.
- `/admin` is marked `noindex`, is blocked in `robots.txt`, is protected by middleware, and checks the user's role on every page and action.

## 4. What's included

**Homepage:** announcement bar · sticky header with mega-menus · cinematic hero with parallax · introduction · statistics · academic excellence (tabbed) · campus carousel · beyond-the-classroom mosaic · principal's message · achievements (filterable) · news (filterable) · gallery with lightbox · admissions call-to-action · testimonials · footer with map.

**Sections:** About (9 pages) · Academics (14 pages plus faculty profiles) · Admissions (11 pages) · Campus & Facilities (13 pages) · Beyond Academics (15 pages) · Student Life (10 pages). Each section also has an overview page.

**Features:** global search (⌘/Ctrl + K, and `/search`) · academic calendar with month grid and type filters · notice board · download centre · masonry gallery with albums, full-screen lightbox and swipe · 6-step application form with document upload, review step and saved draft · admission enquiry · application status lookup · contact, alumni and careers forms · Mandatory Public Disclosure template · parent and student portal pages · privacy and terms templates.

**Admin (`/admin`):** dashboard (published articles, upcoming events, new enquiries, pending applications, recent activity) · full create, edit and delete for every content type · image and PDF uploads · gallery album image management · applications with signed document links · status workflows for enquiries, applications and messages · contact-information overrides · user invitations and roles · activity log.

**SEO and accessibility:** a unique title, meta description, canonical URL and Open Graph data on every page · `sitemap.xml` · `robots.txt` · EducationalOrganization and NewsArticle structured data · semantic landmarks · skip link · keyboard-operable menus, tabs, accordion and lightbox · visible focus styles · form fields with labels and announced errors · `prefers-reduced-motion` support.

## 5. Project structure

```
src/
  config/        school.ts (all institutional facts), photos.ts (image registry)
  content/       page copy per section, navigation, local sample data
  lib/           data layer, Supabase clients, validation, admin (roles, resources, actions)
  components/    layout, home sections, content blocks, features, forms, admin
  app/(site)/    public routes
  app/admin/     CMS routes
  app/api/       form and search endpoints
supabase/schema.sql
```

Content pages are built from typed **blocks** (`src/content/types.ts`): prose, features, facts, tables, steps, FAQ, timeline, people, callouts and live components. To add a page, add an entry to the right section file. Routing, navigation, the sitemap and search pick it up automatically. Editors can also add an updated introduction and text to any page from **Admin → Page Content** without touching code.

## 6. Before launch: checklist

- [ ] Replace every `[PLACEHOLDER]`. Search the codebase for `\[` to find them.
- [ ] Add licensed photographs to `config/photos.ts`.
- [ ] Add the Google Maps embed URL and the directions link.
- [ ] Remove or replace sample entries by publishing real content. Sample data disappears automatically once Supabase is connected.
- [ ] Have the school's legal adviser review the Privacy Policy and the Terms.
- [ ] Fill in the Mandatory Public Disclosure page and upload its documents.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- [ ] Configure Supabase Auth email templates and the SMTP sender.
- [ ] If you deploy to several server instances, swap the in-memory rate limiter in `src/lib/api.ts` for a shared store.

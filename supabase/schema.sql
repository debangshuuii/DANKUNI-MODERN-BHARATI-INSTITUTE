-- ═══════════════════════════════════════════════════════════════════════════
--  School website — Supabase schema, Row Level Security and storage policies
--  Run once in the Supabase SQL editor (or `supabase db push`).
--
--  Users: authentication accounts live in auth.users (managed by Supabase Auth).
--  public.profiles extends each account with a name and a role.
--
--  Access model
--    • Anonymous visitors: read PUBLISHED content only. They cannot insert anything
--      directly — public forms are processed by server route handlers that validate
--      input and write with the service-role key.
--    • Staff: access governed by role (super_admin, administrator, editor, admissions).
-- ═══════════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ─── Roles & profiles ──────────────────────────────────────────────────────
do $$ begin
  create type public.staff_role as enum ('super_admin', 'administrator', 'editor', 'admissions');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role public.staff_role,              -- null = account exists but has no access yet
  created_at timestamptz not null default now()
);

-- Create a profile automatically for every new auth user (no role by default).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Role helpers (security definer so they can read profiles under RLS).
create or replace function public.current_role_name() returns public.staff_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;
create or replace function public.has_role(roles public.staff_role[]) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select role = any(roles) from public.profiles where id = auth.uid()), false)
$$;

-- ─── Shared trigger: updated_at ────────────────────────────────────────────
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ─── Content tables ────────────────────────────────────────────────────────
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  text text not null check (char_length(text) <= 200),
  href text,
  priority int not null default 10,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  path text not null unique,          -- e.g. /academics/curriculum
  lede text,
  body text,                          -- paragraphs separated by blank lines
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  category text not null,
  description text,
  event_date date,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums(id) on delete cascade,
  src text not null,
  storage_path text,
  caption text,
  aspect text not null default 'landscape' check (aspect in ('landscape', 'portrait', 'square')),
  sort int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists gallery_images_album_idx on public.gallery_images(album_id, sort);

create table if not exists public.news_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  category text not null check (category in ('news', 'announcements', 'competitions', 'events')),
  published_at timestamptz not null default now(),
  excerpt text,
  body text,
  image_url text,
  image_label text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  album_slug text references public.gallery_albums(slug) on update cascade on delete set null,
  author_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists news_published_idx on public.news_articles(status, published_at desc);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  category text not null check (category in ('academic', 'exam', 'holiday', 'event', 'ptm')),
  location text,
  description text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or ends_at >= starts_at)
);
create index if not exists events_starts_idx on public.events(starts_at);

create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'General',
  published_at timestamptz not null default now(),
  important boolean not null default false,
  attachment_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.academic_programmes (
  id uuid primary key default gen_random_uuid(),
  stage text not null,
  title text not null,
  summary text,
  sort int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faculty (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  designation text not null,
  department text not null,
  qualifications text,
  experience text,
  bio text,
  photo_url text,
  sort int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  student_name text not null,
  category text not null check (category in ('academic', 'sports', 'olympiad', 'competition', 'cultural', 'institutional')),
  level text,
  year text,
  description text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  name text not null,
  relation text not null,
  consent_confirmed boolean not null default false,  -- must be true before it can appear publicly
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('admissions', 'calendar', 'syllabus', 'disclosure', 'policy', 'forms', 'publications')),
  file_url text,
  published_at date default current_date,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ─── Submissions (written only by the server with the service role) ────────
create table if not exists public.admission_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  parent_name text not null,
  email text not null,
  phone text not null,
  child_name text not null,
  grade text not null,
  source text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'visit_scheduled', 'applied', 'closed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  status text not null default 'submitted' check (status in ('submitted', 'under_review', 'interaction_scheduled', 'offered', 'waitlisted', 'not_offered', 'enrolled', 'withdrawn')),
  email text not null,
  grade text not null,
  student_name text not null,
  student jsonb not null,
  parent jsonb not null,
  academic jsonb not null,
  contact jsonb not null,
  documents jsonb not null default '{}'::jsonb,   -- storage paths in the private bucket
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists applications_lookup_idx on public.applications(reference, email);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  kind text not null check (kind in ('contact', 'alumni', 'careers')),
  name text not null,
  email text not null,
  phone text,
  department text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_log (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  actor_email text,
  action text not null,
  entity text not null,
  entity_id text,
  created_at timestamptz not null default now()
);

-- updated_at triggers
do $$
declare t text;
begin
  foreach t in array array['announcements','pages','gallery_albums','news_articles','events','notices','academic_programmes','faculty','achievements','testimonials','documents','admission_enquiries','applications','contact_messages']
  loop
    execute format('drop trigger if exists touch_%1$s on public.%1$s; create trigger touch_%1$s before update on public.%1$s for each row execute function public.touch_updated_at();', t);
  end loop;
end $$;

-- ═══ Row Level Security ════════════════════════════════════════════════════
alter table public.profiles enable row level security;
alter table public.announcements enable row level security;
alter table public.pages enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_images enable row level security;
alter table public.news_articles enable row level security;
alter table public.events enable row level security;
alter table public.notices enable row level security;
alter table public.academic_programmes enable row level security;
alter table public.faculty enable row level security;
alter table public.achievements enable row level security;
alter table public.testimonials enable row level security;
alter table public.documents enable row level security;
alter table public.site_settings enable row level security;
alter table public.admission_enquiries enable row level security;
alter table public.applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.activity_log enable row level security;

-- Profiles: users read their own; super admins manage all.
drop policy if exists "profiles self read" on public.profiles;
create policy "profiles self read" on public.profiles for select using (id = auth.uid() or public.has_role(array['super_admin']::public.staff_role[]));
drop policy if exists "profiles super admin write" on public.profiles;
create policy "profiles super admin write" on public.profiles for update using (public.has_role(array['super_admin']::public.staff_role[])) with check (public.has_role(array['super_admin']::public.staff_role[]));

-- Public read of published content + staff (editor and above) full management.
do $$
declare
  t text;
  pub text;
  content_roles text := 'array[''super_admin'',''administrator'',''editor'']::public.staff_role[]';
begin
  for t, pub in select * from (values
    ('announcements', 'active = true'),
    ('pages', 'published = true'),
    ('gallery_albums', 'published = true'),
    ('news_articles', 'status = ''published'' and published_at <= now()'),
    ('events', 'published = true'),
    ('notices', 'published = true'),
    ('academic_programmes', 'published = true'),
    ('faculty', 'published = true'),
    ('achievements', 'published = true'),
    ('testimonials', 'published = true and consent_confirmed = true'),
    ('documents', 'published = true')
  ) as v(t, pub)
  loop
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (%s)', t, pub);
    execute format('drop policy if exists "staff manage" on public.%I', t);
    execute format('create policy "staff manage" on public.%I for all using (public.has_role(%s)) with check (public.has_role(%s))', t, content_roles, content_roles);
  end loop;
end $$;

drop policy if exists "public read" on public.gallery_images;
create policy "public read" on public.gallery_images for select using (exists (select 1 from public.gallery_albums a where a.id = album_id and a.published));
drop policy if exists "staff manage" on public.gallery_images;
create policy "staff manage" on public.gallery_images for all
  using (public.has_role(array['super_admin','administrator','editor']::public.staff_role[]))
  with check (public.has_role(array['super_admin','administrator','editor']::public.staff_role[]));

drop policy if exists "public read contact" on public.site_settings;
create policy "public read contact" on public.site_settings for select using (key = 'contact');
drop policy if exists "admins manage" on public.site_settings;
create policy "admins manage" on public.site_settings for all
  using (public.has_role(array['super_admin','administrator']::public.staff_role[]))
  with check (public.has_role(array['super_admin','administrator']::public.staff_role[]));

-- Submissions: NO public access. Admissions staff and administrators read/update; only super admins delete.
do $$
declare t text;
begin
  foreach t in array array['admission_enquiries','applications','contact_messages']
  loop
    execute format('drop policy if exists "staff read" on public.%I', t);
    execute format('create policy "staff read" on public.%I for select using (public.has_role(array[''super_admin'',''administrator'',''admissions'']::public.staff_role[]))', t);
    execute format('drop policy if exists "staff update" on public.%I', t);
    execute format('create policy "staff update" on public.%I for update using (public.has_role(array[''super_admin'',''administrator'',''admissions'']::public.staff_role[])) with check (public.has_role(array[''super_admin'',''administrator'',''admissions'']::public.staff_role[]))', t);
    execute format('drop policy if exists "super delete" on public.%I', t);
    execute format('create policy "super delete" on public.%I for delete using (public.has_role(array[''super_admin'']::public.staff_role[]))', t);
  end loop;
end $$;

drop policy if exists "staff read log" on public.activity_log;
create policy "staff read log" on public.activity_log for select using (public.current_role_name() is not null);
drop policy if exists "staff write log" on public.activity_log;
create policy "staff write log" on public.activity_log for insert with check (actor_id = auth.uid() and public.current_role_name() is not null);

-- ═══ Storage ═══════════════════════════════════════════════════════════════
-- media: public images (news, faculty, gallery). documents: public PDFs (downloads, notices).
-- application-documents: PRIVATE — admissions staff only, via short-lived signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('media', 'media', true, 10485760, array['image/jpeg','image/png','image/webp','image/avif']),
  ('documents', 'documents', true, 20971520, array['application/pdf']),
  ('application-documents', 'application-documents', false, 5242880, array['application/pdf','image/jpeg','image/png'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media staff write" on storage.objects;
create policy "media staff write" on storage.objects for insert to authenticated
  with check (bucket_id in ('media', 'documents') and public.has_role(array['super_admin','administrator','editor']::public.staff_role[]));
drop policy if exists "media staff modify" on storage.objects;
create policy "media staff modify" on storage.objects for update to authenticated
  using (bucket_id in ('media', 'documents') and public.has_role(array['super_admin','administrator','editor']::public.staff_role[]));
drop policy if exists "media staff delete" on storage.objects;
create policy "media staff delete" on storage.objects for delete to authenticated
  using (bucket_id in ('media', 'documents') and public.has_role(array['super_admin','administrator','editor']::public.staff_role[]));
drop policy if exists "application docs staff read" on storage.objects;
create policy "application docs staff read" on storage.objects for select to authenticated
  using (bucket_id = 'application-documents' and public.has_role(array['super_admin','administrator','admissions']::public.staff_role[]));
-- No insert policy for application-documents: uploads happen server-side with the service role only.

-- ═══ Grants (RLS still enforces row-level access) ══════════════════════════
grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;

-- ═══ Bootstrap ═════════════════════════════════════════════════════════════
-- After creating your first user in Supabase Auth, promote it:
--   update public.profiles set role = 'super_admin', full_name = 'Your Name' where email = 'you@school.edu.in';

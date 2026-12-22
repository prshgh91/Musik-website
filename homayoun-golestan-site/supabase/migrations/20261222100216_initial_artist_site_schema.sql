-- Initial schema for the Homayoun Golestan artist website.
-- Public visitors can read published content and submit contact/course-interest forms.
-- Only users whose app_metadata.role is exactly 'admin' can manage site content.

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin';
$$;

grant execute on function public.is_site_admin() to anon, authenticated;

create table public.site_profile (
  id smallint primary key default 1 check (id = 1),
  display_name text not null default 'Homayoun Golestan',
  headline text,
  roles text[] not null default '{}',
  biography text,
  artist_statement text,
  portrait_path text,
  updated_at timestamptz not null default now()
);

create table public.social_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  sort_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.works (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  year integer check (year is null or year between 1000 and 2200),
  category text,
  description text,
  cover_path text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.work_media (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references public.works(id) on delete cascade,
  storage_path text not null,
  media_type text not null default 'image' check (media_type in ('image', 'video', 'audio', 'document')),
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.work_links (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references public.works(id) on delete cascade,
  label text not null,
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date,
  location text,
  category text,
  description text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  duration text,
  format text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.course_sessions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  session_title text not null,
  starts_at timestamptz,
  duration_minutes integer check (duration_minutes is null or duration_minutes > 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.course_interest_submissions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete set null,
  full_name text not null check (char_length(btrim(full_name)) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  message text check (message is null or char_length(message) <= 2000),
  status text not null default 'new' check (status in ('new', 'contacted', 'archived')),
  created_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  cover_path text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(btrim(full_name)) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  subject text check (subject is null or char_length(subject) <= 180),
  message text not null check (char_length(message) between 5 and 5000),
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

-- RLS is enabled on every application table.
alter table public.site_profile enable row level security;
alter table public.social_links enable row level security;
alter table public.works enable row level security;
alter table public.work_media enable row level security;
alter table public.work_links enable row level security;
alter table public.timeline_events enable row level security;
alter table public.courses enable row level security;
alter table public.course_modules enable row level security;
alter table public.course_sessions enable row level security;
alter table public.course_interest_submissions enable row level security;
alter table public.blog_posts enable row level security;
alter table public.contact_messages enable row level security;

-- Public read policies: only intentionally public profile/link records and published content.
create policy "Public can read artist profile" on public.site_profile
  for select to anon, authenticated using (true);
create policy "Public can read visible social links" on public.social_links
  for select to anon, authenticated using (is_visible = true);
create policy "Public can read published works" on public.works
  for select to anon, authenticated using (status = 'published');
create policy "Public can read media for published works" on public.work_media
  for select to anon, authenticated using (
    exists (select 1 from public.works w where w.id = work_id and w.status = 'published')
  );
create policy "Public can read links for published works" on public.work_links
  for select to anon, authenticated using (
    exists (select 1 from public.works w where w.id = work_id and w.status = 'published')
  );
create policy "Public can read published timeline" on public.timeline_events
  for select to anon, authenticated using (status = 'published');
create policy "Public can read published courses" on public.courses
  for select to anon, authenticated using (status = 'published');
create policy "Public can read modules of published courses" on public.course_modules
  for select to anon, authenticated using (
    exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
  );
create policy "Public can read sessions of published courses" on public.course_sessions
  for select to anon, authenticated using (
    exists (select 1 from public.courses c where c.id = course_id and c.status = 'published')
  );
create policy "Public can read published blog posts" on public.blog_posts
  for select to anon, authenticated using (status = 'published');

-- Public forms can insert only; visitors cannot read, update or delete submissions.
create policy "Visitors can submit course interest" on public.course_interest_submissions
  for insert to anon, authenticated
  with check (
    char_length(btrim(full_name)) between 1 and 120
    and char_length(email) between 3 and 254
    and (course_id is null or exists (
      select 1 from public.courses c where c.id = course_id and c.status = 'published'
    ))
  );
create policy "Visitors can send contact messages" on public.contact_messages
  for insert to anon, authenticated
  with check (
    char_length(btrim(full_name)) between 1 and 120
    and char_length(email) between 3 and 254
    and char_length(message) between 5 and 5000
  );

-- Admin CRUD policies. The role is kept in app_metadata, not user-editable user_metadata.
create policy "Admins manage artist profile" on public.site_profile
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage social links" on public.social_links
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage works" on public.works
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage work media" on public.work_media
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage work links" on public.work_links
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage timeline" on public.timeline_events
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage courses" on public.courses
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage course modules" on public.course_modules
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage course sessions" on public.course_sessions
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage course interest submissions" on public.course_interest_submissions
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage blog posts" on public.blog_posts
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());
create policy "Admins manage contact messages" on public.contact_messages
  for all to authenticated using (public.is_site_admin()) with check (public.is_site_admin());

-- A public bucket serves published artwork images. Upload, update and delete are admin-only.

insert into storage.buckets (id, name, public)
values ('artist-media', 'artist-media', true)
on conflict (id) do nothing;

create policy "Admins upload artist media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'artist-media' and public.is_site_admin());
create policy "Admins read artist media objects" on storage.objects
  for select to authenticated
  using (bucket_id = 'artist-media' and public.is_site_admin());
create policy "Admins update artist media" on storage.objects
  for update to authenticated
  using (bucket_id = 'artist-media' and public.is_site_admin())
  with check (bucket_id = 'artist-media' and public.is_site_admin());
create policy "Admins delete artist media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'artist-media' and public.is_site_admin());

-- Explicit Data API grants. RLS above remains the row-level authorization boundary.
grant select on public.site_profile, public.social_links, public.works, public.work_media,
  public.work_links, public.timeline_events, public.courses, public.course_modules,
  public.course_sessions, public.blog_posts to anon, authenticated;
grant insert on public.contact_messages, public.course_interest_submissions to anon, authenticated;
grant select, insert, update, delete on public.site_profile, public.social_links, public.works,
  public.work_media, public.work_links, public.timeline_events, public.courses, public.course_modules,
  public.course_sessions, public.course_interest_submissions, public.blog_posts, public.contact_messages
  to authenticated;

-- Seed only facts visible in the artist's supplied Instagram profile screenshot.
insert into public.site_profile (id, display_name, headline, roles)
values (1, 'Homayoun Golestan', 'Composer | Pianist | Music Instructor', array['Composer', 'Pianist', 'Music Instructor'])
on conflict (id) do nothing;

insert into public.social_links (label, url, sort_order, is_visible)
values ('Instagram', 'https://www.instagram.com/homayoungolestan/', 1, true);

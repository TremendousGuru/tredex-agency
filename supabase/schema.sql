-- Tredex Agency CMS schema
-- Run only in a dedicated Tredex Supabase project. Do not reuse the outreach or Ranger Bridge databases.

create table if not exists public.services (
 id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
 category text not null default 'service', short_description text not null default '', description text not null default '',
 deliverables jsonb not null default '[]'::jsonb, starting_price text, cover_image text, featured boolean not null default false,
 published boolean not null default false, sort_order integer not null default 0,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.gigs (
 id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
 category text not null default '', short_description text not null default '', description text not null default '',
 packages jsonb not null default '[]'::jsonb, faqs jsonb not null default '[]'::jsonb,
 cover_image text, gallery jsonb not null default '[]'::jsonb, tags text[] not null default '{}',
 featured boolean not null default false, published boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
 client_name text, service text not null default '', summary text not null default '', challenge text, approach text, outcome text,
 cover_image text, gallery jsonb not null default '[]'::jsonb, project_url text,
 featured boolean not null default false, published boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.ugc_samples (
 id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
 brand_name text, format text not null default 'video', description text not null default '', media_url text not null,
 thumbnail_url text, platform text, featured boolean not null default false, published boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.reviews (
 id uuid primary key default gen_random_uuid(), reviewer_name text not null, reviewer_role text,
 source text not null default 'Kawkib', source_url text, review_text text not null,
 rating smallint check (rating between 1 and 5), project_title text, verified boolean not null default false,
 published boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.blog_posts (
 id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique,
 excerpt text not null default '', body text not null default '', cover_image text, author text default 'Tredex Agency',
 published boolean not null default false, published_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.site_settings (
 key text primary key, value jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now()
);

alter table public.services enable row level security;
alter table public.gigs enable row level security;
alter table public.projects enable row level security;
alter table public.ugc_samples enable row level security;
alter table public.reviews enable row level security;
alter table public.blog_posts enable row level security;
alter table public.site_settings enable row level security;

-- Published content is readable publicly. Only an account whose server-managed app_metadata.role is admin can manage CMS content.
create policy "Public can read published services" on public.services for select to anon, authenticated using (published = true or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage services" on public.services for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Public can read published gigs" on public.gigs for select to anon, authenticated using (published = true or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage gigs" on public.gigs for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Public can read published projects" on public.projects for select to anon, authenticated using (published = true or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage projects" on public.projects for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Public can read published UGC" on public.ugc_samples for select to anon, authenticated using (published = true or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage UGC" on public.ugc_samples for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Public can read published reviews" on public.reviews for select to anon, authenticated using (published = true or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage reviews" on public.reviews for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Public can read published posts" on public.blog_posts for select to anon, authenticated using ((published = true and published_at <= now()) or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage posts" on public.blog_posts for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Public can read public settings" on public.site_settings for select to anon, authenticated using (key like 'public.%' or (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins manage settings" on public.site_settings for all to authenticated using ((auth.jwt()->'app_metadata'->>'role') = 'admin') with check ((auth.jwt()->'app_metadata'->>'role') = 'admin');

grant select on public.services, public.gigs, public.projects, public.ugc_samples, public.reviews, public.blog_posts, public.site_settings to anon, authenticated;
grant insert, update, delete on public.services, public.gigs, public.projects, public.ugc_samples, public.reviews, public.blog_posts, public.site_settings to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tredex-media', 'tredex-media', true, 52428800, array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm'])
on conflict (id) do update set public = true, file_size_limit = 52428800, allowed_mime_types = excluded.allowed_mime_types;
create policy "Public read Tredex media" on storage.objects for select to anon, authenticated using (bucket_id = 'tredex-media');
create policy "Admins upload Tredex media" on storage.objects for insert to authenticated with check (bucket_id = 'tredex-media' and (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins update Tredex media" on storage.objects for update to authenticated using (bucket_id = 'tredex-media' and (auth.jwt()->'app_metadata'->>'role') = 'admin') with check (bucket_id = 'tredex-media' and (auth.jwt()->'app_metadata'->>'role') = 'admin');
create policy "Admins delete Tredex media" on storage.objects for delete to authenticated using (bucket_id = 'tredex-media' and (auth.jwt()->'app_metadata'->>'role') = 'admin');

create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text,
  summary text not null,
  description text,
  goal text,
  status text not null default 'In Progress' check (status in ('Ready for Demo', 'In Progress', 'Archived')),
  version text,
  supervisor text not null,
  contributors text[] not null default '{}',
  tools text[] not null default '{}',
  updated date not null default current_date,
  diagram text,
  image text,
  "imageName" text,
  "modelNotes" text,
  "datasetNotes" text,
  links jsonb not null default '{}'::jsonb,
  accent text,
  visual text
);

alter table public.projects enable row level security;
grant select, insert, update, delete on public.projects to anon, authenticated;

-- These policies allow anyone with the public anon key to manage this community catalog.
-- Add Supabase Auth and restrict write policies before using this for sensitive/private data.
drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects" on public.projects for select to anon, authenticated using (true);
drop policy if exists "Public can insert projects" on public.projects;
create policy "Public can insert projects" on public.projects for insert to anon, authenticated with check (true);
drop policy if exists "Public can update projects" on public.projects;
create policy "Public can update projects" on public.projects for update to anon, authenticated using (true) with check (true);
drop policy if exists "Public can delete projects" on public.projects;
create policy "Public can delete projects" on public.projects for delete to anon, authenticated using (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 10485760, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view project images" on storage.objects;
create policy "Public can view project images" on storage.objects for select to anon, authenticated using (bucket_id = 'project-images');
drop policy if exists "Public can upload project images" on storage.objects;
create policy "Public can upload project images" on storage.objects for insert to anon, authenticated with check (bucket_id = 'project-images');

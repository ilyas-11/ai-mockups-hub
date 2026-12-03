-- Run this script in the Supabase SQL Editor. It contains no project credentials.
-- Public users can browse. Authenticated editors can create/update. Admins can delete/manage settings.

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

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'viewer' check (role in ('viewer', 'editor', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.club_settings (
  id integer primary key default 1 check (id = 1),
  club_name text not null default '',
  logo_url text not null default '/club-logo.svg',
  updated_at timestamptz not null default now()
);
insert into public.club_settings (id) values (1) on conflict (id) do nothing;

-- A security-definer helper avoids recursive RLS queries when policies inspect a user's role.
create or replace function public.current_app_role()
returns text
language sql stable security definer
set search_path = public, auth
as $$ select coalesce((select role from public.profiles where id = auth.uid()), 'viewer') $$;
revoke all on function public.current_app_role() from public;
grant execute on function public.current_app_role() to anon, authenticated;

-- New Auth users get the least-privileged profile automatically.
create or replace function public.create_viewer_profile()
returns trigger language plpgsql security definer
set search_path = public, auth
as $$
begin
  insert into public.profiles (id, email, role) values (new.id, new.email, 'viewer')
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile after insert on auth.users
for each row execute procedure public.create_viewer_profile();
insert into public.profiles (id, email, role)
select id, email, 'viewer' from auth.users
on conflict (id) do update set email = excluded.email;

alter table public.projects enable row level security;
alter table public.profiles enable row level security;
alter table public.club_settings enable row level security;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.club_settings to anon, authenticated;
grant insert, update on public.club_settings to authenticated;

-- Remove the permissive policies from the previous public-write setup.
drop policy if exists "Public can read projects" on public.projects;
drop policy if exists "Public can insert projects" on public.projects;
drop policy if exists "Public can update projects" on public.projects;
drop policy if exists "Public can delete projects" on public.projects;
drop policy if exists "Anyone can read projects" on public.projects;
drop policy if exists "Signed in editors can write projects" on public.projects;
drop policy if exists "Signed in editors can update projects" on public.projects;
drop policy if exists "Admins can delete projects" on public.projects;
create policy "Anyone can read projects" on public.projects for select to anon, authenticated using (true);
create policy "Signed in editors can write projects" on public.projects for insert to authenticated with check (public.current_app_role() in ('editor', 'admin'));
create policy "Signed in editors can update projects" on public.projects for update to authenticated using (public.current_app_role() in ('editor', 'admin')) with check (public.current_app_role() in ('editor', 'admin'));
create policy "Admins can delete projects" on public.projects for delete to authenticated using (public.current_app_role() = 'admin');

drop policy if exists "Users can read own profile or admins read all" on public.profiles;
drop policy if exists "Admins can update profiles" on public.profiles;
create policy "Users can read own profile or admins read all" on public.profiles for select to authenticated using (id = auth.uid() or public.current_app_role() = 'admin');
create policy "Admins can update profiles" on public.profiles for update to authenticated using (public.current_app_role() = 'admin') with check (public.current_app_role() = 'admin');

drop policy if exists "Anyone can read club settings" on public.club_settings;
drop policy if exists "Admins can manage club settings" on public.club_settings;
create policy "Anyone can read club settings" on public.club_settings for select to anon, authenticated using (true);
create policy "Admins can manage club settings" on public.club_settings for all to authenticated using (public.current_app_role() = 'admin') with check (public.current_app_role() = 'admin');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 10485760, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
alter table storage.objects enable row level security;
drop policy if exists "Public can view project images" on storage.objects;
drop policy if exists "Public can upload project images" on storage.objects;
drop policy if exists "Authenticated editors can upload project images" on storage.objects;
drop policy if exists "Authenticated editors can update project images" on storage.objects;
drop policy if exists "Admins can delete project images" on storage.objects;
create policy "Public can view project images" on storage.objects for select to anon, authenticated using (bucket_id = 'project-images');
create policy "Authenticated editors can upload project images" on storage.objects for insert to authenticated with check (bucket_id = 'project-images' and public.current_app_role() in ('editor', 'admin'));
create policy "Authenticated editors can update project images" on storage.objects for update to authenticated using (bucket_id = 'project-images' and public.current_app_role() in ('editor', 'admin')) with check (bucket_id = 'project-images' and public.current_app_role() in ('editor', 'admin'));
create policy "Admins can delete project images" on storage.objects for delete to authenticated using (bucket_id = 'project-images' and public.current_app_role() = 'admin');

-- Bootstrap the first administrator after creating/signing up their account:
-- update public.profiles set role = 'admin' where email = 'your-admin-email@example.com';

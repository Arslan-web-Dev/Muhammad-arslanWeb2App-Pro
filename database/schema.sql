create extension if not exists "uuid-ossp";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  source_type text not null check (source_type in ('url', 'github', 'zip')),
  source_url text not null,
  icon_path text,
  created_at timestamptz not null default now()
);

create table if not exists public.builds (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  type text not null check (type in ('APK', 'Desktop', 'Desktop + APK')),
  status text not null default 'pending' check (status in ('pending', 'building', 'success', 'failed')),
  logs text not null default '',
  download_url text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1))
  )
  on conflict (id) do update
  set email = excluded.email,
      name = excluded.name;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_builds_updated_at on public.builds;
create trigger set_builds_updated_at
before update on public.builds
for each row execute procedure public.set_updated_at();

alter table public.users enable row level security;
alter table public.projects enable row level security;
alter table public.builds enable row level security;

create policy "Users can view own profile"
on public.users
for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.users
for update
using (auth.uid() = id);

create policy "Users can insert own profile"
on public.users
for insert
with check (auth.uid() = id);

create policy "Users manage own projects"
on public.projects
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage builds for own projects"
on public.builds
for all
using (
  exists (
    select 1
    from public.projects
    where projects.id = builds.project_id
      and projects.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.projects
    where projects.id = builds.project_id
      and projects.user_id = auth.uid()
  )
);

insert into storage.buckets (id, name, public)
values
  ('apps', 'apps', false),
  ('builds', 'builds', false),
  ('icons', 'icons', false)
on conflict (id) do nothing;

create policy "Users can read own storage objects"
on storage.objects
for select
using (
  bucket_id in ('apps', 'builds', 'icons')
  and auth.uid()::text = (storage.foldername(name))[1]
);

create policy "Users can upload own storage objects"
on storage.objects
for insert
with check (
  bucket_id in ('apps', 'builds', 'icons')
  and auth.uid()::text = (storage.foldername(name))[1]
);

do $$
begin
  alter publication supabase_realtime add table public.builds;
exception
  when duplicate_object then null;
end $$;

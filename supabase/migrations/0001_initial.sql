-- Extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'viewer' check (role in ('admin','viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Memories
create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_url text,
  date date,
  category text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Timeline entries
create table if not exists public.timeline_entries (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  title text not null,
  description text not null default '',
  media_url text,
  media_type text check (media_type in ('image','video')),
  location text,
  notes text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Gallery items
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Personal notes
create table if not exists public.personal_notes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  date date,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Letters
create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Site settings
create table if not exists public.site_settings (
  key text primary key,
  value jsonb,
  updated_at timestamptz not null default now()
);

-- Indexes
create index if not exists memories_published_idx on public.memories (published, sort_order);
create index if not exists timeline_entries_date_idx on public.timeline_entries (date);
create index if not exists gallery_items_sort_idx on public.gallery_items (sort_order);
create index if not exists personal_notes_sort_idx on public.personal_notes (sort_order);

-- Updated_at trigger
create or replace function public.touch_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare t text;
begin
  for t in select unnest(array['profiles','memories','timeline_entries','gallery_items','personal_notes','letters']) loop
    execute format('drop trigger if exists %I_touch on public.%I', t, t);
    execute format('create trigger %I_touch before update on public.%I for each row execute function public.touch_updated_at()', t, t);
  end loop;
end $$;

-- RLS
alter table public.profiles enable row level security;
alter table public.memories enable row level security;
alter table public.timeline_entries enable row level security;
alter table public.gallery_items enable row level security;
alter table public.personal_notes enable row level security;
alter table public.letters enable row level security;
alter table public.site_settings enable row level security;

-- Helper: is admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Public read published
create policy "memories_public_read" on public.memories
  for select using (published = true);
create policy "timeline_public_read" on public.timeline_entries
  for select using (published = true);
create policy "gallery_public_read" on public.gallery_items
  for select using (published = true);
create policy "notes_public_read" on public.personal_notes
  for select using (published = true);
create policy "letters_public_read" on public.letters
  for select using (true);
create policy "settings_public_read" on public.site_settings
  for select using (true);

-- Admin full access
create policy "memories_admin_all" on public.memories
  for all using (public.is_admin()) with check (public.is_admin());
create policy "timeline_admin_all" on public.timeline_entries
  for all using (public.is_admin()) with check (public.is_admin());
create policy "gallery_admin_all" on public.gallery_items
  for all using (public.is_admin()) with check (public.is_admin());
create policy "notes_admin_all" on public.personal_notes
  for all using (public.is_admin()) with check (public.is_admin());
create policy "letters_admin_all" on public.letters
  for all using (public.is_admin()) with check (public.is_admin());
create policy "settings_admin_all" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());
create policy "profiles_admin_read" on public.profiles
  for select using (public.is_admin() or id = auth.uid());
create policy "profiles_admin_write" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'viewer')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Storage bucket (run separately in Supabase dashboard if needed)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "media_public_read" on storage.objects
  for select using (bucket_id = 'media');
create policy "media_admin_write" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());
create policy "media_admin_delete" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());

create table if not exists public.content (
  id text primary key,
  title text not null,
  original_title text,
  release_date date,
  poster_url text,
  backdrop_url text,
  description text,
  studio text not null,
  franchise text not null,
  cinematic_universe text not null,
  genres text[] not null default '{}',
  runtime integer,
  cast text[] not null default '{}',
  director text,
  trailer_url text,
  release_order integer,
  chronological_order integer,
  phase text,
  status text not null check (status in ('released', 'announced', 'upcoming', 'in_production')),
  rating numeric(3, 1),
  rating_source text,
  content_type text not null check (content_type in ('theatrical_movie', 'tv_movie', 'tv_series', 'special')),
  source text,
  updated_at timestamptz not null default now()
);

create index if not exists content_release_date_idx on public.content (release_date);
create index if not exists content_universe_idx on public.content (cinematic_universe);
alter table public.content enable row level security;

drop policy if exists "Content is readable by everyone" on public.content;
create policy "Content is readable by everyone"
  on public.content for select
  using (true);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  theme text not null default 'dark' check (theme in ('dark', 'light')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select
  using ((select auth.uid()) = id);
drop policy if exists "Users can create their own profile" on public.profiles;
create policy "Users can create their own profile"
  on public.profiles for insert
  with check ((select auth.uid()) = id);
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create table if not exists public.watchlist (
  user_id uuid not null references auth.users (id) on delete cascade,
  content_id text not null references public.content (id) on delete cascade,
  is_watched boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, content_id)
);

create index if not exists watchlist_user_created_idx on public.watchlist (user_id, created_at desc);
alter table public.watchlist enable row level security;
drop policy if exists "Users can read their own watchlist" on public.watchlist;
create policy "Users can read their own watchlist"
  on public.watchlist for select
  using ((select auth.uid()) = user_id);
drop policy if exists "Users can add to their own watchlist" on public.watchlist;
create policy "Users can add to their own watchlist"
  on public.watchlist for insert
  with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update their own watchlist" on public.watchlist;
create policy "Users can update their own watchlist"
  on public.watchlist for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete from their own watchlist" on public.watchlist;
create policy "Users can delete from their own watchlist"
  on public.watchlist for delete
  using ((select auth.uid()) = user_id);

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data ->> 'display_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.create_profile_for_new_user();

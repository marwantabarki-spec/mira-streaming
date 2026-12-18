-- MIRA Studio : schéma du catalogue et règles d'accès.
-- À exécuter une fois dans Supabase > SQL Editor.
-- Le bucket public diffuse les médias publiés. Ne téléverse que du contenu que tu peux diffuser.

create extension if not exists pgcrypto;

create table if not exists public.mira_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.mira_titles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'Film' check (kind in ('Film', 'Série')),
  genre text not null default 'Drame',
  release_year integer,
  duration text not null default '',
  description text not null default '',
  poster_url text,
  poster_path text,
  backdrop_url text,
  backdrop_path text,
  trailer_url text,
  trailer_path text,
  video_tracks jsonb not null default '[]'::jsonb,
  subtitles jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.mira_admins enable row level security;
alter table public.mira_titles enable row level security;

grant select on public.mira_admins to authenticated;
grant select on public.mira_titles to anon, authenticated;
grant insert, update, delete on public.mira_titles to authenticated;

drop policy if exists "MIRA admins can read their own access" on public.mira_admins;
create policy "MIRA admins can read their own access"
  on public.mira_admins for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Published MIRA titles are readable" on public.mira_titles;
create policy "Published MIRA titles are readable"
  on public.mira_titles for select to anon, authenticated
  using (
    is_published = true
    or exists (
      select 1 from public.mira_admins a
      where a.user_id = (select auth.uid())
    )
  );

drop policy if exists "MIRA admins manage titles" on public.mira_titles;
create policy "MIRA admins manage titles"
  on public.mira_titles for all to authenticated
  using (
    exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  )
  with check (
    exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  );

insert into storage.buckets (id, name, public)
values ('mira-media', 'mira-media', true)
on conflict (id) do nothing;

drop policy if exists "MIRA admins can inspect media objects" on storage.objects;
create policy "MIRA admins can inspect media objects"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'mira-media'
    and exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  );

drop policy if exists "MIRA admins can upload media" on storage.objects;
create policy "MIRA admins can upload media"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'mira-media'
    and exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  );

drop policy if exists "MIRA admins can update media" on storage.objects;
create policy "MIRA admins can update media"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'mira-media'
    and exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  )
  with check (
    bucket_id = 'mira-media'
    and exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  );

drop policy if exists "MIRA admins can delete media" on storage.objects;
create policy "MIRA admins can delete media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'mira-media'
    and exists (select 1 from public.mira_admins a where a.user_id = (select auth.uid()))
  );

-- Après la création de ton compte MIRA, remplace l’adresse et exécute ce bloc séparément
-- pour donner le rôle administrateur à TON compte uniquement.
--
-- insert into public.mira_admins (user_id)
-- select id from auth.users where lower(email) = lower('TON-EMAIL@EXEMPLE.COM')
-- on conflict (user_id) do nothing;

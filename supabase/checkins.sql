-- December guide: Sunday check-ins
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

create table if not exists public.checkins (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 80),
  week text not null check (char_length(week) <= 60),
  did text check (char_length(did) <= 2000),
  feel text check (char_length(feel) <= 20),
  proud text check (char_length(proud) <= 500)
);

alter table public.checkins enable row level security;

-- Members (not signed in) can send a check-in, but can never read any back.
drop policy if exists "Members can send check-ins" on public.checkins;
create policy "Members can send check-ins" on public.checkins
  for insert to anon, authenticated with check (true);

-- Only admins can read or delete check-ins.
drop policy if exists "Admins can read check-ins" on public.checkins;
create policy "Admins can read check-ins" on public.checkins
  for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Admins can delete check-ins" on public.checkins;
create policy "Admins can delete check-ins" on public.checkins
  for delete to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

grant insert on public.checkins to anon, authenticated;
grant select, delete on public.checkins to authenticated;

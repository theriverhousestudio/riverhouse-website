-- December guide: count how many devices have opened the guide
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

create table if not exists public.guide_opens (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  device text check (char_length(device) <= 20)
);

alter table public.guide_opens enable row level security;

drop policy if exists "Anyone can log a guide open" on public.guide_opens;
create policy "Anyone can log a guide open" on public.guide_opens
  for insert to anon, authenticated with check (true);

drop policy if exists "Admins can read guide opens" on public.guide_opens;
create policy "Admins can read guide opens" on public.guide_opens
  for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

grant insert on public.guide_opens to anon, authenticated;
grant select on public.guide_opens to authenticated;

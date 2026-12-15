-- Run this SQL once in your Supabase SQL Editor to enable permanent cloud persistence across all devices.
-- Notice: Only INSERT and SELECT policies are granted (no DELETE policy), so replies cannot be deleted!

create table if not exists public.birthday_events (
  id text primary key,
  event_type text not null,
  target_type text,
  target_id text,
  target_title text,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.birthday_events enable row level security;

drop policy if exists "Allow public read birthday events" on public.birthday_events;
create policy "Allow public read birthday events"
  on public.birthday_events
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Allow public insert birthday events" on public.birthday_events;
create policy "Allow public insert birthday events"
  on public.birthday_events
  for insert
  to anon, authenticated
  with check (true);

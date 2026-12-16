-- Run this SQL once in your Supabase SQL Editor to enable permanent cloud persistence across all devices.
-- Other events are append-only; direct notes ("Leave Me a Little Note") can be edited or deleted by her.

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

drop policy if exists "Allow public update direct notes" on public.birthday_events;
create policy "Allow public update direct notes"
  on public.birthday_events
  for update
  to anon, authenticated
  using (target_type = 'direct-message')
  with check (target_type = 'direct-message');

drop policy if exists "Allow public delete direct notes" on public.birthday_events;
create policy "Allow public delete direct notes"
  on public.birthday_events
  for delete
  to anon, authenticated
  using (target_type = 'direct-message');

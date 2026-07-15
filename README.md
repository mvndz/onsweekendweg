-- Schema voor de verjaardagswebsite "Ons Weekend Weg".
-- Voer dit script uit in de Supabase SQL Editor (Database → SQL Editor).

create extension if not exists "pgcrypto";

create table if not exists public.trip_requests (
  id uuid primary key default gen_random_uuid(),
  voucher_code text not null,
  destination text not null,
  duration text not null,
  arrival_date date not null,
  departure_date date not null,
  extras text[] not null default '{}',
  notes text not null default '',
  created_at timestamp with time zone not null default now(),

  constraint departure_after_arrival check (departure_date > arrival_date)
);

comment on table public.trip_requests is
  'Reisaanvragen die via de verjaardagswebsite worden ingestuurd.';

-- Row Level Security: de website gebruikt de publieke anon key en mag
-- uitsluitend nieuwe rijen invoegen. Lezen gebeurt via de Table Editor
-- in het Supabase-dashboard (service role), dus er is geen select-policy
-- voor anon nodig.
alter table public.trip_requests enable row level security;

create policy "anon_can_insert_trip_requests"
  on public.trip_requests
  for insert
  to anon
  with check (true);

-- PITTMAN LUXURY RENTALS: reservation storage and owner-only management
-- Apply this migration in the Supabase SQL Editor for the connected project.

create extension if not exists pgcrypto;

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  pickup_date date not null,
  return_date date not null,
  rental_days integer not null check (rental_days >= 1),
  estimated_rental numeric(10,2) not null check (estimated_rental >= 0),
  notes text,
  status text not null default 'Pending'
    check (status in ('Pending', 'Approved', 'Declined')),
  constraint reservations_dates_valid check (return_date > pickup_date)
);

alter table public.reservations enable row level security;

drop policy if exists "Public can submit pending reservations" on public.reservations;
create policy "Public can submit pending reservations"
on public.reservations
for insert
to anon
with check (status = 'Pending');

drop policy if exists "Approved owners can view reservations" on public.reservations;
create policy "Approved owners can view reservations"
on public.reservations
for select
to authenticated
using (
  lower(coalesce(auth.jwt() ->> 'email', '')) in (
    'pittmanluxuryrentals@gmail.com',
    'arielmfeliz92@gmail.com'
  )
);

drop policy if exists "Approved owners can update reservations" on public.reservations;
create policy "Approved owners can update reservations"
on public.reservations
for update
to authenticated
using (
  lower(coalesce(auth.jwt() ->> 'email', '')) in (
    'pittmanluxuryrentals@gmail.com',
    'arielmfeliz92@gmail.com'
  )
)
with check (
  lower(coalesce(auth.jwt() ->> 'email', '')) in (
    'pittmanluxuryrentals@gmail.com',
    'arielmfeliz92@gmail.com'
  )
);

grant usage on schema public to anon, authenticated;
grant insert on public.reservations to anon;
grant select, update on public.reservations to authenticated;

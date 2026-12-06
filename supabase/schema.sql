
create table if not exists public.rental_inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  email text not null,
  phone text not null,
  pickup_date date not null,
  return_date date not null,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.rental_inquiries
enable row level security;

create policy "Public can submit rental inquiries"
on public.rental_inquiries
for insert
to anon
with check (
  status = 'pending'
);

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  parent_first_name text not null,
  parent_last_name text not null,
  parent_email text not null,
  parent_phone text not null,
  athlete_name text not null,
  athlete_age int not null,
  athlete_position text,
  current_team text,
  training_goal text not null,
  interested_in text not null,
  preferred_days text,
  message text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Booked', 'Paid', 'Lost')),
  notes text
);

create table if not exists public.business_settings (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  coach_name text not null,
  location text not null,
  booking_link text not null,
  payment_link text not null,
  phone text not null,
  email text not null,
  instagram text not null,
  updated_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.leads enable row level security;
alter table public.business_settings enable row level security;

drop policy if exists "Allow public lead inserts" on public.leads;
create policy "Allow public lead inserts"
on public.leads for insert
to anon
with check (true);

drop policy if exists "Allow public business settings read" on public.business_settings;
create policy "Allow public business settings read"
on public.business_settings for select
to anon
using (true);

-- Admin reads/updates are handled by server actions with SUPABASE_SERVICE_ROLE_KEY.

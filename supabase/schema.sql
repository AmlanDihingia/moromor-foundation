-- Moromor Foundation — Supabase schema
-- Run this in your Supabase Dashboard -> SQL Editor (or via `supabase db push`).

create extension if not exists "pgcrypto";

-- 1. Public campaign & open-books transparency counters
create table if not exists public.campaign_metrics (
  id text primary key default 'default',
  warm_things_given integer not null default 0 check (warm_things_given >= 0),
  warm_things_goal integer not null default 1000 check (warm_things_goal > 0),
  lives_touched integer not null default 0 check (lives_touched >= 0),
  meals_served integer not null default 0 check (meals_served >= 0),
  members_count integer not null default 0 check (members_count >= 0),
  rupees_raised_and_spent numeric(14, 2) not null default 0 check (rupees_raised_and_spent >= 0),
  updated_at timestamptz not null default now()
);

alter table public.campaign_metrics enable row level security;

drop policy if exists "campaign_metrics_public_read" on public.campaign_metrics;
create policy "campaign_metrics_public_read"
  on public.campaign_metrics
  for select
  to anon, authenticated
  using (true);

insert into public.campaign_metrics (
  id,
  warm_things_given,
  warm_things_goal,
  lives_touched,
  meals_served,
  members_count,
  rupees_raised_and_spent
)
values ('default', 0, 1000, 0, 0, 0, 0)
on conflict (id) do nothing;

-- 2. Join / Volunteer / Meal / Help requests (write-only for public visitors)
create table if not exists public.supporters (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 7 and 32),
  place text not null check (char_length(trim(place)) between 2 and 120),
  intent text not null check (intent in ('member', 'volunteer', 'meal', 'help', 'drop_01')),
  created_at timestamptz not null default now()
);

alter table public.supporters enable row level security;

drop policy if exists "supporters_public_insert" on public.supporters;
create policy "supporters_public_insert"
  on public.supporters
  for insert
  to anon, authenticated
  with check (true);

-- Note: No public SELECT policy is created on public.supporters so phone numbers
-- and personal details remain private. View submissions inside the Supabase
-- dashboard or via authenticated admin/service-role tooling.

-- 3. Public open-books ledger for future receipt transparency
create table if not exists public.impact_ledger (
  id uuid primary key default gen_random_uuid(),
  entry_date date not null default current_date,
  title text not null check (char_length(trim(title)) between 2 and 200),
  category text not null check (
    category in ('little_ones', 'xopun', 'aita_koka', 'ekhaj', 'ghor', 'kombol', 'operations')
  ),
  entry_type text not null check (entry_type in ('in', 'out')),
  amount_inr numeric(12, 2) not null check (amount_inr >= 0),
  receipt_url text,
  created_at timestamptz not null default now()
);

alter table public.impact_ledger enable row level security;

drop policy if exists "impact_ledger_public_read" on public.impact_ledger;
create policy "impact_ledger_public_read"
  on public.impact_ledger
  for select
  to anon, authenticated
  using (true);

-- Optional helper: keep updated_at fresh on campaign_metrics updates
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists campaign_metrics_set_updated_at on public.campaign_metrics;
create trigger campaign_metrics_set_updated_at
  before update on public.campaign_metrics
  for each row
  execute function public.set_updated_at();

-- Cha-Bing Phase 2 Schema (v6)
-- Run this in the Supabase SQL Editor after creating the project.

-- Users (extended from auth.users via trigger or manually)
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  color text,
  created_at timestamptz default now()
);

-- Passcodes (local convenience; store hashed in production)
create table if not exists public.passcodes (
  user_id uuid primary key references public.users(id) on delete cascade,
  pin text not null check (length(pin) = 4)
);

-- Category groups
create table if not exists public.category_groups (
  id text primary key,
  name text not null,
  sort_order integer default 0
);

-- Categories
create table if not exists public.categories (
  id text primary key,
  name text not null,
  group_id text references public.category_groups(id),
  monthly_target integer default 0, -- cents
  kind text check (kind in ('expense', 'income')) not null,
  is_sinking boolean default false,
  annual_estimate integer default 0,
  sort_order integer default 0,
  archived boolean default false,
  color text,
  created_at date default current_date
);

-- Recurring (bills + paycheck rows)
create table if not exists public.recurring (
  id text primary key,
  name text not null,
  category_id text references public.categories(id),
  kind text check (kind in ('expense', 'income')) not null,
  "group" text, -- paycheck group name
  amount integer not null, -- cents
  frequency text check (frequency in ('monthly', 'bimonthly', 'biweekly', 'annual')) not null,
  billing_day integer,
  next_due_date date,
  method text,
  account_id text, -- retired, null
  active boolean default true,
  last_posted_period text -- YYYY-MM
);

-- Account types
create table if not exists public.account_types (
  id text primary key,
  name text not null,
  bucket text check (bucket in ('asset', 'liability')) not null,
  urgent boolean default false,
  is_cash boolean default false
);

-- Accounts
create table if not exists public.accounts (
  id text primary key,
  name text not null,
  type_id text references public.account_types(id),
  sort_order integer default 0,
  archived boolean default false,
  apr numeric -- liabilities only
);

-- Balances (snapshots)
create table if not exists public.balances (
  account_id text references public.accounts(id),
  period text not null, -- YYYY-MM
  amount integer not null, -- cents
  primary key (account_id, period)
);

-- Goals
create table if not exists public.goals (
  id text primary key,
  name text not null,
  kind text check (kind in ('save', 'payoff')) not null,
  account_ids text[], -- for payoff
  target integer,
  current integer default 0,
  target_date date,
  priority_rank integer,
  monthly_funding integer default 0,
  last_applied_period text
);

-- Settings (single row household)
create table if not exists public.settings (
  id integer primary key default 1 check (id = 1),
  budget_year integer,
  income_basis text default 'GROSS',
  pay_cadence text,
  pay_dates integer[],
  buffer integer default 0
);

-- Closed periods
create table if not exists public.closed_periods (
  period text primary key -- YYYY-MM
);

-- Transactions
create table if not exists public.transactions (
  id text primary key,
  date date not null,
  kind text check (kind in ('expense', 'income', 'transfer')) not null,
  category_id text references public.categories(id),
  description text,
  amount integer not null, -- cents
  notes text,
  entered_by uuid references public.users(id),
  account_id text, -- retired
  method text,
  recurring_id text references public.recurring(id),
  bundle_id text, -- legacy
  created_at timestamptz default now()
);

-- Indexes
create index if not exists idx_transactions_date on public.transactions(date);
create index if not exists idx_transactions_category on public.transactions(category_id);
create index if not exists idx_recurring_group on public.recurring("group");

-- Enable RLS
alter table public.users enable row level security;
alter table public.passcodes enable row level security;
alter table public.category_groups enable row level security;
alter table public.categories enable row level security;
alter table public.recurring enable row level security;
alter table public.account_types enable row level security;
alter table public.accounts enable row level security;
alter table public.balances enable row level security;
alter table public.goals enable row level security;
alter table public.settings enable row level security;
alter table public.closed_periods enable row level security;
alter table public.transactions enable row level security;

-- Basic RLS policies (household shared; refine later for multi-household if needed)
-- For now: any authenticated user can read/write everything (single household)
create policy "Authenticated full access users" on public.users for all using (auth.role() = 'authenticated');
create policy "Authenticated full access passcodes" on public.passcodes for all using (auth.role() = 'authenticated');
create policy "Authenticated full access category_groups" on public.category_groups for all using (auth.role() = 'authenticated');
create policy "Authenticated full access categories" on public.categories for all using (auth.role() = 'authenticated');
create policy "Authenticated full access recurring" on public.recurring for all using (auth.role() = 'authenticated');
create policy "Authenticated full access account_types" on public.account_types for all using (auth.role() = 'authenticated');
create policy "Authenticated full access accounts" on public.accounts for all using (auth.role() = 'authenticated');
create policy "Authenticated full access balances" on public.balances for all using (auth.role() = 'authenticated');
create policy "Authenticated full access goals" on public.goals for all using (auth.role() = 'authenticated');
create policy "Authenticated full access settings" on public.settings for all using (auth.role() = 'authenticated');
create policy "Authenticated full access closed_periods" on public.closed_periods for all using (auth.role() = 'authenticated');
create policy "Authenticated full access transactions" on public.transactions for all using (auth.role() = 'authenticated');

-- Insert default settings row
insert into public.settings (id) values (1) on conflict do nothing;

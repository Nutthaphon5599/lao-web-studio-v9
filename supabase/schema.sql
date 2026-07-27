-- Lao Web Studio V9.3 Customer System
-- Run this entire file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business_name text,
  email text not null,
  phone text,
  preferred_locale text not null default 'lo' check (preferred_locale in ('lo','th','en')),
  source text not null default 'website',
  status text not null default 'lead' check (status in ('lead','contacted','qualified','inactive')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  service text not null,
  budget_range text,
  requirements text not null,
  quoted_amount numeric(14,2),
  currency text not null default 'LAK',
  status text not null default 'new' check (status in ('new','reviewing','sent','accepted','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) on delete set null,
  quotation_id uuid references public.quotations(id) on delete set null,
  name text not null,
  description text,
  status text not null default 'planning' check (status in ('planning','in_progress','review','completed','on_hold','cancelled')),
  start_date date,
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) on delete set null,
  quotation_id uuid references public.quotations(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  status text not null default 'unread' check (status in ('unread','read','replied','archived')),
  created_at timestamptz not null default now()
);

create index if not exists customers_created_at_idx on public.customers(created_at desc);
create index if not exists quotations_customer_idx on public.quotations(customer_id);
create index if not exists quotations_created_at_idx on public.quotations(created_at desc);
create index if not exists projects_customer_idx on public.projects(customer_id);
create index if not exists messages_created_at_idx on public.contact_messages(created_at desc);

alter table public.customers enable row level security;
alter table public.quotations enable row level security;
alter table public.projects enable row level security;
alter table public.contact_messages enable row level security;

-- Public website may submit new leads, but cannot read them.
drop policy if exists "public insert customers" on public.customers;
create policy "public insert customers" on public.customers for insert to anon with check (source = 'website');
drop policy if exists "public insert quotations" on public.quotations;
create policy "public insert quotations" on public.quotations for insert to anon with check (status = 'new');
drop policy if exists "public insert messages" on public.contact_messages;
create policy "public insert messages" on public.contact_messages for insert to anon with check (status = 'unread');

-- Signed-in admin users can manage customer-system records.
drop policy if exists "authenticated manage customers" on public.customers;
create policy "authenticated manage customers" on public.customers for all to authenticated using (true) with check (true);
drop policy if exists "authenticated manage quotations" on public.quotations;
create policy "authenticated manage quotations" on public.quotations for all to authenticated using (true) with check (true);
drop policy if exists "authenticated manage projects" on public.projects;
create policy "authenticated manage projects" on public.projects for all to authenticated using (true) with check (true);
drop policy if exists "authenticated manage messages" on public.contact_messages;
create policy "authenticated manage messages" on public.contact_messages for all to authenticated using (true) with check (true);

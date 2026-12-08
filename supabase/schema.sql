-- LocalGrow AI initial schema. Run in Supabase SQL Editor after creating a project.
create extension if not exists "pgcrypto";

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text not null,
  city text not null,
  goal text,
  created_at timestamptz not null default now()
);

create table if not exists public.content_generations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  content_type text not null,
  language text not null default 'Marathi',
  prompt_summary text,
  result jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.service_enquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  business_id uuid,
  contact_name text not null,
  phone text not null,
  business_name text,
  city text,
  service_type text not null,
  notes text,
  created_at timestamptz default now()
);

alter table public.businesses enable row level security;
alter table public.content_generations enable row level security;

create policy "Owners can manage their businesses"
on public.businesses for all
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

create policy "Owners can access content for their businesses"
on public.content_generations for all
using (
  exists (
    select 1 from public.businesses b
    where b.id = business_id and b.owner_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.businesses b
    where b.id = business_id and b.owner_id = auth.uid()
  )
);

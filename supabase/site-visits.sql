-- Site visitor / page view tracking
-- Run in Supabase SQL Editor after schema.sql

create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  visitor_id text not null,
  path text not null,
  referrer text,
  user_agent text,
  visited_at timestamptz not null default now()
);

create index if not exists site_visits_visited_at_idx
  on public.site_visits (visited_at desc);

create index if not exists site_visits_visitor_id_idx
  on public.site_visits (visitor_id);

create index if not exists site_visits_path_idx
  on public.site_visits (path);

alter table public.site_visits enable row level security;

-- Inserts/reads use service role from the Next.js API; block anon client access
create policy "Site visits not readable by anon"
  on public.site_visits for select using (false);

create policy "Site visits not insertable by anon"
  on public.site_visits for insert with check (false);

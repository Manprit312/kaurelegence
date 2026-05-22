-- CMS schema for Kaurelegence — run after schema.sql in Supabase SQL Editor

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Site settings (header, footer, seo, etc.)
-- ---------------------------------------------------------------------------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Homepage sections
-- ---------------------------------------------------------------------------
create table if not exists public.homepage_sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text,
  content jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists homepage_sections_updated_at on public.homepage_sections;
create trigger homepage_sections_updated_at
  before update on public.homepage_sections
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Banners (hero slides, festive promos)
-- ---------------------------------------------------------------------------
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_url text not null,
  image_alt text,
  cta_label text,
  cta_href text,
  placement text not null default 'hero' check (
    placement in ('hero', 'festive', 'promo')
  ),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists banners_updated_at on public.banners;
create trigger banners_updated_at
  before update on public.banners
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Profiles (Supabase Auth users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  phone text,
  addresses jsonb not null default '[]'::jsonb,
  wishlist uuid[] not null default '{}',
  cart jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'customer')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Products: extend for CMS categories + inventory
-- ---------------------------------------------------------------------------
alter table public.products drop constraint if exists products_category_check;

alter table public.products
  add column if not exists category_id uuid references public.categories (id) on delete set null;

alter table public.products
  add column if not exists inventory_quantity integer not null default 0;

create index if not exists products_category_id_idx on public.products (category_id);

-- ---------------------------------------------------------------------------
-- Orders: optional link to auth profile
-- ---------------------------------------------------------------------------
alter table public.orders
  alter column user_id drop not null;

alter table public.orders
  add column if not exists profile_id uuid references public.profiles (id) on delete set null;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.site_settings enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.banners enable row level security;
alter table public.profiles enable row level security;

-- Public read CMS content
drop policy if exists "Categories public read" on public.categories;
create policy "Categories public read"
  on public.categories for select using (is_active = true or true);

drop policy if exists "Site settings public read" on public.site_settings;
create policy "Site settings public read"
  on public.site_settings for select using (true);

drop policy if exists "Homepage sections public read" on public.homepage_sections;
create policy "Homepage sections public read"
  on public.homepage_sections for select using (is_active = true or true);

drop policy if exists "Banners public read" on public.banners;
create policy "Banners public read"
  on public.banners for select using (is_active = true or true);

-- Admin helper
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Admin write policies
drop policy if exists "Categories admin all" on public.categories;
create policy "Categories admin all"
  on public.categories for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Site settings admin all" on public.site_settings;
create policy "Site settings admin all"
  on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Homepage sections admin all" on public.homepage_sections;
create policy "Homepage sections admin all"
  on public.homepage_sections for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Banners admin all" on public.banners;
create policy "Banners admin all"
  on public.banners for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Profiles read own" on public.profiles;
create policy "Profiles read own"
  on public.profiles for select using (auth.uid() = id or public.is_admin());

drop policy if exists "Profiles update own" on public.profiles;
create policy "Profiles update own"
  on public.profiles for update using (auth.uid() = id or public.is_admin());

drop policy if exists "Profiles admin insert" on public.profiles;
create policy "Profiles admin insert"
  on public.profiles for insert with check (public.is_admin() or auth.uid() = id);

-- Service role / seed bypass via service key; anon uses policies above

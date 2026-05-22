-- Run in Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql

create extension if not exists "uuid-ossp";

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password text not null,
  role text not null default 'user' check (role in ('user', 'admin')),
  phone text,
  addresses jsonb not null default '[]'::jsonb,
  wishlist uuid[] not null default '{}',
  cart jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  price numeric(12, 2) not null,
  compare_at_price numeric(12, 2),
  category text not null check (
    category in ('sarees', 'suits', 'kurtis', 'lehengas', 'dupattas')
  ),
  images jsonb not null default '[]'::jsonb,
  sizes text[] not null default '{}',
  colors text[] not null default '{}',
  fabric text,
  featured boolean not null default false,
  in_stock boolean not null default true,
  rating numeric(3, 2) not null default 4.5,
  review_count integer not null default 0,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_price_idx on public.products (price);
create index if not exists products_featured_idx on public.products (featured);
create index if not exists products_name_idx on public.products using gin (to_tsvector('english', name || ' ' || description));

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  order_number text not null unique,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(12, 2) not null,
  shipping numeric(12, 2) not null default 99,
  total numeric(12, 2) not null,
  status text not null default 'pending' check (
    status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled')
  ),
  shipping_address jsonb not null,
  razorpay_order_id text,
  razorpay_payment_id text,
  tracking_number text,
  tracking_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders (user_id);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists users_updated_at on public.users;
create trigger users_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- RLS (service role bypasses; anon key needs policies if used client-side)
alter table public.users enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

create policy "Products are viewable by everyone"
  on public.products for select using (true);

create policy "Products insert" on public.products for insert with check (true);
create policy "Products update" on public.products for update using (true);
create policy "Products delete" on public.products for delete using (true);

create policy "Users are viewable" on public.users for select using (true);
create policy "Users insert" on public.users for insert with check (true);
create policy "Users update" on public.users for update using (true);

create policy "Orders viewable by everyone"
  on public.orders for select using (true);

create policy "Orders insert" on public.orders for insert with check (true);
create policy "Orders update" on public.orders for update using (true);

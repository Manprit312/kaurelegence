-- Run once in Supabase SQL Editor (after schema.sql)
-- Fixes: "new row violates row-level security policy"
-- Needed when using publishable/anon key on the server instead of service_role

-- Products
drop policy if exists "Products insert" on public.products;
create policy "Products insert" on public.products for insert with check (true);

drop policy if exists "Products update" on public.products;
create policy "Products update" on public.products for update using (true);

drop policy if exists "Products delete" on public.products;
create policy "Products delete" on public.products for delete using (true);

-- Users
drop policy if exists "Users are viewable" on public.users;
create policy "Users are viewable" on public.users for select using (true);

drop policy if exists "Users insert" on public.users;
create policy "Users insert" on public.users for insert with check (true);

drop policy if exists "Users update" on public.users;
create policy "Users update" on public.users for update using (true);

-- Orders
drop policy if exists "Orders insert" on public.orders;
create policy "Orders insert" on public.orders for insert with check (true);

drop policy if exists "Orders update" on public.orders;
create policy "Orders update" on public.orders for update using (true);

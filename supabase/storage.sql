-- Run in Supabase SQL Editor: create public bucket for product images

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Admin upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images');

create policy "Admin update product images"
  on storage.objects for update
  using (bucket_id = 'product-images');

create policy "Admin delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images');

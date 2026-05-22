-- CMS media bucket (run after storage.sql)

insert into storage.buckets (id, name, public)
values ('cms-images', 'cms-images', true)
on conflict (id) do nothing;

create policy "Public read cms images"
  on storage.objects for select
  using (bucket_id = 'cms-images');

create policy "Admin upload cms images"
  on storage.objects for insert
  with check (bucket_id = 'cms-images');

create policy "Admin update cms images"
  on storage.objects for update
  using (bucket_id = 'cms-images');

create policy "Admin delete cms images"
  on storage.objects for delete
  using (bucket_id = 'cms-images');

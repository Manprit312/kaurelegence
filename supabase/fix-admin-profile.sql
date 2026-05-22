-- Run in Supabase SQL Editor if admin login says "not an administrator"
-- Replace the email if you use a different admin account.

update public.profiles
set role = 'admin'
where lower(email) = 'admin@kaurelegence.com';

update public.users
set role = 'admin'
where lower(email) = 'admin@kaurelegence.com';

-- Verify
select id, email, role from public.profiles where lower(email) = 'admin@kaurelegence.com';

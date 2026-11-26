-- Run ONCE in Supabase SQL Editor after you create your first user in:
-- Supabase Dashboard -> Authentication -> Users -> Add user (check "Auto Confirm User").
--
-- Replace 'founder@yourcompany.com' with that user's email.
-- Once you sign in as Super Admin in the app, you can create Departments (/departments)
-- and Admins/Employees (/employees) directly inside the app.

update public.profiles
set role = 'super_admin', designation = 'Founder'
where lower(email) = lower('founder@yourcompany.com');

-- Optional: create the default #general public chat channel if none exists yet.
insert into public.channels (name, description, type, created_by)
select 'general', 'Company-wide announcements and chat', 'public', p.id
from public.profiles p
where p.role = 'super_admin'
  and not exists (select 1 from public.channels where type = 'public' and name = 'general')
limit 1;

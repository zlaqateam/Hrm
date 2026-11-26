-- =====================================================================
-- Fix ch_insert RLS so Super Admins can always create channels
-- (including auto-created department channels).
-- Safe to run on an existing database.
-- =====================================================================

drop policy if exists ch_insert on public.channels;
create policy ch_insert on public.channels for insert to authenticated
  with check (
    public.is_super_admin()
    or (created_by = auth.uid() and (public.is_admin_or_above() or type = 'private'))
  );

-- =====================================================================
-- Fix ch_insert RLS so Super Admins can always create channels
-- (including auto-created department channels), and ensure all core
-- tables are published to supabase_realtime for live UI updates.
-- Safe to run on an existing database.
-- =====================================================================

drop policy if exists ch_insert on public.channels;
create policy ch_insert on public.channels for insert to authenticated
  with check (
    public.is_super_admin()
    or (created_by = auth.uid() and (public.is_admin_or_above() or type = 'private'))
  );

do $$
declare t text;
begin
  foreach t in array array[
    'departments','profiles','channels','objectives','key_results','kr_updates',
    'okr_templates','leave_requests','announcements','holidays','tracking_presets',
    'kpi_definitions','kpi_assignments'
  ]
  loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when others then null;
    end;
  end loop;
end $$;

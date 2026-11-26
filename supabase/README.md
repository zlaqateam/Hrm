# Supabase backend

## Files
| File | Purpose |
|---|---|
| `migrations/0001_schema.sql` | All tables, helper functions, triggers (profile creation, field protection, audit), RLS policies, private `selfies` bucket, realtime |
| `migrations/0003_v2_features.sql` | v2: standup/mood columns, geofence settings, `holidays`, `kudos`, `notifications`, server-side timestamp triggers |
| `migrations/0004_v3_kpis_tracking.sql` | v3 (additive): `tracking_presets`, KPI tables, `task_comments`, `announcement_reads`, per-person `tracking`, template `active`, task log columns, announcement priority/ack/poll, RLS + audit + realtime |
| `migrations/0002_first_super_admin.sql` | Promote your own login to Super Admin (if not using the seed script) |

## Tables
`org_settings` (single row) · `departments` · `profiles` · `attendance` · `breaks` · `objectives` · `key_results` · `kr_updates` · `okr_templates` · `channels` · `messages` · `tasks` · `leave_requests` · `announcements` · `audit_log`

## Security model (RLS)
- `can_manage_user(target)`: Super Admin → everyone. Manager → direct reports + members of own department.
- Attendance/breaks: own rows, managed people, or same-department colleagues if `members_see_team` is on.
- Selfies (storage): only owner + managers of the owner. Path must start with the uploader's user id.
- OKRs: readable by everyone (transparency). Editable by owner, creator, their managers, Super Admin.
- Profiles: members can't change their own role, department, manager, status, code or designation (trigger).
- Settings, departments, audit log: Super Admin only.

## Bootstrap first Super Admin
1. Run `0001_schema.sql`, `0003_v2_features.sql`, `0004_v3_kpis_tracking.sql`, and `0005_calendar_events.sql` in order in Supabase SQL Editor.
2. Create your first user in **Authentication → Users → Add user** (with Auto Confirm enabled).
3. Update the email in `migrations/0002_first_super_admin.sql` and run it in Supabase SQL Editor.

## Production checklist
- [ ] Disable public email sign-ups (Authentication → Providers → Email)
- [ ] Service role key (`SUPABASE_SERVICE_ROLE_KEY`) only in server env (Vercel Project Settings)
- [ ] Enable Point-in-Time Recovery or daily backups
- [ ] Decide selfie retention period and tell employees

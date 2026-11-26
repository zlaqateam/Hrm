import type { OrgSettings } from '../types';

export function defaultSettings(): OrgSettings {
  return {
    id: 1,
    company_name: 'Zlaqa AI Labs',
    tagline: 'Let every voice be heard.',
    primary_color: '#111111',
    timezone: 'Asia/Kolkata',
    work_start: '09:30',
    work_end: '18:30',
    late_after_minutes: 15,
    half_day_minutes: 240,
    full_day_minutes: 480,
    weekly_off: [0],
    selfie_on_check_in: false,
    selfie_on_check_out: false,
    capture_location: true,
    break_limits: { tea: 15, lunch: 45, personal: 15 },
    max_tea_breaks: 2,
    daily_plan_prompt: true,
    mood_pulse: true,
    geofence_mode: 'off',
    office_lat: 11.2588,
    office_lng: 75.7804,
    office_radius_m: 250,
    kudos_values: ['Ownership', 'Teamwork', 'Courage', 'Craft', 'Customer love', 'Kindness'],
    modules: {
      okrs: true, okr_templates: true, kpis: true, daily_log: true, performance: true, tasks: true, chat: true, leave: true,
      announcements: true, polls: true, kudos: false, calendar: true, analytics: true, guides: true, onboarding_tour: true, sfx: true,
    },
    performance_weights: { attendance: 25, punctuality: 15, okr: 30, tasks: 10, kpi: 20 },
    okr_cycles: ['Q3 2026', 'Q4 2026', 'Q1 2027'],
    current_cycle: 'Q4 2026',
    members_can_create_okrs: true,
    members_see_team: true,
    leave_types: ['Casual', 'Sick', 'Earned', 'Work From Home'],
    leave_quota: { Casual: 12, Sick: 12, Earned: 15, 'Work From Home': 24 },
    dashboard_widgets: {
      super_admin: ['welcome', 'must_read', 'org_stats', 'team_tasks', 'eod_summaries', 'insights', 'team_kpis', 'team_pulse', 'attendance_trend', 'leaderboard', 'dept_breakdown', 'okr_progress', 'standup', 'kudos', 'celebrations', 'leave_pending', 'team_log'],
      admin: ['welcome', 'must_read', 'my_shift', 'my_tasks', 'team_tasks', 'eod_summaries', 'org_stats', 'insights', 'team_kpis', 'team_status', 'standup', 'team_pulse', 'okr_progress', 'leaderboard', 'leave_pending', 'kudos', 'team_log'],
      member: ['welcome', 'must_read', 'my_shift', 'my_tasks', 'my_day', 'my_kpis', 'my_performance', 'my_okrs', 'kudos', 'celebrations', 'announcements', 'standup'],
    },
    updated_at: new Date().toISOString(),
  };
}

/** Deep-merge saved settings over today's defaults, so new switches exist without overwriting choices. */
export function normalizeSettings(st: Partial<OrgSettings> | null | undefined): OrgSettings {
  const def = defaultSettings();
  if (!st) return def;
  const weights = st.performance_weights ? Object.assign({ kpi: 0 }, st.performance_weights) : def.performance_weights;
  return {
    ...def,
    ...st,
    modules: { ...def.modules, ...(st.modules ?? {}) },
    break_limits: { ...def.break_limits, ...(st.break_limits ?? {}) },
    performance_weights: weights as OrgSettings['performance_weights'],
    dashboard_widgets: { ...def.dashboard_widgets, ...(st.dashboard_widgets ?? {}) },
    leave_quota: { ...def.leave_quota, ...(st.leave_quota ?? {}) },
  } as OrgSettings;
}

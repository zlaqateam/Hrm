// POST /api/admin/departments
// Creates a department + its default department channel atomically on the server.
// Super Admin only. Uses SUPABASE_SERVICE_ROLE_KEY after verifying the caller's JWT.
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) {
    return NextResponse.json({ error: 'Server not configured: set SUPABASE_SERVICE_ROLE_KEY' }, { status: 500 });
  }

  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  if (whoErr || !who.user) return NextResponse.json({ error: 'Invalid session' }, { status: 401 });

  const { data: caller } = await admin.from('profiles').select('id, role').eq('id', who.user.id).single();
  if (!caller || caller.role !== 'super_admin') {
    return NextResponse.json({ error: 'Not allowed' }, { status: 403 });
  }

  const body = await req.json();
  const name = String(body.name ?? '').trim();
  if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 });

  const deptRow = {
    name,
    description: String(body.description ?? ''),
    color: String(body.color ?? '#059669'),
    head_id: body.head_id || null,
    dashboard_widgets: Array.isArray(body.dashboard_widgets) ? body.dashboard_widgets : null,
    default_preset_id: body.default_preset_id || null,
  };

  const { data: dept, error: dErr } = await admin.from('departments').insert(deptRow).select().single();
  if (dErr || !dept) {
    const msg = dErr?.code === '23505' ? 'A department with this name already exists' : (dErr?.message ?? 'Could not create department');
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'department';
  const { error: chErr } = await admin.from('channels').insert({
    name: slug,
    description: `${name} team`,
    type: 'department',
    department_id: dept.id,
    member_ids: [],
    created_by: caller.id,
  });

  if (chErr) {
    await admin.from('departments').delete().eq('id', dept.id);
    return NextResponse.json({ error: chErr.message }, { status: 400 });
  }

  return NextResponse.json(dept);
}

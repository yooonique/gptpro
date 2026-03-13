import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase-client';

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? '';
  const supabase = createSupabaseServerClient();

  let menuItemId = '';
  let delta = 0;
  let note = '';

  if (contentType.includes('application/json')) {
    const body = await request.json();
    menuItemId = body.menu_item_id;
    delta = Number(body.delta);
    note = body.note;
  } else {
    const formData = await request.formData();
    menuItemId = String(formData.get('menu_item_id') ?? '');
    delta = Number(formData.get('delta') ?? 0);
    note = String(formData.get('note') ?? '');
  }

  const { error: itemError } = await supabase.rpc('adjust_inventory', { p_menu_item_id: menuItemId, p_delta: delta });
  if (itemError) return NextResponse.json({ error: itemError.message }, { status: 400 });

  await supabase.from('inventory_logs').insert({ menu_item_id: menuItemId, delta, note, actor_id: 'demo-admin' });

  return NextResponse.redirect(new URL('/admin/inventory', request.url));
}

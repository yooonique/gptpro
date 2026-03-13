import { createSupabaseServerClient } from '@/lib/supabase-client';

export default async function AdminInventoryPage() {
  const supabase = createSupabaseServerClient();
  const { data: logs } = await supabase.from('inventory_logs').select('*').order('created_at', { ascending: false }).limit(25);

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Inventory Management</h1>
      <form action="/api/admin/inventory" method="post" className="grid max-w-md gap-2 rounded border p-3">
        <input name="menu_item_id" placeholder="Menu item id" className="rounded border px-2 py-1" />
        <input name="delta" placeholder="Delta (+/-)" type="number" className="rounded border px-2 py-1" />
        <input name="note" placeholder="Reason" className="rounded border px-2 py-1" />
        <button className="rounded bg-slate-900 px-3 py-2 text-white">Adjust Inventory</button>
      </form>
      {(logs ?? []).map((log) => (
        <article key={log.id} className="rounded border p-3 text-sm">
          <p>Item: {log.menu_item_id} | Delta: {log.delta}</p>
          <p>{log.note}</p>
        </article>
      ))}
    </div>
  );
}

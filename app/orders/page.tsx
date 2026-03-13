import { createSupabaseServerClient } from '@/lib/supabase-client';

export default async function OrderHistoryPage() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase.from('orders').select('*').eq('customer_id', 'demo-customer').order('created_at', { ascending: false });

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">My Orders</h1>
      {(data ?? []).map((order) => (
        <article key={order.id} className="rounded border p-3">
          <p className="font-medium">#{order.id}</p>
          <p>Status: {order.status}</p>
          <p>Total: ${(order.total_cents / 100).toFixed(2)}</p>
        </article>
      ))}
    </div>
  );
}

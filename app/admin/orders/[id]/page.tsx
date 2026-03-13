import { createSupabaseServerClient } from '@/lib/supabase-client';

const statuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = createSupabaseServerClient();
  const { data: order } = await supabase.from('orders').select('*').eq('id', params.id).single();

  async function updateStatus(formData: FormData) {
    'use server';
    const status = String(formData.get('status'));
    await fetch(`${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/api/admin/orders/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
  }

  if (!order) return <p>Order not found.</p>;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Order #{order.id}</h1>
      <p>Status: {order.status}</p>
      <form action={updateStatus} className="flex gap-2">
        <select name="status" defaultValue={order.status} className="rounded border px-3 py-2">
          {statuses.map((status) => <option key={status}>{status}</option>)}
        </select>
        <button className="rounded bg-slate-900 px-3 py-2 text-white">Update</button>
      </form>
    </div>
  );
}

import { AdminOrderBoard } from '@/components/admin-order-board';
import { AdminPushSubscribe } from '@/components/admin-push-subscribe';
import { createSupabaseServerClient } from '@/lib/supabase-client';
import { env } from '@/lib/env';

export default async function AdminOrdersPage() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin Order Board</h1>
      {env.vapidPublicKey ? <AdminPushSubscribe userId="demo-admin" vapidPublicKey={env.vapidPublicKey} /> : null}
      <AdminOrderBoard initialOrders={(data ?? []) as any} />
    </div>
  );
}

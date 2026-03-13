'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createSupabaseBrowserClient } from '@/lib/supabase-client';
import type { Order } from '@/types/db';

export function AdminOrderBoard({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    const channel = supabase
      .channel('admin-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        supabase.from('orders').select('*').order('created_at', { ascending: false }).then(({ data }) => {
          if (data) setOrders(data as Order[]);
        });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {orders.map((order) => (
        <Link href={`/admin/orders/${order.id}`} key={order.id} className="rounded border p-3">
          <p className="font-medium">#{order.id}</p>
          <p>Status: {order.status}</p>
          <p>${(order.total_cents / 100).toFixed(2)}</p>
        </Link>
      ))}
    </div>
  );
}

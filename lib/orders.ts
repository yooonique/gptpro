import { z } from 'zod';
import { createSupabaseServerClient } from './supabase-client';
import type { CartItemInput, OrderStatus } from '@/types/db';
import { sendNewOrderPushNotifications } from './push';

export const createOrderSchema = z.object({
  customerId: z.string().min(1),
  pickupName: z.string().min(2),
  items: z.array(
    z.object({
      menu_item_id: z.string().min(1),
      quantity: z.number().int().positive(),
      unit_price_cents: z.number().int().nonnegative(),
    })
  ).min(1),
});

export function calculateTotalCents(items: CartItemInput[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unit_price_cents, 0);
}

export async function createOrder(input: z.infer<typeof createOrderSchema>) {
  const parsed = createOrderSchema.parse(input);
  const total = calculateTotalCents(parsed.items);
  const supabase = createSupabaseServerClient();

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_id: parsed.customerId,
      pickup_name: parsed.pickupName,
      status: 'pending' satisfies OrderStatus,
      total_cents: total,
    })
    .select('*')
    .single();

  if (orderError || !order) throw new Error(orderError?.message ?? 'Could not create order');

  const orderItems = parsed.items.map((item) => ({ ...item, order_id: order.id }));
  const { error: itemError } = await supabase.from('order_items').insert(orderItems);
  if (itemError) throw new Error(itemError.message);

  await sendNewOrderPushNotifications({ orderId: order.id, pickupName: parsed.pickupName, totalCents: total });
  return order;
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select('*')
    .single();

  if (error || !data) throw new Error(error?.message ?? 'Could not update status');
  return data;
}

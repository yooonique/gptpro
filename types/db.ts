export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price_cents: number;
  image_url?: string | null;
  is_available: boolean;
  inventory_count: number;
};

export type CartItemInput = {
  menu_item_id: string;
  quantity: number;
  unit_price_cents: number;
};

export type Order = {
  id: string;
  customer_id: string;
  status: OrderStatus;
  total_cents: number;
  pickup_name: string;
  created_at: string;
};

export type InventoryLog = {
  id: string;
  menu_item_id: string;
  delta: number;
  note: string;
  actor_id: string;
  created_at: string;
};

export type PushSubscriptionRow = {
  id: string;
  user_id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
  created_at: string;
};

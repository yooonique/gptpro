-- Enable extensions as needed
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  role text not null check (role in ('customer', 'admin')) default 'customer',
  created_at timestamptz not null default now()
);

create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price_cents int not null check (price_cents >= 0),
  image_url text,
  is_available boolean not null default true,
  inventory_count int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_id text not null,
  pickup_name text not null,
  status text not null check (status in ('pending', 'preparing', 'ready', 'completed', 'cancelled')) default 'pending',
  total_cents int not null,
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  menu_item_id text not null,
  quantity int not null check (quantity > 0),
  unit_price_cents int not null,
  created_at timestamptz not null default now()
);

create table if not exists inventory_logs (
  id uuid primary key default gen_random_uuid(),
  menu_item_id text not null,
  delta int not null,
  note text not null,
  actor_id text not null,
  created_at timestamptz not null default now()
);

create table if not exists push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  endpoint text unique not null,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);

create or replace function adjust_inventory(p_menu_item_id uuid, p_delta int)
returns void
language plpgsql
as $$
begin
  update menu_items
  set inventory_count = inventory_count + p_delta
  where id = p_menu_item_id;
end;
$$;

alter publication supabase_realtime add table orders;

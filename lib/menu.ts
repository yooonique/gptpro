import { createSupabaseServerClient } from './supabase-client';
import type { MenuItem } from '@/types/db';

const fallbackMenu: MenuItem[] = [
  { id: '1', name: 'Cappuccino', description: 'Espresso + steamed milk', price_cents: 450, is_available: true, inventory_count: 100 },
  { id: '2', name: 'Turkey Panini', description: 'Pressed sandwich with cheese', price_cents: 875, is_available: true, inventory_count: 50 },
  { id: '3', name: 'Blueberry Muffin', description: 'Baked fresh daily', price_cents: 350, is_available: true, inventory_count: 40 },
];

export async function getMenuItems(): Promise<MenuItem[]> {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.from('menu_items').select('*').order('name');
  if (error || !data) return fallbackMenu;
  return data as MenuItem[];
}

export async function getMenuItem(id: string): Promise<MenuItem | null> {
  const menu = await getMenuItems();
  return menu.find((item) => item.id === id) ?? null;
}

import { getMenuItems } from '@/lib/menu';

export default async function AdminMenuPage() {
  const items = await getMenuItems();
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Menu Management</h1>
      {items.map((item) => (
        <article key={item.id} className="rounded border p-3">
          <p className="font-medium">{item.name}</p>
          <p>Available: {item.is_available ? 'Yes' : 'No'}</p>
          <p>Inventory: {item.inventory_count}</p>
        </article>
      ))}
    </div>
  );
}

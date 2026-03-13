import Link from 'next/link';
import { getMenuItems } from '@/lib/menu';
import { AddToCart } from '@/components/add-to-cart';

export default async function MenuPage() {
  const items = await getMenuItems();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Menu</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <article key={item.id} className="rounded border p-4">
            <Link href={`/menu/${item.id}`} className="text-lg font-medium underline">
              {item.name}
            </Link>
            <p className="text-sm text-slate-600">{item.description}</p>
            <p className="my-2 font-semibold">${(item.price_cents / 100).toFixed(2)}</p>
            <AddToCart id={item.id} name={item.name} priceCents={item.price_cents} />
          </article>
        ))}
      </div>
    </div>
  );
}

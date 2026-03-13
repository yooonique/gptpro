import { notFound } from 'next/navigation';
import { getMenuItem } from '@/lib/menu';
import { AddToCart } from '@/components/add-to-cart';

export default async function MenuDetailPage({ params }: { params: { id: string } }) {
  const item = await getMenuItem(params.id);
  if (!item) notFound();

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">{item.name}</h1>
      <p>{item.description}</p>
      <p className="font-semibold">${(item.price_cents / 100).toFixed(2)}</p>
      <AddToCart id={item.id} name={item.name} priceCents={item.price_cents} />
    </div>
  );
}

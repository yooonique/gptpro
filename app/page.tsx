import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Campus Cafe</h1>
      <p>Order ahead for pickup and track your orders in real time.</p>
      <div className="flex gap-3">
        <Link href="/menu" className="rounded bg-slate-900 px-4 py-2 text-white">Browse Menu</Link>
        <Link href="/admin/orders" className="rounded border px-4 py-2">Admin Dashboard</Link>
      </div>
    </div>
  );
}

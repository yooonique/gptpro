'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { getCart, setCart, type CartLine } from '@/lib/cart';

export default function CartPage() {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => setLines(getCart()), []);

  const total = useMemo(() => lines.reduce((s, l) => s + l.price_cents * l.quantity, 0), [lines]);

  const updateQty = (id: string, qty: number) => {
    const next = lines.map((line) => (line.id === id ? { ...line, quantity: Math.max(1, qty) } : line));
    setLines(next);
    setCart(next);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Cart</h1>
      {lines.length === 0 ? <p>No items yet.</p> : null}
      {lines.map((line) => (
        <div key={line.id} className="flex items-center justify-between rounded border p-3">
          <div>
            <p>{line.name}</p>
            <p className="text-sm text-slate-600">${(line.price_cents / 100).toFixed(2)}</p>
          </div>
          <input
            className="w-16 rounded border px-2 py-1"
            type="number"
            min={1}
            value={line.quantity}
            onChange={(e) => updateQty(line.id, Number(e.target.value))}
          />
        </div>
      ))}
      <p className="font-semibold">Total: ${(total / 100).toFixed(2)}</p>
      <Link href="/checkout" className="rounded bg-slate-900 px-4 py-2 text-white">
        Checkout
      </Link>
    </div>
  );
}

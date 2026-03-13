'use client';

import { useState } from 'react';
import { getCart, setCart } from '@/lib/cart';

export function AddToCart({ id, name, priceCents }: { id: string; name: string; priceCents: number }) {
  const [added, setAdded] = useState(false);

  const onClick = () => {
    const current = getCart();
    const found = current.find((line) => line.id === id);
    const next = found
      ? current.map((line) => (line.id === id ? { ...line, quantity: line.quantity + 1 } : line))
      : [...current, { id, name, price_cents: priceCents, quantity: 1 }];
    setCart(next);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button onClick={onClick} className="rounded bg-slate-900 px-3 py-2 text-sm text-white">
      {added ? 'Added' : 'Add to Cart'}
    </button>
  );
}

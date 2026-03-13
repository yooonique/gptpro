'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { getCart, setCart } from '@/lib/cart';

export default function CheckoutPage() {
  const [pickupName, setPickupName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const submitOrder = async () => {
    setSubmitting(true);
    const lines = getCart();
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerId: 'demo-customer',
        pickupName,
        items: lines.map((line) => ({ menu_item_id: line.id, quantity: line.quantity, unit_price_cents: line.price_cents })),
      }),
    });

    if (response.ok) {
      const order = await response.json();
      setCart([]);
      router.push(`/order-success?orderId=${order.id}`);
    }
    setSubmitting(false);
  };

  return (
    <div className="max-w-md space-y-3">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <p className="text-sm">Pickup only. Pay at counter for MVP.</p>
      <input
        className="w-full rounded border px-3 py-2"
        placeholder="Pickup name"
        value={pickupName}
        onChange={(e) => setPickupName(e.target.value)}
      />
      <button disabled={submitting} onClick={submitOrder} className="rounded bg-slate-900 px-4 py-2 text-white disabled:opacity-50">
        {submitting ? 'Placing...' : 'Place Order'}
      </button>
    </div>
  );
}

import { describe, expect, it } from 'vitest';
import { calculateTotalCents, createOrderSchema } from '@/lib/orders';

describe('order logic', () => {
  it('calculates total cents from line items', () => {
    const total = calculateTotalCents([
      { menu_item_id: 'a', quantity: 2, unit_price_cents: 450 },
      { menu_item_id: 'b', quantity: 1, unit_price_cents: 875 },
    ]);

    expect(total).toBe(1775);
  });

  it('validates minimum order payload', () => {
    expect(() =>
      createOrderSchema.parse({
        customerId: 'user-1',
        pickupName: 'Sam',
        items: [{ menu_item_id: 'a', quantity: 1, unit_price_cents: 300 }],
      })
    ).not.toThrow();
  });

  it('rejects invalid order payload', () => {
    expect(() => createOrderSchema.parse({ customerId: '', pickupName: 'x', items: [] })).toThrow();
  });
});

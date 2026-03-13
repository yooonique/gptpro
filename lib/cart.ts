export type CartLine = {
  id: string;
  name: string;
  price_cents: number;
  quantity: number;
};

const KEY = 'campus-cafe-cart';

export function getCart(): CartLine[] {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as CartLine[]) : [];
}

export function setCart(lines: CartLine[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, JSON.stringify(lines));
}

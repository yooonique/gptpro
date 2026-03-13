import { NextResponse } from 'next/server';
import { createOrder } from '@/lib/orders';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const order = await createOrder(payload);
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

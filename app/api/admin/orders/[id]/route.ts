import { NextResponse } from 'next/server';
import { z } from 'zod';
import { updateOrderStatus } from '@/lib/orders';

const schema = z.object({ status: z.enum(['pending', 'preparing', 'ready', 'completed', 'cancelled']) });

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = schema.parse(await request.json());
    const order = await updateOrderStatus(params.id, body.status);
    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

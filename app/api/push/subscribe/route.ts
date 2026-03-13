import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveAdminPushSubscription } from '@/lib/push';

const schema = z.object({
  userId: z.string().min(1),
  subscription: z.object({
    endpoint: z.string().url(),
    keys: z.object({
      p256dh: z.string(),
      auth: z.string(),
    }),
  }),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    await saveAdminPushSubscription(body.userId, body.subscription as PushSubscriptionJSON);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

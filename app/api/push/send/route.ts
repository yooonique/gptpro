import { NextResponse } from 'next/server';
import { sendNewOrderPushNotifications } from '@/lib/push';

export async function POST(request: Request) {
  const body = await request.json();
  await sendNewOrderPushNotifications(body);
  return NextResponse.json({ ok: true });
}

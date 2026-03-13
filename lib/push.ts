import webpush from 'web-push';
import { env } from './env';
import { createSupabaseServerClient } from './supabase-client';

if (env.vapidPublicKey && env.vapidPrivateKey) {
  webpush.setVapidDetails(env.vapidSubject, env.vapidPublicKey, env.vapidPrivateKey);
}

type NewOrderPayload = {
  orderId: string;
  pickupName: string;
  totalCents: number;
};

export async function saveAdminPushSubscription(userId: string, subscription: PushSubscriptionJSON) {
  const supabase = createSupabaseServerClient();
  const keys = subscription.keys ?? {};

  const { error } = await supabase.from('push_subscriptions').upsert({
    user_id: userId,
    endpoint: subscription.endpoint,
    p256dh: keys.p256dh,
    auth: keys.auth,
  }, { onConflict: 'endpoint' });

  if (error) throw new Error(error.message);
}

export async function sendNewOrderPushNotifications(payload: NewOrderPayload) {
  if (!env.vapidPublicKey || !env.vapidPrivateKey) return;

  const supabase = createSupabaseServerClient();
  const { data: adminSubs, error } = await supabase
    .from('push_subscriptions')
    .select('endpoint, p256dh, auth, users!inner(role)')
    .eq('users.role', 'admin');

  if (error || !adminSubs) return;

  const notificationPayload = JSON.stringify({
    title: 'New campus cafe order',
    body: `${payload.pickupName} placed an order ($${(payload.totalCents / 100).toFixed(2)})`,
    url: '/admin/orders',
    tag: `order-${payload.orderId}`,
  });

  await Promise.allSettled(
    adminSubs.map((row: any) =>
      webpush.sendNotification(
        {
          endpoint: row.endpoint,
          keys: { p256dh: row.p256dh, auth: row.auth },
        },
        notificationPayload
      )
    )
  );
}

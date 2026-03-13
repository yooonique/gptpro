'use client';

import { useState } from 'react';

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
}

export function AdminPushSubscribe({ userId, vapidPublicKey }: { userId: string; vapidPublicKey: string }) {
  const [message, setMessage] = useState('');

  const subscribe = async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      setMessage('Push notifications are not supported in this browser.');
      return;
    }

    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });

    const response = await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, subscription: subscription.toJSON() }),
    });

    setMessage(response.ok ? 'Push alerts enabled.' : 'Could not save subscription.');
  };

  return (
    <div className="rounded border p-3">
      <p className="mb-2 text-sm">Enable admin push notifications for new orders.</p>
      <button onClick={subscribe} className="rounded bg-slate-900 px-3 py-2 text-sm text-white">
        Enable Notifications
      </button>
      {message ? <p className="mt-2 text-sm">{message}</p> : null}
    </div>
  );
}

export async function subscribeUserToPush() {
  if ('serviceWorker' in navigator && 'PushManager' in window) {
    const register = await navigator.serviceWorker.register('/sw.js');
    const subscription = await register.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: 'VITE_PUBLIC_VAPID_KEY_MOCK'
    });

    await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subscription)
    });

    return subscription;
  }
  return null;
}

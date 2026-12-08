/**
 * Service Push Notifications - Web Push API
 * Fonctionne quand le navigateur est ouvert et connecté à internet.
 */

const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY;

export const requestPushPermission = async (): Promise<PushSubscription | null> => {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    console.warn("Push API not supported");
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: VAPID_PUBLIC_KEY
        ? urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
        : undefined,
    });
    return subscription;
  } catch (error) {
    console.error("Push subscription error:", error);
    return null;
  }
};

const urlBase64ToUint8Array = (base64String: string): Uint8Array => {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return new Uint8Array([...rawData].map((char) => char.charCodeAt(0)));
};

export const sendSubscriptionToServer = async (
  subscription: PushSubscription
): Promise<void> => {
  try {
    const { api } = await import("@/services/api");
    await api.post("/push/subscribe", subscription);
  } catch (error) {
    console.error("Failed to send push subscription:", error);
  }
};
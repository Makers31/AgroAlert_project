/// <reference types="@types/workbox" />

import { precacheAndRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { StaleWhileRevalidate, CacheFirst } from "workbox-strategies";
import { ExpirationPlugin } from "workbox-expiration";
import { CacheableResponsePlugin } from "workbox-cacheable-response";

// Précache les ressources statiques générées par Vite
precacheAndRoute(self.__WB_MANIFEST || []);

// Stratégie pour les appels API : cache avec revalidation
registerRoute(
  /\/api\/.*/,
  new StaleWhileRevalidate({
    cacheName: "api-cache",
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 }),
    ],
  })
);

// Stratégie pour les images : cache first
registerRoute(
  /\.(?:png|jpg|jpeg|svg|webp)$/,
  new CacheFirst({
    cacheName: "image-cache",
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 30 }),
    ],
  })
);

// Stratégie pour le modèle IA TensorFlow.js : cache first (critique pour hors-ligne)
registerRoute(
  /\/models\/.*/,
  new CacheFirst({
    cacheName: "tfjs-model-cache",
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
    ],
  })
);

// Gestion des notifications push (si activées)
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : { title: "AgroAlert", body: "Nouvelle notification" };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/vite.svg",
      badge: "/vite.svg",
    })
  );
});
# Stratégie Hors-Ligne — AgroAlert

## PWA (Progressive Web App)

L'application fonctionne comme une PWA avec :
- **Service Worker** (`frontend/public/sw.js`) : met en cache les ressources statiques
- **Manifest** (`frontend/public/manifest.json`) : installation sur écran d'accueil
- **Workbox** : gestion automatique du cache

## Stockage local (IndexedDB via Dexie.js)

Les données suivantes sont stockées localement pour consultation hors-ligne :
- Alertes reçues
- Diagnostics de maladie effectués
- Parceles enregistrées
- Carnet de bord culturel
- Produits publiés (en attente de synchronisation)

## Synchronisation

Quand la connexion revient :
1. Les actions en file d'attente (IndexedDB) sont envoyées au backend
2. Les nouvelles alertes sont récupérées depuis l'API
3. Le modèle IA TensorFlow.js reste utilisable hors-ligne (inférence côté client)

## SMS comme canal de secours

Sans internet du tout :
- Les alertes critiques sont envoyées par SMS via la passerelle opérateur
- L'agriculteur reçoit les alertes même sans données mobiles
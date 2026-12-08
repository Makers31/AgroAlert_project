# 🌾 AgroAlert

Application web & mobile d'alerte précoce pour les agriculteurs africains.

**Problème résolu :** Les petits agriculteurs n'ont pas accès à des prévisions météo localisées ni à des alertes de maladies des cultures, ce qui entraîne des pertes massives.

**Fonctionnalités principales :**

1. 🌦️ **Alertes météo hyper-locales** par SMS/notification (fonctionne sans internet requis)
2. 🦠 **Détection de maladies** via photo de la plante (IA embarquée, hors-ligne)
3. 📅 **Calendrier cultural intelligent** selon la zone géographique
4. 🛒 **Marché de vente directe** producteur → acheteur
5. 📱 **Mode hors-ligne complet** (PWA, stockage local, synchronisation différée)

---

## 🧠 Choix technologiques et justification

Le tableau ci-dessous présente la stack retenue et **pourquoi chaque technologie a été choisie** en fonction du contexte AgroAlert (agriculteurs africains, téléphones bas de gamme, connectivité intermittente, données mobiles coûteuses, mode hors-ligne critique).

| Couche | Technologie | Pourquoi ce choix ? |
|--------|-------------|---------------------|
| **Frontend** | **React 18 + TypeScript + Vite** | React offre un écosystème riche et une grande communauté. TypeScript apporte la sécurité de types (moins de bugs en production). Vite garantit un démarrage rapide et un build optimisé, même sur des réseaux lents. |
| **Styling UI** | **Tailwind CSS** | Framework utility-first, très léger, permet de construire une interface responsive adaptée aux petits écrans sans chargement de CSS inutile. |
| **Gestion d'état** | **Zustand** | Store léger et simple, idéal pour une application qui doit rester performante sur des appareils modestes. |
| **Requêtes API & cache** | **TanStack Query (React Query)** | Mise en cache automatique, revalidation en arrière-plan et gestion du hors-ligne côté client. |
| **Stockage local hors-ligne** | **IndexedDB via Dexie.js** | Base de données NoSQL côté navigateur. Permet de stocker les alertes, diagnostics, parcelles et produits pour consultation sans connexion. |
| **Build tool** | **Vite** | Serveur de développement instantané, build de production optimisé, compatibilité PWA. |
| **Backend** | **Node.js + Express (JavaScript)** | Stack JavaScript unifiée full-stack (frontend + backend), facile à recruter et à maintenir. Express est léger, mature et largement documenté. |
| **Authentification** | **JWT (jsonwebtoken) + bcryptjs** | Authentification stateless, adaptée aux APIs REST modernes. |
| **Base de données** | **PostgreSQL + PostGIS** | PostgreSQL pour la robustesse et la fiabilité. PostGIS pour les requêtes géospatiales (calendrier par zone, recherche de producteurs à proximité). |
| **ORM** | **Prisma** | Typage automatique, migrations simplifiées, excellente expérience développeur avec TypeScript/JavaScript. |
| **Cache & file d'attente** | **Redis** | File d'attente des SMS à envoyer en cas de coupure réseau, cache des données météo, gestion des sessions. |
| **IA embarquée** | **TensorFlow.js** | Inférence du modèle de détection de maladies **directement dans le navigateur**, sans envoyer d'image sur un serveur et **sans connexion internet**. Modèle léger (MobileNetV3 / EfficientNet-Lite converti). |
| **Entraînement IA** | **Python + TensorFlow/Keras** | Standard de l'industrie pour l'entraînement de modèles de vision par ordinateur. Conversion vers TensorFlow.js pour le déploiement côté client. |
| **PWA / hors-ligne** | **Workbox + Service Worker** | L'application s'installe sur l'écran d'accueil, se charge depuis le cache, et fonctionne totalement hors-ligne. |
| **Notifications push** | **Push API (navigateur)** | Alertes en temps réel quand le navigateur est ouvert et connecté. |
| **SMS (sans internet)** | **Africa's Talking / Twilio / Orange SMS API** | Passerelle SMS opérateur pour envoyer des alertes aux agriculteurs même sans data mobile. Africa's Talking est particulièrement adapté au marché africain. |
| **Données météo** | **Open-Meteo (gratuit)** | API météo gratuite avec prévisions par coordonnées GPS, bonne couverture de l'Afrique. |
| **Cartes & géolocalisation** | **React Leaflet + Leaflet** | Bibliothèque open-source, légère, adaptée à l'affichage de zones agricoles et de parcelles. |
| **Internationalisation** | **i18next** | Support du français, anglais et langues locales possibles (wolof, bambara, peul, etc.). |
| **Accessibilité vocale** | **Web Speech API** | Lecture des alertes pour les utilisateurs peu alphabétisés. |
| **Conteneurisation** | **Docker + Docker Compose** | Déploiement reproductible en local et en production, isolation des services (backend, DB, Redis). |
| **CI/CD** | **GitHub Actions** | Tests automatiques, build Docker, vérification de santé de l'API à chaque push. |
| **Hébergement frontend** | **Vercel / Netlify** | Hébergement statique gratuit ou peu coûteux, CDN mondial, déploiement automatique. |
| **Hébergement backend** | **Render / Railway / DigitalOcean / AWS** | Plateformes simples pour déployer l'API Node.js et la base PostgreSQL. |

### Pourquoi pas d'application mobile native ?

Une **PWA (Progressive Web App)** a été préférée à une application native (iOS/Android) pour les raisons suivantes :
- ❌ Pas de publication sur App Store / Google Play (barrière à l'entrée pour les utilisateurs)
- ❌ Maintenance de deux codebases (Swift/Kotlin)
- ✅ Installation en un clic depuis le navigateur
- ✅ Fonctionne hors-ligne grâce au Service Worker
- ✅ Mise à jour automatique sans intervention utilisateur
- ✅ Compatible avec les téléphones Android bas de gamme (Android Go)

---

## 🏗️ Architecture globale

```text
┌─────────────────────────────────────────────────────────────────────┐
│                    CLIENT WEB (React + TypeScript + PWA)            │
│  • Service Worker (Workbox) — cache & hors-ligne                    │
│  • IndexedDB (Dexie.js) — données locales (alertes, diagnostics)    │
│  • TensorFlow.js — détection maladie côté navigateur (hors-ligne)   │
│  • Push API — notifications si navigateur ouvert + internet         │
└─────────────────────────────────────────────────────────────────────┘
                              │ HTTPS / JSON (quand connecté)
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                   BACKEND API (Node.js + Express)                   │
│  • Auth (JWT) : agriculteur, acheteur, admin                        │
│  • Météo : appel API Open-Meteo                                     │
│  • Calendrier cultural : PostGIS (zones géographiques)              │
│  • Marché : produits, commandes, prix locaux                        │
│  • File d'attente SMS (Redis) : envoi différisé si réseau coupé     │
└─────────────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌───────────────┐   ┌─────────────────┐   ┌─────────────────┐
│ PostgreSQL    │   │ Redis           │   │ Passerelle SMS  │
│ + PostGIS     │   │ (cache, queue)  │   │ (Africa's       │
│               │   │                 │   │  Talking, Twilio)│
└───────────────┘   └─────────────────┘   └─────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │ Open-Meteo API  │
                    │ (météo locale)  │
                    └─────────────────┘
```

---

## 📁 Structure du repository

```
agroalert/
├── .github/
│   └── workflows/
│       └── ci-cd.yml                # Tests + build Docker automatiques
├── .env.example                     # Variables d'environnement (exemple)
├── .gitignore
├── .dockerignore
├── docker-compose.yml               # PostgreSQL + Redis + Backend
├── README.md
│
├── backend/                         # API Node.js + Express (JavaScript)
│   ├── src/
│   │   ├── config/         # db.js, redis.js, sms.js, env.js
│   │   ├── controllers/    # 7 contrôleurs (auth, weather, alerts, disease, parcels, market, admin)
│   │   ├── middleware/     # auth, errorHandler, validation (Zod), upload (multer)
│   │   ├── routes/         # 7 routeurs REST
│   │   ├── services/       # weather, sms, ai, market, sync (hors-ligne)
│   │   ├── utils/          # logger (winston), helpers (téléphone, géo)
│   │   └── validators/     # Schémas Zod (auth, weather, market)
│   ├── prisma/schema.prisma          # Schéma BDD (Users, Parcels, Diagnoses, Products, Orders, Alerts)
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   └── tests/
│
├── frontend/                        # Application Web React + TypeScript (Vite)
│   ├── src/
│   │   ├── components/   # Button, Input, Card, Modal, Navbar
│   │   ├── pages/        # Home, Login, Register, Dashboard, Weather, DiseaseDetection, Calendar, Market, Parcels
│   │   ├── hooks/        # useAuth, useWeather, useOffline, useDisease
│   │   ├── services/     # api (axios), db (Dexie/IndexedDB), smsService, pushService
│   │   ├── store/        # Zustand (user, alerts, market)
│   │   ├── types/        # Interfaces TypeScript
│   │   ├── lib/          # tf.ts (TensorFlow.js), dexie.ts (IndexedDB)
│   │   ├── App.tsx, main.tsx, index.css
│   │   └── vite-env.d.ts
│   ├── public/
│   │   ├── sw.js                          # Service Worker (PWA hors-ligne)
│   │   ├── manifest.json                  # Manifest PWA
│   │   └── models/                        # Modèle IA TensorFlow.js (placeholder)
│   ├── package.json, tsconfig.json, vite.config.ts, tailwind.config.js
│   └── index.html
│
├── ai-model/                        # Entraînement & conversion IA (Python)
│   ├── src/train.py                   # Entraînement MobileNetV3 (PlantVillage)
│   ├── src/convert_to_tfjs.py         # Conversion Keras → TensorFlow.js
│   ├── requirements.txt, Dockerfile, README.md
│
├── docs/
│   ├── API.md                       # Documentation des endpoints REST
│   ├── DATABASE.md                  # Schéma PostgreSQL + PostGIS
│   ├── DEPLOYMENT.md                # Déploiement production
│   └── OFFLINE.md                   # Stratégie hors-ligne
│
└── LICENSE
```

---

## 🛠️ Installation & lancement

### Prérequis

- **Node.js** >= 18
- **Docker** & **Docker Compose** (recommandé)
- **PostgreSQL** + **Redis** (si pas d'utilisation de Docker)

### 1. Cloner le repository

```bash
git clone <repository-url>
cd agroalert
```

### 2. Variables d'environnement

```bash
cp .env.example .env
```

Puis éditez le fichier `.env` avec vos propres valeurs (clés SMS, JWT secret, URL météo, etc.).

### 3. Lancement avec Docker Compose (recommandé)

```bash
docker-compose up -d
```

Cela démarre :
- **PostgreSQL + PostGIS** sur le port `5432`
- **Redis** sur le port `6379`
- **Backend API** sur le port `5000`

Vérifiez que l'API répond : `curl http://localhost:5000/health`

### 4. Initialisation de la base de données (Prisma)

```bash
cd backend
npm install
npx prisma migrate dev
npx prisma generate
```

### 5. Lancement du frontend

```bash
cd frontend
npm install
npm run dev
```

L'application sera accessible sur `http://localhost:5173`.

---

## ⚙️ Variables d'environnement (`.env`)

| Variable | Description | Exemple |
|----------|-------------|---------|
| `PORT` | Port du backend | `5000` |
| `CLIENT_URL` | URL du frontend | `http://localhost:5173` |
| `DATABASE_URL` | Connexion PostgreSQL | `postgresql://user:pass@localhost:5432/agroalert` |
| `REDIS_URL` | Connexion Redis | `redis://localhost:6379` |
| `JWT_SECRET` | Secret pour les tokens JWT | `change_this_in_production` |
| `JWT_EXPIRES_IN` | Durée de validité des tokens | `7d` |
| `AFRICAS_TALKING_API_KEY` | Clé API Africa's Talking | `votre_cle_api` |
| `AFRICAS_TALKING_USERNAME` | Identifiant Africa's Talking | `votre_username` |
| `SMS_SENDER_ID` | Expéditeur des SMS | `AGROALERT` |
| `WEATHER_API_BASE_URL` | URL API météo | `https://api.open-meteo.com/v1` |
| `WEATHER_API_KEY` | Clé API météo (si payant) | `optionnel` |
| `VAPID_PUBLIC_KEY` | Clé publique Push Notifications | `votre_cle_vapid` |
| `VAPID_PRIVATE_KEY` | Clé privée Push Notifications | `votre_cle_vapid` |
| `NODE_ENV` | Environnement | `development` / `production` |

---

## 🧪 Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test -- --run
```

Les tests sont exécutés automatiquement via **GitHub Actions** à chaque push/pull request.

---

## 🚀 Déploiement production

### Frontend (Vercel / Netlify)

```bash
cd frontend
npm install
npm run build
# Déployer le dossier dist/
```

### Backend (Render / Railway / DigitalOcean / AWS)

```bash
cd backend
npm install --production
npm start
```

### Base de données

Utiliser un PostgreSQL managé avec l'extension **PostGIS** activée (ex: Supabase, Neon, AWS RDS, DigitalOcean Managed DB).

### SMS en production

Configurer un provider SMS selon le pays cible :
- **Africa's Talking** (recommandé pour l'Afrique de l'Ouest/Centre)
- **Twilio** (coverage mondiale, plus coûteux)
- **Orange SMS API** (Afrique francophone)

---

## 📱 Fonctionnalités détaillées

| # | Fonctionnalité | Détail technique |
|---|---------------|------------------|
| 1 | **Alertes météo hyper-locales** | Récupération GPS → appel API météo → notification Push ou SMS via passerelle opérateur. Historique consultable hors-ligne. |
| 2 | **Détection de maladies (IA)** | Photo de la plante → TensorFlow.js infère localement → résultat immédiat sans internet. Fallback API cloud si connecté. |
| 3 | **Calendrier cultural intelligent** | Zone géographique + date + données météo historiques → recommandations de semis/traitements/récolte. Stocké localement. |
| 4 | **Marché producteur → acheteur** | Catalogue produits, géolocalisation vendeurs, commandes, notifications SMS de confirmation. |
| 5 | **Mode hors-ligne complet** | PWA + Service Worker + IndexedDB. Toutes les actions critiques sont en file d'attente et synchronisées au retour de la connexion. |

---

## 🤝 Contribution

Les pull requests sont les bienvenus. Pour des changements majeurs, veuillez ouvrir une issue d'abord pour discuter de ce que vous souhaitez modifier.

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/ma-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'feat: ajoute ma fonctionnalite'`)
4. Poussez la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier `LICENSE` pour plus de détails.

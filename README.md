# AgroAlert

Application web & mobile pour les agriculteurs africains — Alertes météo hyper-locales, détection de maladies des cultures par IA, calendrier cultural intelligent, marché producteur → acheteur, mode hors-ligne complet.

## 🚀 Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| Backend | Node.js + Express (JavaScript) |
| Base de données | PostgreSQL + PostGIS |
| Cache / File d'attente | Redis |
| Stockage local hors-ligne | IndexedDB (Dexie.js) |
| IA embarquée | TensorFlow.js |
| PWA / hors-ligne | Workbox + Service Worker |
| SMS | Africa's Talking / Twilio / Orange SMS API |
| Conteneurisation | Docker + Docker Compose |

## 📁 Structure du repository

```
agroalert/
├── backend/          # API Node.js + Express
├── frontend/         # Application Web React + TypeScript
├── ai-model/         # Entraînement & conversion IA (Python)
├── docs/             # Documentation
├── docker-compose.yml
└── .env.example
```

## 🛠️ Installation & lancement

### Prérequis
- Node.js >= 18
- Docker & Docker Compose
- PostgreSQL & Redis (si pas de Docker)

### 1. Variables d'environnement
```bash
cp .env.example .env
# Éditer .env avec vos propres valeurs
```

### 2. Lancement avec Docker Compose (recommandé)
```bash
docker-compose up -d
```

Cela démarre :
- **PostgreSQL + PostGIS** sur le port 5432
- **Redis** sur le port 6379
- **Backend API** sur le port 5000

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

L'application sera accessible sur `http://localhost:5173`.

### 4. Initialisation de la base de données (Prisma)
```bash
cd backend
npm install
npx prisma migrate dev
npx prisma generate
```

## 🧪 Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 📄 Documentation

- `docs/API.md` — Documentation des endpoints REST
- `docs/DATABASE.md` — Schéma PostgreSQL + PostGIS
- `docs/DEPLOYMENT.md` — Déploiement production
- `docs/OFFLINE.md` — Stratégie hors-ligne

## 📱 Fonctionnalités

1. **Alertes météo hyper-locales** par SMS/notification (fonctionne sans internet via SMS opérateur)
2. **Détection de maladies** via photo de la plante (IA embarquée TensorFlow.js, hors-ligne)
3. **Calendrier cultural intelligent** selon la zone géographique
4. **Marché de vente directe** producteur → acheteur
5. **Mode hors-ligne complet** (PWA, IndexedDB, synchronisation différée)

## 🤝 Contribution

Les pull requests sont les bienvenus. Pour des changements majeurs, veuillez ouvrir une issue d'abord pour discuter de ce que vous souhaitez modifier.

## 📄 Licence

MIT

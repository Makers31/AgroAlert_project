# Déploiement — AgroAlert

## Développement local (Docker Compose)

```bash
docker-compose up -d
```

## Production

### Frontend (Vercel / Netlify)
```bash
cd frontend
npm install
npm run build
# Déployer le dossier dist/
```

### Backend (Render / Railway / AWS)
```bash
cd backend
npm install --production
npm start
```

### Variables d'environnement production
Copier `.env.example` vers `.env` et définir :
- `DATABASE_URL` (PostgreSQL managé)
- `REDIS_URL` (Redis managé)
- `JWT_SECRET` (secret fort)
- `AFRICAS_TALKING_API_KEY` / `AFRICAS_TALKING_USERNAME`
- `CLIENT_URL` (URL du frontend en production)

### SMS en production
Configurer un provider SMS : Africa's Talking, Twilio, ou Orange SMS API selon le pays cible.
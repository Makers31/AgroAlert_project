# Database Schema — AgroAlert

## PostgreSQL + PostGIS

### Tables

| Table | Description |
|-------|-------------|
| `users` | Agriculteurs, acheteurs, administrateurs |
| `parcels` | Parcelles agricoles (culture, superficie, date de semis) |
| `disease_diagnoses` | Résultats de détection de maladies (IA) |
| `products` | Produits sur le marché producteur → acheteur |
| `orders` | Commandes passées par les acheteurs |
| `alerts` | Alertes météo, maladie, marché, générales |

### Key relationships

- `users` → `parcels` (1:N)
- `users` → `disease_diagnoses` (1:N)
- `users` → `products` (1:N)
- `users` → `orders` (1:N as buyer)
- `products` → `orders` (1:N)
- `parcels` → `disease_diagnoses` (1:N)
- `users` → `alerts` (1:N)

### Migrations

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

### PostGIS extension

If you need geospatial queries (nearby farmers, zone-based alerts), enable PostGIS:

```sql
CREATE EXTENSION IF NOT EXISTS postgis;
```
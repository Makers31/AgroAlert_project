import { db, Alert, DiseaseDiagnosis, Parcel, Product } from "@/lib/dexie";

/**
 * Service de stockage local hors-ligne (IndexedDB via Dexie)
 * Permet de lire/écrire les données même sans connexion internet.
 */

// --- Alertes ---
export const saveAlertOffline = (alert: Omit<Alert, "id">) =>
  db.alerts.add({ ...alert, synced: false, createdAt: new Date() });

export const getAlertsOffline = () => db.alerts.orderBy("createdAt").reverse().toArray();

export const markAlertSynced = (id: number) => db.alerts.update(id, { synced: true });

// --- Diagnostics maladie ---
export const saveDiagnosisOffline = (diagnosis: Omit<DiseaseDiagnosis, "id">) =>
  db.diagnoses.add({ ...diagnosis, synced: false, createdAt: new Date() });

export const getDiagnosesOffline = () =>
  db.diagnoses.orderBy("createdAt").reverse().toArray();

// --- Parcelles ---
export const saveParcelOffline = (parcel: Omit<Parcel, "id">) =>
  db.parcels.add({ ...parcel, synced: false, createdAt: new Date() });

export const getParcelsOffline = () => db.parcels.orderBy("createdAt").reverse().toArray();

// --- Produits marché ---
export const saveProductOffline = (product: Omit<Product, "id">) =>
  db.products.add({ ...product, synced: false, createdAt: new Date() });

export const getProductsOffline = () =>
  db.products.orderBy("createdAt").reverse().toArray();

// --- Synchronisation ---
export const getUnsyncedAlerts = () => db.alerts.where("synced").equals(false).toArray();
export const getUnsyncedDiagnoses = () => db.diagnoses.where("synced").equals(false).toArray();
export const getUnsyncedParcels = () => db.parcels.where("synced").equals(false).toArray();
export const getUnsyncedProducts = () => db.products.where("synced").equals(false).toArray();
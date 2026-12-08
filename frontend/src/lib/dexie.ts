import Dexie, { Table } from "dexie";

export interface Alert {
  id?: number;
  title: string;
  message: string;
  type: string;
  phone?: string;
  createdAt: Date;
  synced: boolean;
}

export interface DiseaseDiagnosis {
  id?: number;
  plantType: string;
  disease: string;
  confidence: number;
  recommendation?: string;
  imageUrl?: string;
  createdAt: Date;
  synced: boolean;
}

export interface Parcel {
  id?: number;
  name: string;
  cropType: string;
  location: string;
  areaHectares?: number;
  plantingDate?: Date;
  createdAt: Date;
  synced: boolean;
}

export interface Product {
  id?: number;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl?: string;
  createdAt: Date;
  synced: boolean;
}

export class AgroAlertDB extends Dexie {
  alerts!: Table<Alert>;
  diagnoses!: Table<DiseaseDiagnosis>;
  parcels!: Table<Parcel>;
  products!: Table<Product>;

  constructor() {
    super("AgroAlertDB");
    this.version(1).stores({
      alerts: "++id, createdAt, synced",
      diagnoses: "++id, createdAt, synced",
      parcels: "++id, createdAt, synced",
      products: "++id, createdAt, synced",
    });
  }
}

export const db = new AgroAlertDB();
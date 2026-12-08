export interface Parcel {
  id: string;
  name: string;
  cropType: string;
  location: string;
  areaHectares?: number;
  plantingDate?: string;
  createdAt: string;
}

export interface CreateParcelInput {
  name: string;
  cropType: string;
  location: string;
  areaHectares?: number;
  plantingDate?: string;
}
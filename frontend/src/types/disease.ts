export interface DiseaseDiagnosis {
  id: string;
  plantType: string;
  disease: string;
  confidence: number;
  recommendation?: string;
  imageUrl?: string;
  createdAt: string;
}

export interface PlantImage {
  file: File;
  preview: string;
}
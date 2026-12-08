import { useState } from "react";
import { predictDisease, loadDiseaseModel } from "@/lib/tf";
import { saveDiagnosisOffline } from "@/services/db";

export interface DiagnosisResult {
  label: string;
  confidence: number;
}

export const useDisease = () => {
  const [loading, setLoading] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  useEffect(() => {
    loadDiseaseModel()
      .then(() => setModelLoaded(true))
      .catch(() => setModelLoaded(false));
  }, []);

  const analyzeImage = async (imageElement: HTMLImageElement) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const prediction = await predictDisease(imageElement);
      if (prediction) {
        setResult(prediction);
        await saveDiagnosisOffline({
          plantType: "unknown",
          disease: prediction.label,
          confidence: prediction.confidence,
          recommendation: prediction.label === "healthy" ? "Aucun traitement nécessaire" : "Consulter un spécialiste",
        });
      }
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'analyse");
    } finally {
      setLoading(false);
    }
  };

  return { analyzeImage, loading, modelLoaded, error, result };
};
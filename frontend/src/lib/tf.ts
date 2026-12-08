import * as tf from "@tensorflow/tfjs";

let model: tf.GraphModel | null = null;
let isLoading = false;
let loadError: string | null = null;

/**
 * Charge le modèle TensorFlow.js pour la détection de maladies des plantes.
 * Le modèle est stocké dans /public/models/ et fonctionne hors-ligne une fois mis en cache.
 */
export const loadDiseaseModel = async (): Promise<tf.GraphModel | null> => {
  if (model) return model;
  if (isLoading) {
    // Attendre que le chargement en cours termine
    while (isLoading) {
      await new Promise((r) => setTimeout(r, 100));
    }
    return model;
  }

  isLoading = true;
  try {
    model = await tf.loadGraphModel("/models/model.json");
    console.log("✅ Modèle IA chargé (hors-ligne disponible)");
    return model;
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Erreur inconnue";
    console.error("❌ Erreur chargement modèle IA:", loadError);
    return null;
  } finally {
    isLoading = false;
  }
};

/**
 * Analyse une image (HTMLImageElement) et retourne la prédiction de maladie.
 */
export const predictDisease = async (
  image: HTMLImageElement
): Promise<{ label: string; confidence: number } | null> => {
  if (!model) {
    const m = await loadDiseaseModel();
    if (!m) return null;
  }

  const img = tf.browser.fromPixels(image);
  const resized = tf.image.resizeBilinear(img, [224, 224]);
  const normalized = resized.div(255.0);
  const batched = normalized.expandDims(0);

  const prediction = (model as tf.GraphModel).predict(batched) as tf.Tensor;
  const scores = await prediction.array() as number[][];

  tf.dispose([img, resized, normalized, batched, prediction]);

  const labels = ["healthy", "diseased"];
  const maxIndex = scores[0].indexOf(Math.max(...scores[0]));

  return {
    label: labels[maxIndex] || "unknown",
    confidence: scores[0][maxIndex],
  };
};

export { loadError };
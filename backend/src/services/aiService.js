/**
 * AI Service - Disease detection
 * 
 * Primary: TensorFlow.js on the client side (offline)
 * Fallback: Cloud API call when online and client-side inference is uncertain
 */

// Call external AI API for disease detection (fallback when online)
const analyzeImageRemotely = async (imageBuffer) => {
  // Placeholder: integrate with a Python FastAPI service or cloud AI
  console.log("AI remote analysis called (placeholder)");
  return {
    disease: "healthy",
    confidence: 0.95,
    recommendation: "No treatment needed",
  };
};

module.exports = { analyzeImageRemotely };
const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");
const { analyzeImageRemotely } = require("../services/aiService");

// @desc    Save disease detection result
// @route   POST /api/disease
// @access  Private
const saveDiagnosis = asyncHandler(async (req, res) => {
  const { plantType, disease, confidence, recommendation, imageUrl, parcelId } = req.body;

  // If no disease provided, attempt remote AI analysis (fallback)
  let finalDisease = disease;
  let finalConfidence = confidence || 0;
  let finalRecommendation = recommendation;

  if (!finalDisease && imageUrl) {
    try {
      const aiResult = await analyzeImageRemotely(Buffer.from(imageUrl.split(",")[1] || "", "base64"));
      finalDisease = aiResult.disease || "unknown";
      finalConfidence = aiResult.confidence || 0;
      finalRecommendation = aiResult.recommendation || "Consult a local agronomist";
    } catch (aiErr) {
      console.warn("AI analysis failed:", aiErr.message);
      finalDisease = "unknown";
      finalConfidence = 0;
      finalRecommendation = "AI analysis unavailable - please consult a local expert";
    }
  }

  const diagnosis = await prisma.diseaseDiagnosis.create({
    data: {
      plantType,
      disease: finalDisease,
      confidence: finalConfidence,
      recommendation: finalRecommendation,
      imageUrl,
      parcelId: parcelId || null,
      userId: req.user.id,
    },
  });

  // If high confidence disease detected, create an alert
  if (finalConfidence >= 0.7 && finalDisease !== "healthy") {
    await prisma.alert.create({
      data: {
        title: `Disease detected: ${finalDisease}`,
        message: `A potential ${finalDisease} was detected on your ${plantType} parcel with ${(finalConfidence * 100).toFixed(0)}% confidence.`,
        type: "disease",
        userId: req.user.id,
      },
    });
  }

  res.status(201).json(diagnosis);
});

// @desc    Get disease diagnosis history
// @route   GET /api/disease
// @access  Private
const getDiagnoses = asyncHandler(async (req, res) => {
  const diagnoses = await prisma.diseaseDiagnosis.findMany({
    where: { userId: req.user.id },
    include: {
      parcel: {
        select: { id: true, name: true, cropType: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  res.json(diagnoses);
});

module.exports = { saveDiagnosis, getDiagnoses };
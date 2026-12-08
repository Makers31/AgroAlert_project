const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");

// @desc    Save disease detection result
// @route   POST /api/disease
// @access  Private
const saveDiagnosis = asyncHandler(async (req, res) => {
  const { plantType, disease, confidence, recommendation, imageUrl, parcelId } = req.body;

  const diagnosis = await prisma.diseaseDiagnosis.create({
    data: {
      plantType,
      disease,
      confidence: confidence || 0,
      recommendation,
      imageUrl,
      parcelId,
      userId: req.user.id,
    },
  });

  res.status(201).json(diagnosis);
});

// @desc    Get disease diagnosis history
// @route   GET /api/disease
// @access  Private
const getDiagnoses = asyncHandler(async (req, res) => {
  const diagnoses = await prisma.diseaseDiagnosis.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(diagnoses);
});

module.exports = { saveDiagnosis, getDiagnoses };
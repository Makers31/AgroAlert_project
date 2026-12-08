const { z } = require("zod");

const diagnosisSchema = z.object({
  plantType: z.string().min(1, "Plant type is required"),
  disease: z.string().min(1, "Disease name is required"),
  confidence: z.number().min(0).max(1).optional(),
  recommendation: z.string().optional(),
  imageUrl: z.string().url().optional(),
  parcelId: z.string().optional(),
});

module.exports = { diagnosisSchema };
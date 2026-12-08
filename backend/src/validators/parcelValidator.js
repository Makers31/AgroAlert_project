const { z } = require("zod");

const parcelSchema = z.object({
  name: z.string().min(1, "Parcel name is required"),
  cropType: z.string().min(1, "Crop type is required"),
  location: z.string().min(1, "Location is required"),
  areaHectares: z.string().optional().refine((val) => !val || !isNaN(parseFloat(val)), {
    message: "Valid area is required",
  }),
  plantingDate: z.string().optional().refine((val) => !val || !isNaN(Date.parse(val)), {
    message: "Valid planting date is required",
  }),
});

module.exports = { parcelSchema };
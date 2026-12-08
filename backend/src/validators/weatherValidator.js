const { z } = require("zod");

const weatherQuerySchema = z.object({
  lat: z.string().refine((val) => !isNaN(parseFloat(val)), {
    message: "Latitude must be a number",
  }),
  lon: z.string().refine((val) => !isNaN(parseFloat(val)), {
    message: "Longitude must be a number",
  }),
});

module.exports = { weatherQuerySchema };
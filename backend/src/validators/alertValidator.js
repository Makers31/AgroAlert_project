const { z } = require("zod");

const alertSchema = z.object({
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  type: z.enum(["weather", "disease", "market", "general"]),
  phone: z.string().optional(),
});

module.exports = { alertSchema };
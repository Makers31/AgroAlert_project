const { z } = require("zod");

const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: "Valid price is required",
  }),
  quantity: z.string().refine((val) => !isNaN(parseInt(val)) && parseInt(val) > 0, {
    message: "Valid quantity is required",
  }),
  category: z.string().min(1, "Category is required"),
  imageUrl: z.string().url().optional(),
});

module.exports = { productSchema };
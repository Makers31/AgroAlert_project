const express = require("express");
const { getProducts, createProduct, createOrder, getSuggestedPrice, getNearby } = require("../controllers/marketController");
const { protect } = require("../middleware/auth");
const { validate } = require("../middleware/validation");
const { productSchema } = require("../validators/marketValidator");

const router = express.Router();

router.get("/", getProducts);
router.post("/", protect, validate(productSchema), createProduct);
router.post("/orders", protect, createOrder);
router.get("/suggested-price", getSuggestedPrice);
router.get("/nearby", protect, getNearby);

module.exports = router;
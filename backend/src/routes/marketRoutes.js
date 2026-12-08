const express = require("express");
const { getProducts, createProduct, createOrder } = require("../controllers/marketController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", getProducts);
router.post("/", protect, createProduct);
router.post("/orders", protect, createOrder);

module.exports = router;
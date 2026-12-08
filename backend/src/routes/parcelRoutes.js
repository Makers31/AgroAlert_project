const express = require("express");
const { getParcels, createParcel } = require("../controllers/parcelController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, getParcels);
router.post("/", protect, createParcel);

module.exports = router;
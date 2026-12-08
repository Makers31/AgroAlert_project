const express = require("express");
const { getParcels, createParcel } = require("../controllers/parcelController");
const { protect } = require("../middleware/auth");
const { validate } = require("../middleware/validation");
const { parcelSchema } = require("../validators/parcelValidator");

const router = express.Router();

router.get("/", protect, getParcels);
router.post("/", protect, validate(parcelSchema), createParcel);

module.exports = router;
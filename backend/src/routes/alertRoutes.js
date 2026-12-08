const express = require("express");
const { getAlerts, createAlert } = require("../controllers/alertController");
const { protect } = require("../middleware/auth");
const { validate } = require("../middleware/validation");
const { alertSchema } = require("../validators/alertValidator");

const router = express.Router();

router.get("/", protect, getAlerts);
router.post("/", protect, validate(alertSchema), createAlert);

module.exports = router;
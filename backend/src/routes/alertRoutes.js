const express = require("express");
const { getAlerts, createAlert } = require("../controllers/alertController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, getAlerts);
router.post("/", protect, createAlert);

module.exports = router;
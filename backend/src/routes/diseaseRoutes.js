const express = require("express");
const { saveDiagnosis, getDiagnoses } = require("../controllers/diseaseController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, saveDiagnosis);
router.get("/", protect, getDiagnoses);

module.exports = router;
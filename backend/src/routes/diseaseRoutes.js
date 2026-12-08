const express = require("express");
const { saveDiagnosis, getDiagnoses } = require("../controllers/diseaseController");
const { protect } = require("../middleware/auth");
const { validate } = require("../middleware/validation");
const { diagnosisSchema } = require("../validators/diseaseValidator");

const router = express.Router();

router.post("/", protect, validate(diagnosisSchema), saveDiagnosis);
router.get("/", protect, getDiagnoses);

module.exports = router;
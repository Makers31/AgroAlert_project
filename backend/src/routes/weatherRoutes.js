const express = require("express");
const { getWeather } = require("../controllers/weatherController");
const { protect } = require("../middleware/auth");
const { validate, z } = require("../middleware/validation");
const { weatherQuerySchema } = require("../validators/weatherValidator");

const router = express.Router();

router.get(
  "/",
  protect,
  validate(weatherQuerySchema),
  getWeather
);

module.exports = router;
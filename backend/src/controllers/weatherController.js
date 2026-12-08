const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");

// @desc    Get weather forecast for a location
// @route   GET /api/weather
// @access  Private
const getWeather = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    res.status(400);
    throw new Error("Latitude and longitude are required");
  }

  // In production, call external weather API here
  // For now, return mock data
  const weather = {
    latitude: parseFloat(lat),
    longitude: parseFloat(lon),
    temperature: 28,
    humidity: 75,
    condition: "Partly cloudy",
    forecast: "Rain expected tomorrow",
    alert: "High humidity - monitor for fungal diseases",
    updatedAt: new Date(),
  };

  res.json(weather);
});

module.exports = { getWeather };
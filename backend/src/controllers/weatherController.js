const asyncHandler = require("express-async-handler");
const { prisma } = require("../config/db");
const { getWeatherForecast } = require("../services/weatherService");
const { weatherQuerySchema } = require("../validators/weatherValidator");
const { validate } = require("../middleware/validation");

// @desc    Get weather forecast for a location
// @route   GET /api/weather
// @access  Private
const getWeather = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;

  // Validate query params
  const { error } = weatherQuerySchema.safeParse({ lat, lon });
  if (error) {
    res.status(400);
    throw new Error("Latitude and longitude must be valid numbers");
  }

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lon);

  // Call external Open-Meteo API
  const weatherData = await getWeatherForecast(latitude, longitude);

  if (!weatherData) {
    // Fallback: return mock data if API fails
    res.json({
      latitude,
      longitude,
      temperature: 28,
      humidity: 75,
      condition: "Partly cloudy",
      forecast: "Rain expected tomorrow",
      alert: "High humidity - monitor for fungal diseases",
      updatedAt: new Date(),
      source: "fallback",
    });
    return;
  }

  const current = weatherData.current_weather || {};
  const hourly = weatherData.hourly || {};

  // Extract current temperature and condition
  const temperature = current.temperature !== undefined ? current.temperature : null;
  const humidity =
    hourly.relative_humidity_2m &&
    hourly.relative_humidity_2m.length > 0
      ? hourly.relative_humidity_2m[0]
      : null;

  // Determine weather condition from weathercode (Open-Meteo codes)
  const weathercode = current.weathercode !== undefined ? current.weathercode : 0;
  const condition = getWeatherCondition(weathercode);

  // Generate alert based on conditions
  let alert = "OK";
  if (humidity && humidity > 80) {
    alert = "High humidity - monitor for fungal diseases";
  } else if (temperature && temperature > 35) {
    alert = "High temperature - ensure adequate irrigation";
  }

  res.json({
    latitude,
    longitude,
    temperature,
    humidity,
    condition,
    forecast: current.windspeed !== undefined
      ? `Wind ${current.windspeed} km/h`
      : "No forecast available",
    alert,
    updatedAt: new Date(),
    source: "open-meteo",
  });
});

// Map Open-Meteo weathercode to human-readable condition
function getWeatherCondition(code) {
  const conditions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail",
  };
  return conditions[code] || "Unknown";
}

module.exports = { getWeather };
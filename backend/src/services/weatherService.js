const axios = require("axios");
const env = require("../config/env");

// Get weather forecast from external API (Open-Meteo)
const getWeatherForecast = async (latitude, longitude) => {
  try {
    const response = await axios.get(`${env.weather.baseUrl}/forecast`, {
      params: {
        latitude,
        longitude,
        current_weather: true,
        hourly: ["temperature_2m", "relative_humidity_2m", "precipitation_probability"],
        timezone: "auto",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Weather API error:", error.message);
    return null;
  }
};

module.exports = { getWeatherForecast };
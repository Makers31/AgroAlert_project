import { useState, useEffect } from "react";
import { api } from "@/services/api";

export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  forecast: string;
  alert?: string;
}

export const useWeather = (lat?: number, lon?: number) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lat || !lon) return;

    const fetchWeather = async () => {
      setLoading(true);
      try {
        const response = await api.get("/weather", { params: { lat, lon } });
        setWeather(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch weather");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon]);

  return { weather, loading, error };
};
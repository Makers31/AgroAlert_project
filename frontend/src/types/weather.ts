export interface WeatherData {
  latitude: number;
  longitude: number;
  temperature: number;
  humidity: number;
  condition: string;
  forecast: string;
  alert?: string;
  updatedAt: string;
}

export interface WeatherAlert {
  type: "weather" | "disease" | "market" | "general";
  title: string;
  message: string;
  phone?: string;
}
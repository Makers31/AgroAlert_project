import React, { useState, useEffect } from "react";
import { useWeather } from "@/hooks/useWeather";
import { useOffline } from "@/hooks/useOffline";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export const Weather = () => {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const { weather, loading, error } = useWeather(location?.lat, location?.lon);
  const { isOnline } = useOffline();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          });
        },
        () => {
          setLocation({ lat: 5.36, lon: -4.03 }); // Default: Abidjan, Côte d'Ivoire
        }
      );
    } else {
      setLocation({ lat: 5.36, lon: -4.03 });
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Alertes Météo</h1>
        <p className="text-agro-dark/60">
          Prévisions hyper-locales pour votre zone géographique.
        </p>
      </div>

      <div className="flex gap-2 mb-6">
        <Button variant="secondary" onClick={() => navigator.geolocation?.getCurrentPosition((pos) => setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }))}>
          📍 Utiliser ma position
        </Button>
        {!isOnline && <span className="px-3 py-1 rounded bg-agro-red/10 text-agro-red text-xs">Hors-ligne</span>}
      </div>

      <Card>
        {!loading && weather ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-agro-dark">{weather.temperature}°C</div>
              <div className="text-agro-dark/60 text-sm">Température</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-agro-dark">{weather.humidity}%</div>
              <div className="text-agro-dark/60 text-sm">Humidité</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-agro-dark">{weather.condition}</div>
              <div className="text-agro-dark/60 text-sm">Condition</div>
            </div>
            <div>
              <div className="text-lg font-bold text-agro-dark">{weather.alert || "OK"}</div>
              <div className="text-agro-dark/60 text-sm">Statut</div>
            </div>
          </div>
          <div className="mt-6 p-4 rounded-lg bg-blue-50 text-blue-800 text-sm">
            {weather.forecast}
          </div>
        ) : loading ? (
          <div className="text-center py-8">Chargement...</div>
        ) : (
          <div className="text-center py-8 text-agro-red">{error}</div>
        )}
      </Card>

      <div className="card">
        <h3 className="text-lg font-bold text-agro-dark mb-4">⚠️ Alertes SMS</h3>
        <p className="text-agro-dark/60 mb-4">
          Recevez des alertes météo par SMS même sans connexion internet sur votre téléphone.
        </p>
        <Button variant="primary">S'abonner aux alertes SMS</Button>
      </div>
    </div>
  );
};
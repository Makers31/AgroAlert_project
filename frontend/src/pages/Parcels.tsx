import React, { useState, useEffect } from "react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { api } from "@/services/api";
import {
  saveParcelOffline,
  getParcelsOffline,
  getUnsyncedParcels,
} from "@/services/db";
import { useOffline } from "@/hooks/useOffline";
import { useUserStore } from "@/store/useUserStore";

export const Parcels = () => {
  const [name, setName] = useState("");
  const [cropType, setCropType] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [parcels, setParcels] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { isOnline } = useOffline();
  const { user } = useUserStore();

  useEffect(() => {
    loadParcels();
  }, [isOnline, user]);

  const loadParcels = async () => {
    setLoading(true);
    try {
      if (isOnline) {
        const response = await api.get("/parcels");
        setParcels(response.data);
      } else {
        const localParcels = await getParcelsOffline();
        setParcels(
          localParcels.map((p) => ({ ...p, id: p.id?.toString(), synced: p.synced }))
        );
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load parcels");
      try {
        const localParcels = await getParcelsOffline();
        setParcels(
          localParcels.map((p) => ({ ...p, id: p.id?.toString(), synced: p.synced }))
        );
      } catch (dbErr) {
        setError("Failed to load parcels (offline)");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddParcel = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const parcelData = {
      name,
      cropType,
      location,
      areaHectares: area ? parseFloat(area) : null,
      plantingDate: null,
      userId: user?.id,
    };

    try {
      if (isOnline) {
        const response = await api.post("/parcels", parcelData);
        setParcels([response.data, ...parcels]);
      } else {
        await saveParcelOffline({
          name,
          cropType,
          location,
          areaHectares: area ? parseFloat(area) : null,
          plantingDate: null,
        });
        setParcels([
          { ...parcelData, id: Date.now().toString(), synced: false },
          ...parcels,
        ]);
      }
      setName("");
      setCropType("");
      setLocation("");
      setArea("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to add parcel");
    }
  };

  useEffect(() => {
    if (isOnline) {
      const syncParcels = async () => {
        try {
          const unsynced = await getUnsyncedParcels();
          for (const parcel of unsynced) {
            await api.post("/parcels", {
              name: parcel.name,
              cropType: parcel.cropType,
              location: parcel.location,
              areaHectares: parcel.areaHectares,
              plantingDate: parcel.plantingDate,
            });
          }
          loadParcels();
        } catch (err) {
          console.error("Sync parcels failed:", err);
        }
      };
      syncParcels();
    }
  }, [isOnline]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Mes Parcelles</h1>
        <p className="text-agro-dark/60">
          Gérez vos parcelles agricoles pour un calendrier cultural personnalisé.
        </p>
      </div>

      {!isOnline && (
        <div className="px-3 py-2 rounded bg-amber-100 text-amber-800 text-xs border border-amber-200">
          Mode hors-ligne : les parcelles seront synchronisées à la reconnexion.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-bold text-agro-dark mb-4">➕ Nouvelle parcelle</h2>
          <form onSubmit={handleAddParcel} className="space-y-4">
            <Input
              label="Nom de la parcelle"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Type de culture (Maïs, Riz, Cacao...)"
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              required
            />
            <Input
              label="Lieu / Zone géographique"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
            <Input
              label="Superficie (hectares)"
              type="number"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
            {error && <p className="text-sm text-agro-red">{error}</p>}
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={loading}
            >
              Enregistrer
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-agro-dark mb-4">📋 Vos parcelles</h2>
          {loading ? (
            <div className="text-center py-8">Chargement...</div>
          ) : parcels.length === 0 ? (
            <p className="text-agro-dark/60 text-center py-8">
              Aucune parcelle enregistrée.<br />
              Ajoutez votre première parcelle ci-dessus.
            </p>
          ) : (
            <div className="space-y-3">
              {parcels.map((parcel) => (
                <div
                  key={parcel.id || Date.now()}
                  className={`p-4 rounded-lg border flex justify-between items-start ${
                    parcel.synced === false ? "bg-amber-50 border-amber-200" : "bg-white border-agro-light/50"
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-agro-dark">{parcel.name}</h4>
                    <p className="text-sm text-agro-dark/60">{parcel.cropType}</p>
                    <p className="text-sm text-agro-dark/60">{parcel.location}</p>
                    {parcel.areaHectares && (
                      <p className="text-sm text-agro-dark/60">
                        {parcel.areaHectares} ha
                      </p>
                    )}
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    parcel.synced === false ? "bg-amber-100 text-amber-700" : "bg-agro-green/10 text-agro-green"
                  }`}>
                    {parcel.synced === false ? "En attente" : "Synchronisé"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

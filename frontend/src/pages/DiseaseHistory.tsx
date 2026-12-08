import React, { useState, useEffect } from "react";
import { Card } from "@/components/common/Card";
import { api } from "@/services/api";
import {
  getDiagnosesOffline,
  getUnsyncedDiagnoses,
} from "@/services/db";
import { useOffline } from "@/hooks/useOffline";
import { useUserStore } from "@/store/useUserStore";

export const DiseaseHistory = () => {
  const [diagnoses, setDiagnoses] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { isOnline } = useOffline();
  const { user } = useUserStore();

  useEffect(() => {
    loadDiagnoses();
  }, [isOnline, user]);

  const loadDiagnoses = async () => {
    setLoading(true);
    try {
      if (isOnline) {
        const response = await api.get("/disease");
        setDiagnoses(response.data);
      } else {
        const localDiagnoses = await getDiagnosesOffline();
        setDiagnoses(
          localDiagnoses.map((d) => ({ ...d, id: d.id?.toString(), synced: d.synced }))
        );
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load diagnoses");
      try {
        const localDiagnoses = await getDiagnosesOffline();
        setDiagnoses(
          localDiagnoses.map((d) => ({ ...d, id: d.id?.toString(), synced: d.synced }))
        );
      } catch (dbErr) {
        setError("Failed to load diagnoses (offline)");
      }
    } finally {
      setLoading(false);
    }
  };

  // Sync unsynced diagnoses when coming back online
  useEffect(() => {
    if (isOnline) {
      const syncDiagnoses = async () => {
        try {
          const unsynced = await getUnsyncedDiagnoses();
          for (const diagnosis of unsynced) {
            await api.post("/disease", {
              plantType: diagnosis.plantType,
              disease: diagnosis.disease,
              confidence: diagnosis.confidence,
              recommendation: diagnosis.recommendation,
              imageUrl: diagnosis.imageUrl,
              parcelId: diagnosis.parcelId,
            });
          }
          loadDiagnoses();
        } catch (err) {
          console.error("Sync diagnoses failed:", err);
        }
      };
      syncDiagnoses();
    }
  }, [isOnline]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-agro-green"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Historique des Diagnostics</h1>
        <p className="text-agro-dark/60">
          Retrouvez tous vos analyses de santé végétale effectuées.
        </p>
      </div>

      {!isOnline && (
        <div className="px-3 py-2 rounded bg-amber-100 text-amber-800 text-xs border border-amber-200">
          Mode hors-ligne : données locales affichées.
        </div>
      )}

      {error && (
        <div className="p-4 rounded bg-agro-red/10 border border-agro-red/20 text-agro-red">
          {error}
        </div>
      )}

      {diagnoses.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🦠</div>
          <p className="text-agro-dark/60">Aucun diagnostic enregistré pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {diagnoses.map((diagnosis) => (
            <div
              key={diagnosis.id}
              className={`p-4 rounded-lg border flex justify-between items-start ${
                diagnosis.synced === false ? "bg-amber-50 border-amber-200" : "bg-white border-agro-light/50"
              }`}
            >
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-agro-dark">{diagnosis.disease}</h4>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    diagnosis.synced === false ? "bg-amber-100 text-amber-700" : "bg-agro-green/10 text-agro-green"
                  }`}>
                    {diagnosis.synced === false ? "En attente" : "Synchronisé"}
                  </span>
                </div>
                <p className="text-sm text-agro-dark/60 mb-2">
                  {diagnosis.plantType} - {diagnosis.parcelId ? "Parcelle #" + diagnosis.parcelId : "Parcelle non spécifiée"}
                </p>
                <div className="flex gap-4 text-sm">
                  <span className="text-agro-dark/60">Confiance: {(diagnosis.confidence || 0) * 100}%</span>
                  <span className="text-agro-dark/60">
                    {new Date(diagnosis.createdAt).toLocaleDateString("fr-FR")}
                  </span>
                </div>
                {diagnosis.recommendation && (
                  <p className="mt-2 text-sm text-agro-dark/80">
                    {diagnosis.recommendation}
                  </p>
                )}
              </div>
              {diagnosis.imageUrl && (
                <img
                  src={diagnosis.imageUrl}
                  alt="Diagnosis"
                  className="w-24 h-24 rounded-lg object-cover border border-agro-light/20"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import React from "react";
import { useUserStore } from "@/store/useUserStore";
import { useAlertStore } from "@/store/useAlertStore";

export const Dashboard = () => {
  const { user } = useUserStore();
  const { alerts } = useAlertStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Tableau de bord</h1>
        <p className="text-agro-dark/60">
          Bonjour {user?.firstName || "Agriculteur"} 👋
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-sm font-semibold text-agro-dark/50 uppercase tracking-wider">Alertes récentes</h3>
          <p className="text-2xl font-bold text-agro-dark">{alerts.length}</p>
        </div>
        <div className="card">
          <h3 className="text-sm font-semibold text-agro-dark/50 uppercase tracking-wider">Votre rôle</h3>
          <p className="text-2xl font-bold text-agro-dark">
            {user?.role === "farmer" ? "Agriculteur" : user?.role === "buyer" ? "Acheteur" : "Administrateur"}
          </p>
        </div>
        <div className="card bg-agro-light/50 border-agro-green/30">
          <h3 className="text-sm font-semibold text-agro-green uppercase tracking-wider">Statut hors-ligne</h3>
          <p className="text-2xl font-bold text-agro-green">✅ Disponible</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold text-agro-dark mb-4">Actions rapides</h3>
        <div className="flex gap-4">
          <a href="/weather" className="btn-secondary">🌦️ Météo</a>
          <a href="/disease" className="btn-secondary">🦠 Détection maladie</a>
          <a href="/market" className="btn-secondary">🛒 Marché</a>
          <a href="/parcels" className="btn-secondary">🌾 Mes parcelles</a>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-bold text-agro-dark mb-4">Dernières alertes</h3>
          <ul className="space-y-3">
            {alerts.slice(0, 5).map((alert) => (
              <li key={alert.id} className="p-3 border rounded-lg bg-agro-light/30">
                <p className="font-semibold text-agro-dark">{alert.title}</p>
                <p className="text-sm text-agro-dark/60">{alert.message}</p>
                <span className="text-xs text-agro-dark/40">{new Date(alert.createdAt).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
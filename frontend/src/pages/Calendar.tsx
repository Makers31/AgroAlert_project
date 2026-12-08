import React from "react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export const Calendar = () => {
  const today = new Date();
  const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Calendrier Cultural</h1>
        <p className="text-agro-dark/60">
          Recommandations de semis, traitements et récoltes selon votre zone.
        </p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-agro-dark">{monthNames[today.getMonth()]} {today.getFullYear()}</h2>
          <Button variant="secondary">Aujourd'hui</Button>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((day) => (
            <div key={day} className="text-center text-sm font-semibold text-agro-dark/50">
              {day}
            </div>
          ))}
          {Array.from({ length: 31 }).map((_, i) => (
            <div key={i} className={`text-center py-3 rounded-lg text-sm ${
              i + 1 === today.getDate() ? "bg-agro-green text-white" : "text-agro-dark/60 hover:bg-agro-light/50"
            }`}>
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      <Card>
        <h3 className="text-lg font-bold text-agro-dark mb-4">📋 Tâches recommandées ce mois-ci</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 p-3 rounded bg-agro-light/30 border border-agro-light/50">
            <span className="text-agro-green">✅</span>
            <div>
              <h4 className="font-semibold text-agro-dark">Vérification des parcelles de maïs</h4>
              <p className="text-sm text-agro-dark/60">Inspectez pour détecter les signes de maladie foliaire.</p>
            </div>
          </li>
          <li className="flex items-start gap-3 p-3 rounded bg-agro-light/30 border border-agro-light/50">
            <span className="text-agro-green">✅</span>
            <div>
              <h4 className="font-semibold text-agro-dark">Application d'engrais organique</h4>
              <p className="text-sm text-agro-dark/60">Selon le calendrier de votre zone géographique.</p>
            </div>
          </li>
          <li className="flex items-start gap-3 p-3 rounded bg-agro-light/30 border border-agro-light/50">
            <span className="text-yellow-500">⚠️</span>
            <div>
              <h4 className="font-semibold text-agro-dark">Surveillance humidité élevée</h4>
              <p className="text-sm text-agro-dark/60">Risque de développement de champignons.</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold text-agro-dark mb-4">🌾 Mes parcelles</h3>
        <p className="text-agro-dark/60 mb-4">
          Aucune parcelle enregistrée. Ajoutez vos parcelles pour recevoir un calendrier personnalisé.
        </p>
        <Button variant="primary" href="/parcels">
          Ajouter une parcelle
        </Button>
      </div>
    </div>
  );
};
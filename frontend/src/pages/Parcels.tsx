import React, { useState } from "react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";

export const Parcels = () => {
  const [name, setName] = useState("");
  const [cropType, setCropType] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");

  const handleAddParcel = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Intégrer avec l'API backend et IndexedDB
    alert("Parcelle ajoutée (simulation)");
    setName("");
    setCropType("");
    setLocation("");
    setArea("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Mes Parcelles</h1>
        <p className="text-agro-dark/60">
          Gérez vos parcelles agricoles pour un calendrier cultural personnalisé.
        </p>
      </div>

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
            <Button type="submit" variant="primary" className="w-full">
              Enregistrer
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-agro-dark mb-4">📋 Vos parcelles</h2>
          <p className="text-agro-dark/60 text-center py-8">
            Aucune parcelle enregistrée.<br />
            Ajoutez votre première parcelle ci-dessus.
          </p>
        </Card>
      </div>
    </div>
  );
};
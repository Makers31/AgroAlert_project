import React, { useRef, useState } from "react";
import { useDisease } from "@/hooks/useDisease";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export const DiseaseDetection = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { analyzeImage, loading, modelLoaded, error, result } = useDisease();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    const img = new Image();
    img.onload = () => analyzeImage(img);
    img.src = url;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Détection de Maladies</h1>
        <p className="text-agro-dark/60">
          Prenez une photo de votre plante. L'IA analyse l'image hors-ligne.
        </p>
      </div>

      <div className="card">
        <div className="flex flex-col items-center gap-4">
          <div className="border-2 border-dashed border-agro-light/50 rounded-xl p-8 w-full max-w-md hover:border-agro-green transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            {preview ? (
              <img src={preview} alt="Preview" className="max-h-64 rounded-lg shadow-lg" />
            ) : (
              <>
                <svg className="w-12 h-12 text-agro-dark/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-agro-dark/60">Cliquez pour sélectionner une photo</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </>
            )}
          </div>

          {!modelLoaded && <div className="text-sm text-agro-dark/50">Chargement du modèle IA...</div>}
          {modelLoaded && !preview && <div className="text-sm text-agro-green">✅ Modèle IA prêt (hors-ligne)</div>}

          {loading && (
            <div className="flex flex-col items-center gap-2">
              <div className="h-3 w-24 bg-agro-light/30 rounded-full overflow-hidden">
                <div className="h-full bg-agro-green animate-pulse"></div>
              </div>
              <span className="text-sm text-agro-dark">Analyse en cours...</span>
            </div>
          )}

          {error && (
            <div className="p-3 rounded bg-agro-red/10 text-agro-red text-sm">
              {error}
            </div>
          )}

          {result && (
            <div className="p-4 rounded-lg border-2 flex items-center gap-4 w-full max-w-md">
              <div className={`p-3 rounded-full ${result.label === "healthy" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {result.label === "healthy" ? "✅" : "⚠️"}
              </div>
              <div>
                <h3 className="font-bold text-agro-dark">{result.label}</h3>
                <p className="text-sm text-agro-dark/60">Confiance: {(result.confidence * 100).toFixed(0)}%</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold text-agro-dark mb-4">ℹ️ Comment ça marche</h3>
        <ul className="space-y-2 text-agro-dark/60 text-sm">
          <li>• Prenez une photo claire de la feuille affectée</li>
          <li>• L'analyse se fait directement sur votre appareil (pas d'internet requis)</li>
          <li>• Le résultat est sauvegardé dans votre historique</li>
        </ul>
      </div>
    </div>
  );
};
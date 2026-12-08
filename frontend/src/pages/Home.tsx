import React from "react";

export const Home = () => {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-agro-dark mb-4">Bienvenue sur AgroAlert</h1>
      <p className="text-lg text-agro-dark/70 mb-8 max-w-2xl mx-auto">
        L'application qui protège vos cultures — alertes météo, détection de maladies,
        calendrier cultural et marché direct producteur → acheteur.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/register" className="btn-primary">
          Commencer gratuitement
        </a>
        <a href="/login" className="btn-secondary">
          Se connecter
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card">
          <h3 className="text-lg font-bold mb-2">🌦️ Alertes météo</h3>
          <p className="text-agro-dark/60 text-sm">
            Prévisions hyper-locales par SMS, même sans internet.
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-bold mb-2">🦠 Détection IA</h3>
          <p className="text-agro-dark/60 text-sm">
            Prenez une photo de votre plante, l'IA diagnostique la maladie hors-ligne.
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-bold mb-2">📅 Calendrier</h3>
          <p className="text-agro-dark/60 text-sm">
            Semis, traitements et récoltes adaptés à votre zone géographique.
          </p>
        </div>
      </div>
    </div>
  );
};
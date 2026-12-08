import React from "react";
import { Link } from "react-router-dom";
import { useUserStore } from "@/store/useUserStore";

export const Navbar = () => {
  const { user, logout } = useUserStore();

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-agro-green">🌾</span>
            <span className="text-xl font-bold text-agro-dark">AgroAlert</span>
          </Link>
          <div className="flex gap-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-agro-dark hover:text-agro-green">
                  Tableau de bord
                </Link>
                <button
                  onClick={logout}
                  className="text-agro-red hover:bg-agro-light px-3 py-1 rounded text-sm"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-agro-dark hover:text-agro-green">
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="bg-agro-green text-white px-4 py-2 rounded hover:bg-agro-dark"
                >
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
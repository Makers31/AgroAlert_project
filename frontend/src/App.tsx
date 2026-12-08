import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Weather from "./pages/Weather";
import DiseaseDetection from "./pages/DiseaseDetection";
import DiseaseHistory from "./pages/DiseaseHistory";
import Calendar from "./pages/Calendar";
import Market from "./pages/Market";
import Orders from "./pages/Orders";
import Parcels from "./pages/Parcels";
import { useUserStore } from "./store/useUserStore";

function App() {
  const { user, logout } = useUserStore();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-agro-light text-agro-dark">
        <nav className="bg-white shadow sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-agro-green">🌾</span>
                <span className="text-xl font-bold text-agro-dark">AgroAlert</span>
              </div>
              <div className="flex gap-4">
                {user ? (
                  <>
                    <a href="/dashboard" className="text-agro-dark hover:text-agro-green">
                      Tableau de bord
                    </a>
                    <a href="/weather" className="text-agro-dark hover:text-agro-green">
                      Météo
                    </a>
                    <a href="/disease" className="text-agro-dark hover:text-agro-green">
                      Détection maladie
                    </a>
                    <a href="/disease-history" className="text-agro-dark hover:text-agro-green">
                      Historique
                    </a>
                    <a href="/market" className="text-agro-dark hover:text-agro-green">
                      Marché
                    </a>
                    <a href="/orders" className="text-agro-dark hover:text-agro-green">
                      Mes commandes
                    </a>
                    <a href="/parcels" className="text-agro-dark hover:text-agro-green">
                      Mes parcelles
                    </a>
                    <button
                      onClick={logout}
                      className="text-agro-red hover:bg-agro-light px-3 py-1 rounded"
                    >
                      Déconnexion
                    </button>
                  </>
                ) : (
                  <>
                    <a href="/login" className="text-agro-dark hover:text-agro-green">
                      Connexion
                    </a>
                    <a href="/register" className="bg-agro-green text-white px-4 py-2 rounded hover:bg-agro-dark">
                      S'inscrire
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/disease" element={<DiseaseDetection />} />
            <Route path="/disease-history" element={<DiseaseHistory />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/market" element={<Market />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/parcels" element={<Parcels />} />
          </Routes>
        </main>

        <footer className="bg-white border-t mt-12 py-6">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-agro-dark/60">
            AgroAlert &copy; {new Date().getFullYear()} — Pour les agriculteurs africains
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/services/api";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Card } from "@/components/common/Card";

export const Register = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    phone: "",
    role: "farmer",
    firstName: "",
    lastName: "",
    location: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/register", form);
      localStorage.setItem("agroalert_token", response.data.token);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Inscription échouée");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-160px)] items-center justify-center px-4">
      <Card className="max-w-md w-full mx-auto">
        <h2 className="text-2xl font-bold text-agro-dark mb-6 text-center">Créer votre compte</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Prénom"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            required
          />
          <Input
            label="Nom"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Input
            label="Téléphone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />
          <Input
            label="Lieu / Zone géographique"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-agro-light/50 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none"
          >
            <option value="farmer">Agriculteur</option>
            <option value="buyer">Acheteur</option>
          </select>
          <Input
            label="Mot de passe"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          {error && <p className="text-sm text-agro-red">{error}</p>}
          <Button type="submit" variant="primary" loading={loading} className="w-full">
            S'inscrire
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-agro-dark/60">
          Déjà un compte ?{" "}
          <a href="/login" className="text-agro-green hover:underline">
            Se connecter
          </a>
        </p>
      </Card>
    </div>
  );
};
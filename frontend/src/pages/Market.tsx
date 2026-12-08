import React, { useState, useEffect } from "react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { api } from "@/services/api";
import { useOffline } from "@/hooks/useOffline";
import { useUserStore } from "@/store/useUserStore";

interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl?: string;
  farmerId: string;
  farmerName?: string;
  farmerLocation?: string;
  createdAt: string;
}

export const Market = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [suggestedPrice, setSuggestedPrice] = useState<number | null>(null);
  const { isOnline } = useOffline();
  const { user } = useUserStore();

  const categories = ["Maïs", "Riz", "Tomate", "Manioc", "Banane", "Cacao", "Café", "Autre"];

  useEffect(() => {
    loadProducts();
  }, [isOnline]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await api.get("/market");
      setProducts(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestedPrice = async () => {
    if (!category) return;
    try {
      const response = await api.get("/market/suggested-price", {
        params: { category, region: user?.location || "" },
      });
      setSuggestedPrice(response.data.suggestedPrice);
      setPrice(response.data.suggestedPrice.toString());
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to get suggested price");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const productData = {
      name,
      description,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      category,
      imageUrl: "",
    };

    try {
      const response = await api.post("/market", productData);
      setProducts([response.data, ...products]);
      setName("");
      setDescription("");
      setPrice("");
      setQuantity("");
      setCategory("");
      setSuggestedPrice(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to publish product");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Marché Producteur → Acheteur</h1>
        <p className="text-agro-dark/60">
          Vendez directement vos produits aux acheteurs locaux sans intermédiaire.
        </p>
      </div>

      {!isOnline && (
        <div className="px-3 py-2 rounded bg-amber-100 text-amber-800 text-xs border border-amber-200">
          Mode hors-ligne : certaines fonctionnalités peuvent être limitées.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-bold text-agro-dark mb-4">📦 Publier un produit</h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <Input
              label="Nom du produit"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-agro-light/50 focus:ring-2 focus:ring-agro-green focus:border-transparent outline-none"
              required
            >
              <option value="">Catégorie</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Input
              label="Prix (FCFA)"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
            <Button
              type="button"
              variant="secondary"
              onClick={handleSuggestedPrice}
              className="w-full"
              disabled={!category}
            >
              {suggestedPrice !== null
                ? `Prix suggéré: ${suggestedPrice} FCFA`
                : "Prix suggéré"}
            </Button>
            <Input
              label="Quantité"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
            {error && <p className="text-sm text-agro-red">{error}</p>}
            <Button type="submit" variant="primary" className="w-full" loading={loading}>
              Publier
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-agro-dark mb-4">🛒 Produits disponibles</h2>
          {loading ? (
            <div className="text-center py-8">Chargement...</div>
          ) : products.length === 0 ? (
            <p className="text-agro-dark/60 text-center py-4">
              Aucun produit disponible pour le moment.
            </p>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="p-4 rounded-lg border border-agro-light/50 bg-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-agro-dark">{product.name}</h4>
                      <p className="text-sm text-agro-dark/60">{product.category}</p>
                      {product.description && (
                        <p className="text-sm text-agro-dark/60 mt-1">{product.description}</p>
                      )}
                      {product.farmerName && (
                        <p className="text-xs text-agro-dark/40 mt-1">
                          Par {product.farmerName}
                          {product.farmerLocation && ` - ${product.farmerLocation}`}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-agro-green">{product.price} FCFA</span>
                  </div>
                  <p className="text-sm text-agro-dark/60 mt-2">
                    Quantité: {product.quantity}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useMarketStore } from "@/store/useMarketStore";

export const Market = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const { products, addProduct } = useMarketStore();

  const categories = ["Maïs", "Riz", "Tomate", "Manioc", "Banane", "Cacao", "Café", "Autre"];

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now().toString(),
      name,
      price: parseFloat(price) || 0,
      quantity: parseInt(quantity) || 0,
      category,
      farmerId: "current-user",
      createdAt: new Date().toISOString(),
    };
    addProduct(newProduct as any);
    setName("");
    setPrice("");
    setQuantity("");
    setCategory("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Marché Producteur → Acheteur</h1>
        <p className="text-agro-dark/60">
          Vendez directement vos produits aux acheteurs locaux sans intermédiaire.
        </p>
      </div>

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
            <Input
              label="Quantité"
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
            <Button type="submit" variant="primary" className="w-full">
              Publier
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-agro-dark mb-4">🛒 Produits disponibles</h2>
          {products.length === 0 ? (
            <p className="text-agro-dark/60 text-center py-4">Aucun produit disponible pour le moment.</p>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <div key={product.id} className="p-4 rounded-lg border border-agro-light/50 bg-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-agro-dark">{product.name}</h4>
                      <p className="text-sm text-agro-dark/60">{product.category}</p>
                    </div>
                    <span className="font-bold text-agro-green">{product.price} FCFA</span>
                  </div>
                  <p className="text-sm text-agro-dark/60 mt-2">Quantité: {product.quantity}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
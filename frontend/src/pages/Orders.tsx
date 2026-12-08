import React, { useState, useEffect } from "react";
import { Card } from "@/components/common/Card";
import { api } from "@/services/api";
import { useUserStore } from "@/store/useUserStore";

export const Orders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useUserStore();

  useEffect(() => {
    loadOrders();
  }, [user]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await api.get("/market/orders");
      // Filter orders for current user (buyer)
      const userOrders = response.data.filter(
        (o: any) => o.buyerId === user?.id
      );
      setOrders(userOrders);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: "bg-amber-100 text-amber-700",
      accepted: "bg-agro-green/10 text-agro-green",
      delivered: "bg-blue-100 text-blue-700",
      cancelled: "bg-agro-red/10 text-agro-red",
    };
    return variants[status] || "bg-agro-light/10 text-agro-dark";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-agro-green"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-agro-dark">Mes Commandes</h1>
        <p className="text-agro-dark/60">
          Suivez vos achats sur le marché AgroAlert.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded bg-agro-red/10 border border-agro-red/20 text-agro-red">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🛒</div>
          <p className="text-agro-dark/60">Aucune commande pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="p-4 rounded-lg border border-agro-light/50 bg-white">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-agro-dark">
                    Commande #{order.id.slice(-6)}
                  </h4>
                  <p className="text-sm text-agro-dark/60">
                    {order.product?.name || "Produit"} × {order.quantity}
                  </p>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${getStatusBadge(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-agro-dark/60 text-sm">
                  {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                </span>
                <span className="font-bold text-agro-dark">
                  {order.totalPrice} FCFA
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export interface Product {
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

export interface CreateProductInput {
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl?: string;
}

export interface Order {
  id: string;
  productId: string;
  buyerId: string;
  quantity: number;
  totalPrice: number;
  status: "pending" | "accepted" | "delivered" | "cancelled";
  createdAt: string;
}
import { create } from "zustand";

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

interface MarketState {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
}));
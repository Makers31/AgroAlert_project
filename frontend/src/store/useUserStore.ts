import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  email: string;
  role: "farmer" | "buyer" | "admin";
  phone?: string;
  firstName?: string;
  lastName?: string;
  location?: string;
}

interface UserState {
  user: User | null;
  token: string | null;
  setUser: (user: User, token: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setUser: (user, token) => set({ user, token }),
      logout: () => {
        localStorage.removeItem("agroalert_token");
        set({ user: null, token: null });
      },
    }),
    {
      name: "agroalert-user",
    }
  )
);
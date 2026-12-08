import { useUserStore } from "@/store/useUserStore";

export const useAuth = () => {
  const { user, token, setUser, logout } = useUserStore();

  const login = (userData: { id: string; email: string; role: string; token: string }) => {
    setUser(
      {
        id: userData.id,
        email: userData.email,
        role: userData.role as "farmer" | "buyer" | "admin",
      },
      userData.token
    );
  };

  return {
    user,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };
};
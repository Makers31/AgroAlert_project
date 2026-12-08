export type UserRole = "farmer" | "buyer" | "admin";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  phone?: string;
  firstName?: string;
  lastName?: string;
  location?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
  phone: string;
  role?: UserRole;
  firstName?: string;
  lastName?: string;
  location?: string;
}
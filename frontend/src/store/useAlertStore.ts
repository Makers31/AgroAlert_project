import { create } from "zustand";

export interface Alert {
  id: string;
  title: string;
  message: string;
  type: "weather" | "disease" | "market" | "general";
  createdAt: string;
}

interface AlertState {
  alerts: Alert[];
  setAlerts: (alerts: Alert[]) => void;
  addAlert: (alert: Alert) => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [],
  setAlerts: (alerts) => set({ alerts }),
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts] })),
}));
import { useState, useEffect, useCallback } from "react";
import { api } from "@/services/api";

interface QueuedAction {
  id: string;
  type: "parcel" | "diagnosis" | "alert" | "product";
  endpoint: string;
  method: "POST" | "PUT" | "DELETE";
  payload: any;
  timestamp: number;
}

export const useOffline = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" && navigator.onLine
  );
  const [queue, setQueue] = useState<QueuedAction[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Load queue from localStorage on init
    const loadQueue = () => {
      try {
        const stored = localStorage.getItem("agroalert_sync_queue");
        if (stored) {
          setQueue(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Failed to load sync queue:", e);
      }
    };
    loadQueue();

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Persist queue to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("agroalert_sync_queue", JSON.stringify(queue));
    } catch (e) {
      console.error("Failed to persist sync queue:", e);
    }
  }, [queue]);

  // Sync queue when coming back online
  useEffect(() => {
    if (!isOnline || queue.length === 0 || isSyncing) return;

    const syncQueue = async () => {
      setIsSyncing(true);
      const remaining: QueuedAction[] = [];

      for (const action of queue) {
        try {
          if (action.method === "POST") {
            await api.post(action.endpoint, action.payload);
          } else if (action.method === "PUT") {
            await api.put(action.endpoint, action.payload);
          } else if (action.method === "DELETE") {
            await api.delete(action.endpoint);
          }
        } catch (err) {
          // Keep failed actions in queue
          remaining.push(action);
        }
      }

      setQueue(remaining);
      setIsSyncing(false);
    };

    syncQueue();
  }, [isOnline, queue, isSyncing]);

  const addToQueue = useCallback(
    (action: Omit<QueuedAction, "id" | "timestamp">) => {
      const newAction: QueuedAction = {
        ...action,
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        timestamp: Date.now(),
      };
      setQueue((prev) => [newAction, ...prev]);
    },
    []
  );

  return { isOnline, queue, isSyncing, addToQueue };
};

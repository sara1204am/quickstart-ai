"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { ZnConfig } from "@/core/config";

interface ConnectivityContextType {
  isOnline: boolean;          // Red física + Modo Intencional
  isNetworkOnline: boolean;   // Solo red física
  isIntentionalOffline: boolean;
  setIntentionalOffline: (offline: boolean) => void;
  triggerSync: () => Promise<void>;
}

const ConnectivityContext = createContext<ConnectivityContextType | undefined>(undefined);

export const ZnConnectivityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isNetworkOnline, setIsNetworkOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  
  const [isIntentionalOffline, setIsIntentionalOffline] = useState(() => {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(`${ZnConfig.app.name}.offline`) === "true";
    }
    return false;
  });

  const isOnline = isNetworkOnline && !isIntentionalOffline;

  const handleOnline = useCallback(() => setIsNetworkOnline(true), []);
  const handleOffline = useCallback(() => setIsNetworkOnline(false), []);

  useEffect(() => {
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [handleOnline, handleOffline]);

  const setIntentionalOffline = (offline: boolean) => {
    setIsIntentionalOffline(offline);
    localStorage.setItem(`${ZnConfig.app.name}.offline`, String(offline));
  };

  const triggerSync = async () => {
    console.log("[Connectivity] Triggering synchronization...");
    // Aquí se llamará al SyncService posteriormente
  };

  return (
    <ConnectivityContext.Provider value={{
      isOnline,
      isNetworkOnline,
      isIntentionalOffline,
      setIntentionalOffline,
      triggerSync
    }}>
      {children}
    </ConnectivityContext.Provider>
  );
};

export const useConnectivity = () => {
  const context = useContext(ConnectivityContext);
  if (!context) throw new Error("useConnectivity must be used within a ZnConnectivityProvider");
  return context;
};

"use client";

import { useConnectivity } from "../connectivity/ZnConnectivityProvider";
import { OnlineApiService } from "./online.service";
import { OfflineApiService } from "./offline.service";
import { Zn45ApiServiceI } from "./types";

/**
 * useZnApi - El Orquestador de Servicios.
 * 
 * Este hook replica el comportamiento del ApiService de Angular, 
 * seleccionando automáticamente la estrategia Online u Offline.
 */
export function useZnApi(): Zn45ApiServiceI {
  const { isOnline } = useConnectivity();

  // El orquestador decide qué estrategia usar
  // pero el consumidor siempre ve la misma interface
  return isOnline ? OnlineApiService : OfflineApiService;
}

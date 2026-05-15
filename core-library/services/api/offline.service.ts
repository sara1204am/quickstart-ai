import { Zn45ApiServiceI } from "./types";
import { GenFilterI, CreateParams } from "@/core/types";

/**
 * Estrategia Offline: Consumo de datos desde persistencia local (IndexedDB).
 */
export const OfflineApiService: Zn45ApiServiceI = {
  getById: async <T>(data: GenFilterI): Promise<T> => {
    console.warn("[OfflineService] Reading from local storage...", data);
    // Simulación de lectura local
    return {} as T;
  },

  getMany: async <T>(data: GenFilterI): Promise<T[]> => {
    console.warn("[OfflineService] Searching local database...", data);
    return [];
  },

  save: async <T>(data: GenFilterI): Promise<T> => {
    console.warn("[OfflineService] Saving to local outbox...", data);
    // Aquí se guardaría en una 'Outbox' para sincronización posterior
    return data as any;
  },

  create: async <T>(data: CreateParams): Promise<T> => {
    console.warn("[OfflineService] Creating local record...", data);
    return data as any;
  },

  post: async <T>({ endpoint, data }: { endpoint: string; data: any }): Promise<T> => {
    console.warn(`[OfflineService] Action ${endpoint} queued for sync.`, data);
    return { success: true } as any;
  },

  uploadFile: async (file: File, path: string): Promise<any> => {
    console.warn(`[OfflineService] File upload to ${path} queued for sync.`);
    return { fileName: file.name, filePath: `offline/${path}/${file.name}` };
  },
};

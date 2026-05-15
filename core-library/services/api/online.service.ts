import { Zn45ApiServiceI } from "./types";
import { GenFilterI, CreateParams } from "@/core/types";
import { ZnConfig } from "@/core/config";

/**
 * Estrategia Online: Llamadas directas al Backend de Tutator.
 */
export const OnlineApiService: Zn45ApiServiceI = {
  getById: async <T>(data: GenFilterI): Promise<T> => {
    const response = await fetch(`${ZnConfig.api.baseUrl}/getById`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.json();
  },

  getMany: async <T>(data: GenFilterI): Promise<T[]> => {
    const response = await fetch(`${ZnConfig.api.baseUrl}/getMany`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.json();
  },

  save: async <T>(data: GenFilterI): Promise<T> => {
    const response = await fetch(`${ZnConfig.api.baseUrl}/save`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.json();
  },

  create: async <T>(data: CreateParams): Promise<T> => {
    const response = await fetch(`${ZnConfig.api.baseUrl}/create`, {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.json();
  },

  post: async <T>({ endpoint, data }: { endpoint: string; data: any }): Promise<T> => {
    const response = await fetch(`${ZnConfig.api.baseUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  uploadFile: async (file: File, path: string): Promise<any> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("path", path);

    const response = await fetch(`${ZnConfig.api.baseUrl}/dms/upload-file`, {
      method: "POST",
      body: formData,
    });
    return response.json();
  },
};

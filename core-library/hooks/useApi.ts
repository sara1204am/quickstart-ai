"use client";

import { useState, useCallback } from "react";
import { ZnConfig } from "../config";

interface ApiState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

/**
 * useApi - Hook para realizar peticiones HTTP estandarizadas
 */
export function useApi<T = any>() {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    error: null,
    isLoading: false,
  });

  const request = useCallback(async (
    endpoint: string, 
    options: RequestInit = {}
  ) => {
    setState({ data: null, error: null, isLoading: true });

    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${ZnConfig.auth.tokenKey}=`))
        ?.split("=")[1];

      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      };

      const url = endpoint.startsWith("http") 
        ? endpoint 
        : `${ZnConfig.api.baseUrl}${endpoint}`;

      const response = await fetch(url, { ...options, headers });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Error en la petición");
      }

      setState({ data: result, error: null, isLoading: false });
      return result;
    } catch (error: any) {
      const message = error.message || "Error de red";
      setState({ data: null, error: message, isLoading: false });
      throw error;
    }
  }, []);

  return {
    ...state,
    request,
  };
}

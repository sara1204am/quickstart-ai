export type ZnActionResult<T = any> = {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  metadata?: {
    timestamp: string;
    requestId: string;
    aiSource?: string;
  };
};

/**
 * Filtro genérico para peticiones API.
 * Replicado de la arquitectura Angular de Tutator.
 */
export interface GenFilterI {
  id?: string;
  code?: string;
  search?: string;
  take?: number;
  skip?: number;
  [key: string]: any;
}

/**
 * Parámetros para la creación de registros.
 */
export interface CreateParams {
  data: any;
  metadata?: any;
}

export * from "./layouts";

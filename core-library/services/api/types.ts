import { GenFilterI, CreateParams } from "@/core/types";

/**
 * Interface que define el contrato de servicios de API.
 * Replicado de la arquitectura Angular de Tutator para paridad funcional.
 */
export interface Zn45ApiServiceI {
  getById<T>(data: GenFilterI): Promise<T>;
  getMany<T>(data: GenFilterI): Promise<T[]>;
  save<T>(data: GenFilterI): Promise<T>;
  create<T>(data: CreateParams): Promise<T>;
  delete?(data: GenFilterI): Promise<void>;
  
  /** Método genérico para peticiones POST explicitas */
  post<T>(params: { endpoint: string; data: any }): Promise<T>;
  
  // Específicos de DMS
  getManyDms?(data: any): Promise<any[]>;
  createDmsRecord?(data: any): Promise<any>;
  uploadFile?(file: File, path: string): Promise<any>;
}

import { useZnApi } from "@/core/services/api/useZnApi";
import { Office } from "./schemas";

/**
 * Servicios de API para el módulo de Oficinas.
 * Modelo Backend: 'office'
 * Contrato: { model, select, filter } — Respuesta: Array Directo.
 */
export const useOfficeServices = () => {
  const api = useZnApi();
  const modelName = "office";

  return {
    /** Listado directo de oficinas */
    getMany: (params?: any) => api.post<Office[]>({
      endpoint: `/gen/find-many`,
      data: {
        model: modelName,
        select: ["id", "name", "code", "typeId", "cityCt", "phone", "status"],
        filter: {
          where: params?.where || {},
          orderBy: params?.orderBy || { name: "asc" }
        }
      }
    }),

    /** Insertar nueva oficina */
    insert: (data: Office) => api.post({
      endpoint: `/gen/insert`,
      data: { model: modelName, data }
    }),

    /** Actualizar oficina existente */
    update: (data: Office & { id: string }) => api.post({
      endpoint: `/gen/update`,
      data: { model: modelName, data }
    }),

    /** Eliminar oficina */
    remove: (id: string) => api.post({
      endpoint: `/gen/delete`,
      data: { model: modelName, where: { id } }
    }),
  };
};

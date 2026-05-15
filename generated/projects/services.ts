import { useZnApi } from "@/core/services/api/useZnApi";
import { Project } from "./schemas";

/**
 * Servicios de API para el módulo de Proyectos.
 * Modelo Backend: 'project'
 */
export const useProjectServices = () => {
  const api = useZnApi();
  const modelName = "project";

  return {
    /** Obtener proyectos con el contrato { model, select, filter } */
    getMany: (params: any) => api.post<Project[]>({ 
      endpoint: `/gen/find-many`, 
      data: { 
        model: modelName,
        select: ["id", "name", "categoryCt", "manager", "startDate", "endDate", "status", "description"],
        filter: {
          where: params?.where || {},
          orderBy: params?.orderBy || { startDate: "desc" }
        }
      } 
    }),

    /** Insertar nuevo proyecto */
    insert: (data: Project) => api.post({ 
      endpoint: `/gen/insert`, 
      data: { model: modelName, data } 
    }),

    /** Actualizar proyecto */
    update: (data: Project) => api.post({ 
      endpoint: `/gen/update`, 
      data: { model: modelName, data } 
    }),

    /** Eliminar proyecto */
    remove: (id: string) => api.post({ 
      endpoint: `/gen/delete`, 
      data: { model: modelName, where: { id } } 
    }),
  };
};

import { useZnApi } from "@/core/services/api/useZnApi";
import { User } from "./schemas";

/**
 * Servicios de API para el módulo de Usuarios.
 * Cumple con el contrato: { model, select, filter }
 */
export const useUserServices = () => {
  const api = useZnApi();
  const modelName = "user";

  return {
    /** Obtener usuarios con el contrato exacto de Tutator Gen */
    getMany: (params: any) => api.post<User[]>({ 
      endpoint: `/gen/find-many`, 
      data: { 
        model: modelName,
        select: ["firstName", "lastName", "username", "email", "role", "office", "status"],
        filter: {
          where: params?.where || {},
          orderBy: params?.orderBy || { firstName: "asc" }
        }
      } 
    }),

    /** Crear un nuevo usuario */
    insert: (data: User) => api.post({ 
      endpoint: `/gen/insert`, 
      data: { model: modelName, data } 
    }),

    /** Actualizar un usuario existente */
    update: (data: User) => api.post({ 
      endpoint: `/gen/update`, 
      data: { model: modelName, data } 
    }),

    /** Eliminar un usuario */
    remove: (id: string) => api.post({ 
      endpoint: `/gen/delete`, 
      data: { model: modelName, where: { id } } 
    }),
  };
};

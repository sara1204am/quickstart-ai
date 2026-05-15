import { useZnApi } from "@/core/services/api/useZnApi";
import { Beneficiary } from "./schemas";

/**
 * Servicios de API para el módulo de Beneficiarios.
 * Implementa el contrato de backend: { model: "students", select, filter }
 */
export const useBeneficiaryServices = () => {
  const api = useZnApi();
  const modelName = "students"; // Nombre real en el backend

  return {
    /** Obtener beneficiarios con filtros avanzados */
    getMany: (params: any) => api.post<Beneficiary[]>({ 
      endpoint: `/gen/find-many`, 
      data: { 
        model: modelName,
        select: ["id", "photo", "firstName", "lastName", "email", "gradeLevel", "officeId", "status"],
        filter: {
          where: params?.where || {},
          orderBy: params?.orderBy || { firstName: "asc" }
        }
      } 
    }),

    /** Insertar nuevo beneficiario (Estudiante) */
    insert: (data: Beneficiary) => api.post({ 
      endpoint: `/gen/insert`, 
      data: { model: modelName, data } 
    }),

    /** Actualizar datos del beneficiario */
    update: (data: Beneficiary) => api.post({ 
      endpoint: `/gen/update`, 
      data: { model: modelName, data } 
    }),

    /** Eliminar registro de beneficiario */
    remove: (id: string) => api.post({ 
      endpoint: `/gen/delete`, 
      data: { model: modelName, where: { id } } 
    }),
  };
};

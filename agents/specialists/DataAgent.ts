import { ModuleDefinition } from "../../flows/generation";

/**
 * DataAgent - Especialista en Capa de Datos.
 * Responsable de generar Schemas (Zod) y Services (API).
 */
export class DataAgent {
  /**
   * Genera el contenido del archivo de Schemas basado en la definición.
   */
  static generateSchemas(def: ModuleDefinition): string {
    console.log(`[DataAgent] Drafting schemas for ${def.name}...`);
    
    // Aquí el agente aplica las 'FieldRules' para decidir 
    // qué validación de Zod usar para cada campo.
    return `
import { z } from "zod";
import { ZnValidation } from "@/core/validation";

export const ${def.name.toLowerCase()}Schema = z.object({
  ${def.fields.map(f => `${f.key}: z.string().min(1, ZnValidation.messages.required)`).join(",\n  ")}
});

export type ${def.name} = z.infer<typeof ${def.name.toLowerCase()}Schema>;
    `;
  }

  /**
   * Genera el contenido del archivo de Servicios.
   */
  static generateServices(def: ModuleDefinition): string {
    return `
import { useZnApi } from "@/core/services/api/useZnApi";
import { ${def.name.toLowerCase()}Schema, ${def.name} } from "./schemas";

export const use${def.name}Services = () => {
  const api = useZnApi();
  const endpoint = "/${def.pluralName.toLowerCase()}";

  return {
    getById: (id: string) => api.getById<${def.name}>({ id, endpoint }),
    getMany: (params: any) => api.getMany<${def.name}>({ ...params, endpoint }),
    save: (data: ${def.name}) => api.save({ data, endpoint }),
  };
};
    `;
  }
}

import { z } from "zod";
import { ZnValidation } from "@/core/validation";

/**
 * Esquema de validación para el módulo de Oficinas.
 * Omite campos gestionados por el backend: softDelete, objectField, createdAt, updatedAt.
 */
export const officeSchema = z.object({
  name: z.string().min(1, ZnValidation.messages.required),
  code: z.string().min(1, ZnValidation.messages.required),
  typeId: z.enum(["Principal", "Regional", "Satélite"]).optional(),
  icon: z.string().optional(),
  phone: z.string().optional(),
  countryCt: z.string().min(1, ZnValidation.messages.required),
  regionCt: z.enum(["Norte", "Sur", "Este", "Oeste"]).optional(),
  cityCt: z.string().min(1, ZnValidation.messages.required),
  address: z.string().optional(),
  gpsCoordinates: z.string().optional(),
  hours: z.string().optional(),
  officeDependencyId: z.string().optional(),
  notes: z.string().optional(),
  status: z.boolean().default(true),
});

export type Office = z.infer<typeof officeSchema>;

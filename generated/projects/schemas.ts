import { z } from "zod";
import { ZnValidation } from "@/core/validation";

/**
 * Esquema de validación para el módulo de Proyectos.
 * Generado siguiendo el modelo 'project' del backend.
 */
export const projectSchema = z.object({
  name: z.string().min(1, ZnValidation.messages.required),
  categoryCt: z.enum(["Educación", "Salud", "Infraestructura", "Social"]).default("Social"),
  manager: z.string().min(1, ZnValidation.messages.required),
  startDate: z.string().min(1, ZnValidation.messages.required),
  endDate: z.string().min(1, ZnValidation.messages.required),
  countryCt: z.string().min(1, ZnValidation.messages.required),
  cityCt: z.string().min(1, ZnValidation.messages.required),
  location: z.string().optional(),
  description: z.string().optional(),
  studentId: z.string().optional(),
  officeId: z.string().min(1, ZnValidation.messages.required),
  status: z.boolean().default(true),
});

export type Project = z.infer<typeof projectSchema>;

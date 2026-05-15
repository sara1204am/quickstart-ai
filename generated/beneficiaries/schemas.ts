import { z } from "zod";
import { ZnValidation } from "@/core/validation";

/**
 * Esquema de validación para el módulo de Beneficiarios (Students).
 * Generado por el DataAgent siguiendo el modelo de base de datos.
 */
export const beneficiarySchema = z.object({
  photo: z.string().optional(),
  firstName: z.string().min(1, ZnValidation.messages.required),
  lastName: z.string().min(1, ZnValidation.messages.required),
  birthDate: z.string().optional(),
  genderCt: z.enum(["Masculino", "Femenino", "Otro"]).optional(),
  email: z.string().email("Correo electrónico inválido").optional().or(z.literal("")),
  gradeLevel: z.enum(["Primaria", "Secundaria", "Superior"]).optional(),
  calculatedGrade: z.number().optional().default(0),
  countryCt: z.string().min(1, ZnValidation.messages.required),
  cityCt: z.string().min(1, ZnValidation.messages.required),
  teacherCt: z.string().optional(),
  officeId: z.string().min(1, ZnValidation.messages.required),
  status: z.boolean().default(false),
});

export type Beneficiary = z.infer<typeof beneficiarySchema>;

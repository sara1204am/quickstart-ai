import { z } from "zod";
import { ZnValidation } from "@/core/validation";

/**
 * Esquema de validación para el módulo de Usuarios.
 * Generado automáticamente por el DataAgent.
 */
export const userSchema = z.object({
  avatar: z.string().optional(),
  firstName: z.string().min(1, ZnValidation.messages.required),
  lastName: z.string().min(1, ZnValidation.messages.required),
  username: z.string().min(3, "El nombre de usuario debe tener al menos 3 caracteres"),
  email: z.string().email("Correo electrónico inválido").min(1, ZnValidation.messages.required),
  phone: z.string().optional(),
  role: z.enum(["SuperAdmin", "Admin", "Coordinador", "Operador"], {
    required_error: ZnValidation.messages.required
  }),
  office: z.enum(["Cochabamba", "La Paz", "Santa Cruz", "Remoto"], {
    required_error: ZnValidation.messages.required
  }),
  department: z.string().optional(),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres").optional(),
  status: z.boolean().default(true),
  lastLogin: z.string().optional(),
});

export type User = z.infer<typeof userSchema>;

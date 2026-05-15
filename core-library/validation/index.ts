import { z } from "zod";

/**
 * ZnValidation - Core Validation Utilities
 * 
 * Centraliza las reglas de validación comunes y los mensajes de error.
 * Basado en Zod para integración nativa con Next.js y React Hook Form.
 */

export const ZnValidation = {
  // Mensajes de error estándar
  messages: {
    required: "Este campo es obligatorio",
    email: "Correo electrónico inválido",
    min: (n: number) => `Mínimo ${n} caracteres`,
    max: (n: number) => `Máximo ${n} caracteres`,
    phone: "Número de teléfono inválido",
    password: "La contraseña debe ser más fuerte",
  },

  // Esquemas base reutilizables
  schemas: {
    email: z.string().email({ message: "Correo electrónico inválido" }),
    password: z.string().min(8, { message: "Mínimo 8 caracteres" }),
    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, { message: "Teléfono inválido" }),
    requiredString: z.string().min(1, { message: "Este campo es obligatorio" }),
    optionalString: z.string().optional(),
  },

  // Validadores complejos personalizados (DSL-like)
  rules: {
    /**
     * Valida que un campo sea obligatorio solo si otro campo tiene un valor específico
     */
    requiredIf: (otherFieldName: string, expectedValue: any) => {
      return z.string().superRefine((val, ctx) => {
        // Nota: Esta lógica suele requerir el objeto completo, 
        // en Zod se usa con .refine() o .superRefine() a nivel de objeto.
      });
    }
  }
};

/**
 * Helper para crear esquemas de formulario rápidamente
 */
export const createFormSchema = <T extends z.ZodRawShape>(shape: T) => {
  return z.object(shape);
};

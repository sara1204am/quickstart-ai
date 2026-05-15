import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ZnInput } from "@/core-library/ui/ZnInput";
import { ZnButton } from "@/core-library/ui/ZnButton";
import { ZnText } from "@/core-library/ui/ZnText";

// 1. Esquema de Validación Zod Generado Automáticamente
const socioSchema = z.object({
  nombre: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Correo electrónico inválido").min(1, "El email es obligatorio"),
  telefono: z.string().optional(),
  observaciones: z.string().optional(),
});

type SocioFormData = z.infer<typeof socioSchema>;

interface FormSocioProps {
  onSubmit: (data: SocioFormData) => void;
  initialData?: Partial<SocioFormData>;
}

export const FormSocio: React.FC<FormSocioProps> = ({ onSubmit, initialData }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SocioFormData>({
    resolver: zodResolver(socioSchema),
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-card p-6 rounded-2xl border">
      <div className="flex flex-col gap-1 mb-4">
        <ZnText variant="h3" weight="bold">Registro de Socio</ZnText>
        <ZnText variant="small" className="text-muted-foreground">Complete los datos para dar de alta al nuevo socio.</ZnText>
      </div>

      {/* Grid Dinámico de 2 Columnas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <ZnText variant="tiny" weight="bold" className="uppercase">Nombre Completo *</ZnText>
          <ZnInput 
            {...register("nombre")} 
            placeholder="Ej: Juan Pérez"
            error={errors.nombre?.message}
          />
        </div>

        <div className="space-y-2">
          <ZnText variant="tiny" weight="bold" className="uppercase">Correo Electrónico *</ZnText>
          <ZnInput 
            {...register("email")} 
            placeholder="juan@ejemplo.com"
            error={errors.email?.message}
          />
        </div>

        <div className="space-y-2">
          <ZnText variant="tiny" weight="bold" className="uppercase">Teléfono de Contacto</ZnText>
          <ZnInput 
            {...register("telefono")} 
            placeholder="+591 ..."
            error={errors.telefono?.message}
          />
        </div>

        {/* Campo de ancho completo (col-span-full) */}
        <div className="space-y-2 md:col-span-2">
          <ZnText variant="tiny" weight="bold" className="uppercase">Observaciones</ZnText>
          <textarea 
            {...register("observaciones")}
            className="w-full p-3 rounded-xl border bg-background min-h-[100px] text-sm focus:ring-2 focus:ring-primary outline-none"
            placeholder="Notas adicionales..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <ZnButton type="button" variant="ghost">Cancelar</ZnButton>
        <ZnButton type="submit" variant="primary" className="px-8">Guardar Socio</ZnButton>
      </div>
    </form>
  );
};

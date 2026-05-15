"use client";

import React from "react";
import { ZnForm, ZnText, ZnButton } from "@/core";
import { ZnFormConfig } from "@/core/forms/types";
import { userSchema } from "./schemas";
import { useUserServices } from "./services";
import { useRouter } from "next/navigation";

/**
 * Formulario de Usuario Orquestado.
 * Implementa la regla de 2 columnas y alineación de botones en una fila.
 */
export const UserForm = ({ initialData }: { initialData?: any }) => {
  const { insert, update } = useUserServices();
  const router = useRouter();

  const formConfig: ZnFormConfig = {
    title: initialData ? "Editar Usuario" : "Crear Nuevo Usuario",
    submitLabel: initialData ? "Guardar Cambios" : "Crear Usuario",
    secondaryAction: {
      label: "Cancelar",
      variant: "outline",
      onClick: () => router.push("/dashboard/users"),
    },
    fields: [
      { 
        key: "firstName", 
        type: "text", 
        label: "Nombre", 
        required: true,
      },
      { 
        key: "lastName", 
        type: "text", 
        label: "Apellidos", 
        required: true,
      },
      { 
        key: "username", 
        type: "text", 
        label: "Nombre de Usuario", 
        required: true,
        description: "Se autogenera si se deja vacío",
      },
      { 
        key: "email", 
        type: "text", 
        label: "Correo Corporativo", 
        required: true,
      },
      { 
        key: "role", 
        type: "select", 
        label: "Rol de Sistema", 
        required: true,
        options: [
          { value: "SuperAdmin", label: "Super Administrador" },
          { value: "Admin", label: "Administrador" },
          { value: "Coordinador", label: "Coordinador" },
          { value: "Operador", label: "Operador" },
        ],
      },
      { 
        key: "office", 
        type: "select", 
        label: "Oficina Asignada", 
        required: true,
        options: [
          { value: "Cochabamba", label: "Cochabamba" },
          { value: "La Paz", label: "La Paz" },
          { value: "Santa Cruz", label: "Santa Cruz" },
          { value: "Remoto", label: "Remoto" },
        ],
      },
      { 
        key: "password", 
        type: "password", 
        label: "Contraseña", 
        required: !initialData,
        className: "md:col-span-2"
      }
    ],
    className: "md:grid-cols-2"
  };

  const handleSubmit = async (data: any) => {
    const result = initialData ? await update(data) : await insert(data);
    if (result.success) {
      router.push("/dashboard/users");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl border shadow-lg animate-in fade-in zoom-in-95 duration-500">
      <ZnForm 
        config={formConfig} 
        schema={userSchema} 
        onSubmit={handleSubmit} 
        initialValues={initialData}
      />
    </div>
  );
};

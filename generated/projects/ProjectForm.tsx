"use client";

import React from "react";
import { ZnForm, ZnText, ZnButton } from "@/core";
import { ZnFormConfig } from "@/core/forms/types";
import { projectSchema } from "./schemas";
import { useProjectServices } from "./services";
import { useRouter } from "next/navigation";

/**
 * Formulario de Proyectos Orquestado.
 * Implementa el layout de 2 columnas con campos de ancho completo.
 */
export const ProjectForm = ({ initialData }: { initialData?: any }) => {
  const { insert, update } = useProjectServices();
  const router = useRouter();

  const formConfig: ZnFormConfig = {
    title: initialData ? "Modificar Proyecto" : "Registro de Proyecto",
    description: "Define los parámetros, ubicación y liderazgo de la nueva iniciativa.",
    submitLabel: initialData ? "Guardar Cambios" : "Lanzar Proyecto",
    secondaryAction: {
      label: "Descartar",
      variant: "outline",
      onClick: () => router.push("/dashboard/projects"),
    },
    fields: [
      { 
        key: "name", 
        type: "text", 
        label: "Nombre del Proyecto", 
        required: true,
        className: "md:col-span-2"
      },
      { 
        key: "categoryCt", 
        type: "select", 
        label: "Categoría",
        options: [
          { value: "Educación", label: "Educación" },
          { value: "Salud", label: "Salud" },
          { value: "Infraestructura", label: "Infraestructura" },
          { value: "Social", label: "Social" },
        ],
      },
      { 
        key: "manager", 
        type: "text", 
        label: "Líder de Proyecto", 
        required: true,
      },
      { 
        key: "startDate", 
        type: "text", 
        label: "Fecha de Inicio", 
        required: true,
      },
      { 
        key: "endDate", 
        type: "text", 
        label: "Fecha de Finalización", 
        required: true,
      },
      { 
        key: "countryCt", 
        type: "select", 
        label: "País",
        required: true,
        options: [{ value: "Bolivia", label: "Bolivia" }],
      },
      { 
        key: "cityCt", 
        type: "select", 
        label: "Ciudad",
        required: true,
        options: [
          { value: "CBBA", label: "Cochabamba" },
          { value: "LPZ", label: "La Paz" },
          { value: "SCZ", label: "Santa Cruz" },
        ],
      },
      { 
        key: "location", 
        type: "text", 
        label: "Ubicación Específica",
        className: "md:col-span-2"
      },
      { 
        key: "description", 
        type: "text", // TextArea simulation via core
        label: "Descripción Detallada",
        className: "md:col-span-2"
      },
      { 
        key: "officeId", 
        type: "select", 
        label: "Oficina Gestora",
        required: true,
        options: [
          { value: "1", label: "Oficina Central" },
          { value: "2", label: "Oficina Norte" },
        ],
      },
      { 
        key: "status", 
        type: "select", 
        label: "Estado de Operación",
        options: [
          { value: "true", label: "Activo / En Curso" },
          { value: "false", label: "Completado / Cerrado" },
        ],
      }
    ],
    className: "md:grid-cols-2"
  };

  const handleSubmit = async (data: any) => {
    const formattedData = {
      ...data,
      status: data.status === "true"
    };
    
    const result = initialData ? await update(formattedData) : await insert(formattedData);
    if (result.success) {
      router.push("/dashboard/projects");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-[2.5rem] border shadow-2xl animate-in fade-in slide-in-from-top-4 duration-700">
      <ZnForm 
        config={formConfig} 
        schema={projectSchema} 
        onSubmit={handleSubmit} 
        initialValues={initialData}
      />
    </div>
  );
};

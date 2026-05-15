"use client";

import React from "react";
import { ZnForm, ZnText, ZnButton } from "@/core";
import { ZnFormConfig } from "@/core/forms/types";
import { beneficiarySchema } from "./schemas";
import { useBeneficiaryServices } from "./services";
import { useRouter } from "next/navigation";

/**
 * Formulario de Beneficiarios Orquestado.
 * Implementa el agrupamiento de campos y el layout de 2 columnas.
 */
export const BeneficiaryForm = ({ initialData }: { initialData?: any }) => {
  const { insert, update } = useBeneficiaryServices();
  const router = useRouter();

  const formConfig: ZnFormConfig = {
    title: initialData ? "Editar Beneficiario" : "Nuevo Beneficiario",
    description: "Completa los datos académicos y de ubicación del estudiante.",
    submitLabel: initialData ? "Actualizar Registro" : "Completar Registro",
    secondaryAction: {
      label: "Volver",
      variant: "outline",
      onClick: () => router.push("/dashboard/beneficiaries"),
    },
    fields: [
      // Bloque 1: Identificación y Foto
      { 
        key: "photo", 
        type: "text", // Usando text por ahora, DMS se integrará internamente
        label: "Fotografía (DMS URL)",
        className: "md:col-span-2"
      },
      { 
        key: "firstName", 
        type: "text", 
        label: "Nombres", 
        required: true,
      },
      { 
        key: "lastName", 
        type: "text", 
        label: "Apellidos", 
        required: true,
      },
      { 
        key: "birthDate", 
        type: "text", // Usar DatePicker si el motor lo soporta
        label: "Fecha de Nacimiento",
        placeholder: "DD/MM/YYYY"
      },
      { 
        key: "email", 
        type: "text", 
        label: "Correo Electrónico",
      },

      // Bloque 2: Datos Académicos
      { 
        key: "gradeLevel", 
        type: "select", 
        label: "Nivel Escolar",
        options: [
          { value: "Primaria", label: "Primaria" },
          { value: "Secundaria", label: "Secundaria" },
          { value: "Superior", label: "Superior" },
        ],
      },
      { 
        key: "calculatedGrade", 
        type: "text", // O number si se añade al tipo
        label: "Grado Calculado",
      },

      // Bloque 3: Ubicación y Gestión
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
        key: "officeId", 
        type: "select", 
        label: "Oficina Regional",
        required: true,
        options: [
          { value: "1", label: "Oficina Central" },
          { value: "2", label: "Oficina Norte" },
        ],
      },
      { 
        key: "status", 
        type: "select", // Boolean se renderiza como Switch/Select
        label: "Estado de Inscripción",
        options: [
          { value: "true", label: "Inscrito" },
          { value: "false", label: "Pendiente" },
        ],
      }
    ],
    className: "md:grid-cols-2"
  };

  const handleSubmit = async (data: any) => {
    // Conversión de tipos si es necesario
    const formattedData = {
      ...data,
      status: data.status === "true",
      calculatedGrade: Number(data.calculatedGrade || 0)
    };
    
    const result = initialData ? await update(formattedData) : await insert(formattedData);
    if (result.success) {
      router.push("/dashboard/beneficiaries");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-12 rounded-[2.5rem] border shadow-2xl animate-in zoom-in-95 duration-500">
      <ZnForm 
        config={formConfig} 
        schema={beneficiarySchema} 
        onSubmit={handleSubmit} 
        initialValues={initialData}
      />
    </div>
  );
};

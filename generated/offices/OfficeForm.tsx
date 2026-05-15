"use client";

import React from "react";
import { ZnForm } from "@/core";
import { ZnFormConfig } from "@/core/forms/types";
import { officeSchema } from "./schemas";
import { useOfficeServices } from "./services";

interface OfficeFormProps {
  initialData?: any;
  onClose: () => void;       // Cierra el modal
  onSuccess: () => void;     // Recarga la lista
}

/**
 * Formulario de Oficinas — Modo Modal.
 * Sin título propio: lo gestiona el ZnModal padre.
 * La acción secundaria (Cancelar) cierra el modal via onClose.
 */
export const OfficeForm: React.FC<OfficeFormProps> = ({ initialData, onClose, onSuccess }) => {
  const { insert, update } = useOfficeServices();

  const formConfig: ZnFormConfig = {
    submitLabel: initialData ? "Guardar Cambios" : "Crear Oficina",
    secondaryAction: {
      label: "Cancelar",
      variant: "outline",
      onClick: onClose,
    },
    fields: [
      {
        key: "name",
        type: "text",
        label: "Nombre de Oficina",
        required: true,
      },
      {
        key: "code",
        type: "text",
        label: "Código Único",
        required: true,
      },
      {
        key: "typeId",
        type: "select",
        label: "Tipo de Oficina",
        options: [
          { value: "Principal", label: "Principal" },
          { value: "Regional", label: "Regional" },
          { value: "Satélite", label: "Satélite" },
        ],
      },
      {
        key: "phone",
        type: "text",
        label: "Teléfono",
      },
      {
        key: "countryCt",
        type: "select",
        label: "País",
        required: true,
        options: [
          { value: "Bolivia", label: "Bolivia" },
        ],
      },
      {
        key: "regionCt",
        type: "select",
        label: "Región",
        options: [
          { value: "Norte", label: "Norte" },
          { value: "Sur", label: "Sur" },
          { value: "Este", label: "Este" },
          { value: "Oeste", label: "Oeste" },
        ],
      },
      {
        key: "cityCt",
        type: "select",
        label: "Ciudad",
        required: true,
        options: [
          { value: "Cochabamba", label: "Cochabamba" },
          { value: "La Paz", label: "La Paz" },
          { value: "Santa Cruz", label: "Santa Cruz" },
        ],
      },
      {
        key: "hours",
        type: "text",
        label: "Horario de Atención",
      },
      {
        key: "status",
        type: "select",
        label: "Estado",
        options: [
          { value: "true", label: "Activa" },
          { value: "false", label: "Inactiva" },
        ],
      },
      {
        key: "address",
        type: "text",
        label: "Dirección",
        className: "md:col-span-2",
      },
      {
        key: "gpsCoordinates",
        type: "text",
        label: "Coordenadas GPS",
        placeholder: "-17.3895, -66.1568",
        className: "md:col-span-2",
      },
      {
        key: "notes",
        type: "text",
        label: "Notas Generales",
        className: "md:col-span-2",
      },
    ],
    className: "md:grid-cols-2",
  };

  const handleSubmit = async (data: any) => {
    const formatted = { ...data, status: data.status === "true" || data.status === true };
    const result = initialData
      ? await update({ ...formatted, id: initialData.id })
      : await insert(formatted);

    if (Array.isArray(result) || result) {
      onSuccess();
      onClose();
    }
  };

  return (
    <ZnForm
      config={formConfig}
      schema={officeSchema}
      onSubmit={handleSubmit}
      initialValues={initialData}
    />
  );
};

import React from "react";
import { ZnViewer, ZnViewerConfig } from "@/core/viewer/core/ZnViewer";

interface BeneficiaryViewerProps {
  data: any;
}

export const BeneficiaryViewer: React.FC<BeneficiaryViewerProps> = ({ data }) => {
  const beneficiaryConfig: ZnViewerConfig = {
    title: "Detalles del Beneficiario",
    columns: 2,
    fields: [
      { key: "firstName", label: "Nombres", type: "text" },
      { key: "lastName", label: "Apellidos", type: "text" },
      { key: "email", label: "Correo Electrónico", type: "text" },
      { key: "gradeLevel", label: "Nivel Escolar", type: "text" },
      { key: "officeId", label: "Oficina", type: "text" },
      { key: "status", label: "Estado (Inscrito/Pendiente)", type: "boolean" },
    ],
  };

  return <ZnViewer config={beneficiaryConfig} data={data} />;
};

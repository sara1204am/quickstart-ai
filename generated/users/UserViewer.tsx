import React from "react";
import { ZnViewer, ZnViewerConfig } from "@/core/viewer/core/ZnViewer";

interface UserViewerProps {
  data: any;
}

export const UserViewer: React.FC<UserViewerProps> = ({ data }) => {
  const userConfig: ZnViewerConfig = {
    title: "Detalles del Usuario",
    columns: 2,
    fields: [
      { key: "firstName", label: "Nombres", type: "text" },
      { key: "lastName", label: "Apellidos", type: "text" },
      { key: "username", label: "Nombre de Usuario", type: "text" },
      { key: "email", label: "Correo Electrónico", type: "text" },
      { key: "office", label: "Oficina", type: "text" },
      { key: "role", label: "Rol Asignado", type: "text" },
      { key: "status", label: "Estado", type: "boolean" },
    ],
  };

  return <ZnViewer config={userConfig} data={data} />;
};

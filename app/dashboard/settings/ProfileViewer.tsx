import React from "react";
import { ZnViewer, ZnViewerConfig } from "@/core/viewer/core/ZnViewer";

interface ProfileViewerProps {
  data: any;
}

export const ProfileViewer: React.FC<ProfileViewerProps> = ({ data }) => {
  // Configuración del panel izquierdo: Información de Usuario
  const userInfoConfig: ZnViewerConfig = {
    title: "User information",
    columns: 1,
    fields: [
      { key: "firstName", label: "First name", type: "text" },
      { key: "lastName", label: "Last name", type: "text" },
      { key: "email", label: "Email", type: "text" },
      { key: "phoneNumber", label: "Phone number", type: "text" },
    ],
  };

  // Configuración del panel derecho: Detalles de la Cuenta
  const accountDetailsConfig: ZnViewerConfig = {
    title: "Account Details",
    columns: 1,
    fields: [
      { key: "username", label: "Username", type: "text" },
      { key: "office", label: "Office", type: "text" },
      { key: "role", label: "Role", type: "text" },
    ],
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <ZnViewer config={userInfoConfig} data={data} />
      </div>
      <div className="space-y-6">
        <ZnViewer config={accountDetailsConfig} data={data} />
      </div>
    </div>
  );
};

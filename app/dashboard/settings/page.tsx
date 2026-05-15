"use client";

import React, { useState } from "react";
import { ZnText, ZnButton, ZnTabs, ZnAccordion } from "@/core/ui";
import { ZnModal } from "@/core/ui/ZnModal";
import { Pencil } from "lucide-react";
import { ProfileViewer } from "./ProfileViewer";
import { ProfileForm } from "./ProfileForm";
import { SessionLogTable } from "./SessionLogTable";

export default function SettingsPage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Dummy data basada en el diseño proporcionado
  const dummyProfileData = {
    firstName: "Admin",
    lastName: "User",
    email: "adelia_kuphal@gmail.com",
    phoneNumber: "(488) 426-7973 x29222",
    username: "admin",
    office: "Tutator HQ",
    role: "-",
  };

  return (
    <div className="space-y-8 transition-all duration-700 ease-in-out">
      {/* Navegación Principal */}
      <ZnTabs 
        items={[
          { 
            id: "perfil", 
            label: "Perfil", 
            content: (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <ZnText variant="title" weight="bold" className="text-primary text-2xl tracking-tight">
                    My Information
                  </ZnText>
                  <ZnButton 
                    variant="primary" 
                    className="flex items-center gap-2"
                    onClick={() => setIsEditModalOpen(true)}
                  >
                    <Pencil className="w-4 h-4" />
                    Edit
                  </ZnButton>
                </div>
                <div className="bg-background">
                  <ProfileViewer data={dummyProfileData} />
                </div>
              </div>
            ) 
          },
          { 
            id: "seguridad", 
            label: "Seguridad", 
            content: (
              <div className="space-y-6">
                <ZnText variant="subtitle" weight="bold" className="mb-4 text-xl text-primary">
                  Session Logs
                </ZnText>
                <SessionLogTable />
              </div>
            ) 
          },
          {
            id: "notificaciones",
            label: "Notificaciones",
            content: (
              <div className="space-y-6">
                <ZnText variant="subtitle" weight="bold" className="mb-4 text-xl text-primary">
                  Centro de Notificaciones y Ajustes
                </ZnText>
                <ZnAccordion 
                  items={[
                    {
                      id: "pref",
                      label: "Preferencias",
                      content: {
                        type: "form",
                        columns: 2,
                        config: {
                          fields: [
                            { key: "darkMode", label: "Tema oscuro", type: "select", options: [{ label: "Activado", value: "on" }, { label: "Desactivado", value: "off" }] },
                            { key: "emailNotif", label: "Notificaciones email", type: "select", options: [{ label: "Si", value: "yes" }, { label: "No", value: "no" }] },
                            { key: "pushNotif", label: "Notificaciones push", type: "select", options: [{ label: "Si", value: "yes" }, { label: "No", value: "no" }] },
                            { key: "sounds", label: "Sonidos", type: "select", options: [{ label: "Si", value: "yes" }, { label: "No", value: "no" }] },
                            { key: "lang", label: "Idioma", type: "select", options: [{ label: "Español", value: "es" }, { label: "English", value: "en" }] },
                            { key: "layout", label: "Layout favorito", type: "text" }
                          ],
                          submitLabel: "Guardar Preferencias"
                        }
                      }
                    },
                    {
                      id: "sec",
                      label: "Seguridad y Acceso",
                      content: {
                        type: "viewer",
                        columns: 2,
                        config: {
                          fields: [
                            { key: "password", label: "Contraseña", type: "text" },
                            { key: "mfa", label: "2FA / MFA", type: "text" },
                            { key: "lastLogin", label: "Último inicio de sesión", type: "text" },
                            { key: "activeSessions", label: "Sesiones activas", type: "text" },
                            { key: "status", label: "Estado", type: "text" }
                          ]
                        }
                      }
                    }
                  ]}
                  context={{ 
                    password: "********", 
                    mfa: "Activado (Google Authenticator)", 
                    lastLogin: "2024-05-15 09:30 AM", 
                    activeSessions: "3 dispositivos", 
                    status: "Activo" 
                  }}
                />
              </div>
            )
          }
        ]} 
      />

      {/* Modal de Edición */}
      <ZnModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit My Information"
      >
        <ProfileForm 
          initialData={dummyProfileData}
          onSuccess={() => setIsEditModalOpen(false)}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </ZnModal>
    </div>
  );
}

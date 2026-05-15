"use client";

import React from "react";
import { ZnTable, ZnText, ZnButton, ZnBadge } from "@/core";
import { useUserServices } from "./services";
import { Plus, UserPlus, Pencil, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Página Principal del Módulo de Usuarios.
 * Orquestada por el UIAgent siguiendo las reglas de maquetación y branding.
 */
export default function UsersListPage() {
  const router = useRouter();
  const { getMany } = useUserServices();
  const [data, setData] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await getMany({});
      setData(Array.isArray(result) ? result : []);
      setLoading(false);
    };
    loadData();
  }, []);

  const columns = [
    { 
      key: "name", 
      label: "Usuario",
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm border border-primary/20">
            {row.firstName?.[0]}{row.lastName?.[0]}
          </div>
          <div>
            <div className="font-semibold text-foreground">{row.firstName} {row.lastName}</div>
            <div className="text-xs text-muted-foreground font-medium">@{row.username}</div>
          </div>
        </div>
      )
    },
    { key: "email", label: "Correo" },
    { 
      key: "role", 
      label: "Rol",
      render: (row: any) => (
        <ZnBadge variant="secondary" className="font-semibold">{row.role}</ZnBadge>
      )
    },
    { key: "office", label: "Oficina" },
    { 
      key: "status", 
      label: "Estado",
      render: (row: any) => (
        <ZnBadge variant={row.status ? "success" : "danger"} className="font-semibold">
          {row.status ? "Activo" : "Inactivo"}
        </ZnBadge>
      )
    },
    {
      key: "actions",
      label: "",
      render: (row: any) => (
        <div className="flex gap-1 justify-end">
          <ZnButton variant="ghost" size="icon" title="Ver Detalles" onClick={() => router.push(`/dashboard/users/${row.id}`)}>
            <Eye className="h-4 w-4" />
          </ZnButton>
          <ZnButton variant="ghost" size="icon" title="Editar" onClick={() => router.push(`/dashboard/users/${row.id}/edit`)}>
            <Pencil className="h-4 w-4" />
          </ZnButton>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <ZnText variant="title" weight="bold" className="text-primary text-3xl tracking-tight">
            Gestión de Usuarios
          </ZnText>
          <ZnText variant="body" className="text-muted-foreground mt-1">
            Administra los perfiles, roles y accesos de seguridad de la plataforma.
          </ZnText>
        </div>
        
        <Link href="/dashboard/users/new">
          <ZnButton leftIcon={<UserPlus className="h-5 w-5" />} className="shadow-lg hover:shadow-primary/20 transition-all">
            Nuevo Usuario
          </ZnButton>
        </Link>
      </div>

      <div className="bg-background rounded-2xl border shadow-sm overflow-hidden">
        <ZnTable 
          columns={columns} 
          data={data}
          isLoading={loading}
          className="w-full"
        />
      </div>
    </div>
  );
}

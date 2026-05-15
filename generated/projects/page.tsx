"use client";

import React from "react";
import { ZnTable, ZnText, ZnButton, ZnBadge } from "@/core";
import { useProjectServices } from "./services";
import { Briefcase, Calendar, User, MapPin } from "lucide-react";
import Link from "next/link";

/**
 * Página de Listado de Proyectos.
 * Implementa el rango de fechas y truncado de descripción.
 */
export default function ProjectsListPage() {
  const { getMany } = useProjectServices();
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
      label: "Proyecto",
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-sm">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <ZnText weight="bold" className="text-foreground">{row.name}</ZnText>
            <ZnText variant="tiny" className="text-muted-foreground flex items-center gap-1">
              <User className="h-3 w-3" /> {row.manager}
            </ZnText>
          </div>
        </div>
      )
    },
    { 
      key: "dates", 
      label: "Vigencia",
      render: (row: any) => (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 text-primary/60" />
          <span className="font-medium">{row.startDate}</span>
          <span className="opacity-40">→</span>
          <span className="font-medium">{row.endDate}</span>
        </div>
      )
    },
    { 
      key: "description", 
      label: "Descripción",
      render: (row: any) => (
        <div className="max-w-[250px] truncate text-xs text-muted-foreground italic">
          {row.description || "Sin descripción"}
        </div>
      )
    },
    { 
      key: "status", 
      label: "Estado",
      render: (row: any) => (
        <ZnBadge variant={row.status ? "success" : "secondary"} className="font-bold">
          {row.status ? "ACTIVO" : "COMPLETADO"}
        </ZnBadge>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex justify-between items-end">
        <div>
          <ZnText variant="title" weight="bold" className="text-primary text-3xl tracking-tight">
            Portafolio de Proyectos
          </ZnText>
          <ZnText variant="body" className="text-muted-foreground mt-1">
            Supervisión y control de iniciativas institucionales y programas sociales.
          </ZnText>
        </div>
        
        <Link href="/dashboard/projects/new">
          <ZnButton leftIcon={<Briefcase className="h-5 w-5" />} className="shadow-lg hover:shadow-primary/20 transition-all">
            Nueva Iniciativa
          </ZnButton>
        </Link>
      </div>

      <div className="bg-white rounded-[2rem] border shadow-2xl overflow-hidden p-2">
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

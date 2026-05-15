"use client";

import React from "react";
import { ZnTable, ZnText, ZnButton, ZnBadge } from "@/core";
import { useBeneficiaryServices } from "./services";
import { UserPlus, Search, Eye } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Página de Listado de Beneficiarios.
 * Aplica la regla especial de mostrar foto y nombre completo combinado.
 */
export default function BeneficiariesListPage() {
  const router = useRouter();
  const { getMany } = useBeneficiaryServices();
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
      key: "beneficiary", 
      label: "Beneficiario",
      render: (row: any) => (
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-slate-100 overflow-hidden border shadow-sm">
            {row.photo ? (
              <img src={row.photo} alt="Avatar" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-primary font-bold bg-primary/10">
                {row.firstName?.[0]}{row.lastName?.[0]}
              </div>
            )}
          </div>
          <div>
            <ZnText weight="bold" className="text-foreground text-base">
              {row.firstName} {row.lastName}
            </ZnText>
            <ZnText variant="tiny" className="text-muted-foreground uppercase tracking-wider">
              {row.email || "Sin correo"}
            </ZnText>
          </div>
        </div>
      )
    },
    { key: "gradeLevel", label: "Nivel Escolar" },
    { key: "officeId", label: "Oficina" },
    { 
      key: "status", 
      label: "Estado",
      render: (row: any) => (
        <ZnBadge variant={row.status ? "success" : "warning"} className="font-bold">
          {row.status ? "INSCRITO" : "PENDIENTE"}
        </ZnBadge>
      )
    },
    {
      key: "actions",
      label: "",
      render: (row: any) => (
        <ZnButton variant="ghost" size="icon" title="Ver Detalles" onClick={() => router.push(`/dashboard/beneficiaries/${row.id}`)}>
          <Eye className="h-4 w-4" />
        </ZnButton>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <ZnText variant="title" weight="bold" className="text-primary text-3xl tracking-tighter">
            Gestión de Beneficiarios
          </ZnText>
          <ZnText variant="body" className="text-muted-foreground mt-1">
            Visualiza y administra el historial académico y demográfico de los estudiantes.
          </ZnText>
        </div>
        
        <Link href="/dashboard/beneficiaries/new">
          <ZnButton leftIcon={<UserPlus className="h-5 w-5" />} className="shadow-lg hover:shadow-primary/20 transition-all">
            Registrar Beneficiario
          </ZnButton>
        </Link>
      </div>

      <div className="bg-background rounded-[2rem] border shadow-xl overflow-hidden p-2">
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

"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ZnTable, ZnText, ZnButton, ZnBadge, ZnModal, ZnViewer } from "@/core";
import { useOfficeServices } from "./services";
import { OfficeForm } from "./OfficeForm";
import { Building2, Plus, Pencil, Eye } from "lucide-react";

/**
 * Página de Gestión de Oficinas — MODAL MODE.
 * El CRUD de creación y edición se gestiona dentro de ZnModal.
 * No existe ruta /new para este módulo.
 */
export default function OfficesListPage() {
  const { getMany } = useOfficeServices();

  // ── Estado de Datos ──────────────────────────────
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ── Estado del Modal ─────────────────────────────
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("create");
  const [selectedOffice, setSelectedOffice] = useState<any | null>(null);

  // ── Carga de Datos (Direct Array) ────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    const result = await getMany();
    setData(Array.isArray(result) ? result : []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ── Handlers del Modal ───────────────────────────
  const handleNew = () => {
    setSelectedOffice(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleEdit = (row: any) => {
    setSelectedOffice(row);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const handleView = (row: any) => {
    setSelectedOffice(row);
    setModalMode("view");
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedOffice(null);
  };

  // ── Configuración de Columnas ────────────────────
  const columns = [
    {
      key: "office",
      label: "Oficina",
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-sm">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <ZnText weight="bold" className="text-foreground">{row.name}</ZnText>
            <ZnBadge variant="primary" className="text-[10px] mt-0.5">{row.code}</ZnBadge>
          </div>
        </div>
      ),
    },
    { key: "typeId", label: "Tipo" },
    { key: "cityCt", label: "Ciudad" },
    { key: "phone", label: "Teléfono" },
    {
      key: "status",
      label: "Estado",
      render: (row: any) => (
        <ZnBadge variant={row.status ? "success" : "danger"} className="font-bold">
          {row.status ? "ACTIVA" : "INACTIVA"}
        </ZnBadge>
      ),
    },
    {
      key: "actions",
      label: "",
      render: (row: any) => (
        <div className="flex gap-1 justify-end">
          <ZnButton variant="ghost" size="icon" title="Ver Detalles" onClick={() => handleView(row)}>
            <Eye className="h-4 w-4" />
          </ZnButton>
          <ZnButton variant="ghost" size="icon" title="Editar" onClick={() => handleEdit(row)}>
            <Pencil className="h-4 w-4" />
          </ZnButton>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-700">
      {/* ── Header ── */}
      <div className="flex justify-between items-end">
        <div>
          <ZnText variant="title" weight="bold" className="text-primary text-3xl tracking-tight">
            Red de Oficinas
          </ZnText>
          <ZnText variant="body" className="text-muted-foreground mt-1">
            Gestiona la red de oficinas, sucursales y puntos de atención de la institución.
          </ZnText>
        </div>

        <ZnButton
          leftIcon={<Plus className="h-5 w-5" />}
          onClick={handleNew}
          className="shadow-lg hover:shadow-primary/20 transition-all"
        >
          Nueva Oficina
        </ZnButton>
      </div>

      {/* ── Tabla ── */}
      <div className="bg-background rounded-[2rem] border shadow-xl overflow-hidden p-2">
        <ZnTable
          columns={columns}
          data={data}
          isLoading={loading}
          className="w-full"
        />
      </div>

      {/* ── Modal CRUD ── */}
      <ZnModal
        isOpen={isModalOpen}
        onClose={handleClose}
        title={
          modalMode === "create" ? "Nueva Oficina" : 
          modalMode === "edit" ? "Editar Oficina" : 
          "Detalles de Oficina"
        }
        description={
          modalMode === "create" ? "Completa los datos de la nueva sucursal" : 
          modalMode === "edit" ? `Modificando: ${selectedOffice?.name}` : 
          "Información completa de la sucursal"
        }
        size="xl"
      >
        {modalMode === "view" && selectedOffice ? (
          <ZnViewer 
            data={selectedOffice}
            config={{
              columns: 2,
              fields: [
                { key: "name", label: "Nombre de Oficina", type: "text" },
                { key: "code", label: "Código Único", type: "text" },
                { key: "typeId", label: "Tipo de Oficina", type: "text" },
                { key: "phone", label: "Teléfono", type: "text" },
                { key: "countryCt", label: "País", type: "text" },
                { key: "cityCt", label: "Ciudad", type: "text" },
                { key: "address", label: "Dirección", type: "text" },
                { key: "status", label: "Estado", type: "boolean" },
                { key: "gpsCoordinates", label: "Coordenadas GPS", type: "text" },
                { key: "notes", label: "Notas Generales", type: "text" }
              ]
            }}
          />
        ) : (
          <OfficeForm
            initialData={selectedOffice}
            onClose={handleClose}
            onSuccess={loadData}
          />
        )}
      </ZnModal>
    </div>
  );
}

import { ModuleDefinition } from "../../flows/generation";

/**
 * UIAgent - Especialista en Interfaz de Usuario.
 * Responsable de generar las páginas de Next.js usando la core-library.
 */
export class UIAgent {
  /**
   * Genera la página de listado (Table).
   */
  static generateListPage(def: ModuleDefinition): string {
    console.log(`[UIAgent] Composing List Page for ${def.name}...`);
    
    return `
"use client";

import { ZnTable, ZnText, ZnButton } from "@/core";
import { use${def.name}Services } from "../services";
import { Plus } from "lucide-react";

export default function ${def.name}ListPage() {
  const { getMany } = use${def.name}Services();

  const columns = [
    ${def.fields.map(f => `{ key: "${f.key}", label: "${f.label}" }`).join(",\n    ")}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <ZnText variant="title" weight="bold">${def.pluralName}</ZnText>
        <ZnButton leftIcon={<Plus className="h-4 w-4" />}>Crear ${def.name}</ZnButton>
      </div>

      <ZnTable 
        columns={columns} 
        fetchData={getMany}
        className="bg-card rounded-xl border shadow-sm"
      />
    </div>
  );
}
    `;
  }
}

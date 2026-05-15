import React from "react";
import { ZnFormConfig } from "../forms/types";
import { ZnViewerConfig } from "../viewer/types";
import { ZnTableConfig } from "../table/types";

/**
 * Discriminador estricto para renderizado declarativo.
 */
export type ZnRenderDefinition =
  | { type: "form"; columns?: number; config: ZnFormConfig }
  | { type: "viewer"; columns?: number; config: ZnViewerConfig }
  | { type: "table"; config: ZnTableConfig }
  | { type: "dms"; model: string; modelId: string; categoryCt?: string; config?: any };

/**
 * Tipo polimórfico de contenido para agrupadores.
 */
export type ZnContent =
  | React.ReactNode
  | ZnRenderDefinition
  | ((context?: any) => React.ReactNode);

/**
 * Configuración común para ítems de agrupadores (Tabs, Accordion, Wizard).
 */
export interface ZnLayoutItem {
  id: string;
  label: string;
  icon?: string;
  content: ZnContent;
  disabled?: boolean;
}

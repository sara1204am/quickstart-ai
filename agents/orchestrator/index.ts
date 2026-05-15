import { ZnActionResult } from "@/core/types";
import { GenerationFlow, ModuleDefinition } from "../../flows/generation";

// Definimos los tipos de peticiones
export type OrchestrationType = "MODULE_GENERATION" | "COMPONENT_SURGERY" | "BUG_FIXING" | "TABLE_GENERATION" | "DMS_GENERATION";

export interface OrchestrationRequest {
  type: OrchestrationType;
  payload: any;
}

/**
 * Domain Coordinator: Especialista en Módulos Completos (CRUD)
 */
class ModuleCoordinator {
  async execute(definition: ModuleDefinition): Promise<ZnActionResult> {
    console.log(`[ModuleCoordinator] Orchestrating full module: ${definition.name}`);
    return await GenerationFlow.run(definition);
  }
}


import { ComponentSurgeryFlow, ComponentSurgeryPayload } from "../../flows/component-surgery";

/**
 * Domain Coordinator: Especialista en Micro-Cirugía (Forms & Viewers)
 */
class ComponentCoordinator {
  async execute(payload: ComponentSurgeryPayload): Promise<ZnActionResult> {
    console.log(`[ComponentCoordinator] Orchestrating component surgery...`);
    return await ComponentSurgeryFlow.run(payload);
  }
}

import { FixerFlow, FixerPayload } from "../../flows/fixer";

/**
 * Domain Coordinator: Especialista en Resolución de Bugs
 */
class FixerCoordinator {
  async execute(payload: FixerPayload): Promise<ZnActionResult> {
    console.log(`[FixerCoordinator] Orchestrating bug fixing...`);
    return await FixerFlow.run(payload);
  }
}

import { TableGenerationFlow, TableGenerationPayload } from "../../flows/table-generation";

/**
 * Domain Coordinator: Especialista en Generación de Tablas Aisladas
 */
class TableCoordinator {
  async execute(payload: TableGenerationPayload): Promise<ZnActionResult> {
    console.log(`[TableCoordinator] Orchestrating isolated table generation...`);
    return await TableGenerationFlow.run(payload);
  }
}

/**
 * Domain Coordinator: Especialista en Gestión Documental (DMS)
 */
class DmsCoordinator {
  async execute(payload: any): Promise<ZnActionResult> {
    console.log(`[DmsCoordinator] Orchestrating DMS component/page generation...`);
    // Por ahora usa el flujo de componentes pero con reglas de DMS
    return await ComponentSurgeryFlow.run(payload);
  }
}

/**
 * Central Orchestrator - El Enrutador Cognitivo de la Plataforma.
 * 
 * Recibe peticiones, identifica el dominio de la tarea y la delega
 * al Sub-Orquestador (Domain Coordinator) correspondiente.
 */
export class CentralOrchestrator {
  private moduleCoordinator = new ModuleCoordinator();
  private componentCoordinator = new ComponentCoordinator();
  private fixerCoordinator = new FixerCoordinator();
  private tableCoordinator = new TableCoordinator();
  private dmsCoordinator = new DmsCoordinator();

  async processRequest(request: OrchestrationRequest): Promise<ZnActionResult> {
    console.log(`[CentralOrchestrator] Routing request type: ${request.type}`);

    switch (request.type) {
      case "MODULE_GENERATION":
        return await this.moduleCoordinator.execute(request.payload as ModuleDefinition);
      
      case "COMPONENT_SURGERY":
        return await this.componentCoordinator.execute(request.payload);
      
      case "BUG_FIXING":
        return await this.fixerCoordinator.execute(request.payload);
        
      case "TABLE_GENERATION":
        return await this.tableCoordinator.execute(request.payload);
      
      case "DMS_GENERATION":
        return await this.dmsCoordinator.execute(request.payload);
        
      default:
        return { success: false, error: { message: "Unknown orchestration type" } };
    }
  }

  // Retrocompatibilidad temporal
  async generateModule(definition: ModuleDefinition): Promise<ZnActionResult> {
    return this.processRequest({ type: "MODULE_GENERATION", payload: definition });
  }
}

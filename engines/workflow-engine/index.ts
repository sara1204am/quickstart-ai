import { ZnActionResult } from "@/core/types";
import { PolicyEngine } from "../policy-engine";

export interface WorkflowStep {
  id: string;
  action: () => Promise<any>;
  policyType: string;
}

/**
 * WorkflowEngine - El Orquestador de Ejecución Secuencial.
 * 
 * Gestiona la ejecución de pasos complejos, asegurando que cada 
 * resultado pase por el PolicyEngine antes de continuar.
 */
export class WorkflowEngine {
  /**
   * Ejecuta una cadena de pasos (Workflow).
   */
  static async executeChain(steps: WorkflowStep[]): Promise<ZnActionResult> {
    console.log(`[WorkflowEngine] Starting chain with ${steps.length} steps.`);
    
    const results: any[] = [];

    for (const step of steps) {
      console.log(`  -> Running step: ${step.id}`);
      
      try {
        const result = await step.action();
        
        // Validación de Política post-ejecución
        const isValid = PolicyEngine.validateAction(step.policyType, result);
        
        if (!isValid) {
          throw new Error(`Policy violation in step ${step.id}`);
        }

        results.push(result);
      } catch (error: any) {
        return {
          success: false,
          error: { code: "WORKFLOW_STEP_FAILED", message: error.message }
        };
      }
    }

    return {
      success: true,
      data: { results }
    };
  }
}

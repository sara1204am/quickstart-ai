/**
 * PolicyEngine - El Guardián de la Arquitectura (v1.3).
 * 
 * Valida que las decisiones de los agentes cumplan con las políticas 
 * corporativas de Tutator antes de ser ejecutadas.
 */
export class PolicyEngine {
  /**
   * Verifica si una acción de agente es válida según las políticas.
   */
  static validateAction(actionType: string, payload: any): boolean {
    console.log(`[PolicyEngine] Validating action: ${actionType}`);
    
    // 1. Regla de Esquemas: Validación Zod obligatoria
    if (actionType === "GENERATE_SCHEMA" && !payload.hasValidation) {
      console.error("  [Policy Violaton] Schema missing Zod validation.");
      return false;
    }

    // 2. Regla de Datos: Listados deben ser Direct Arrays
    if (actionType === "FETCH_DATA" && payload.isListing && payload.structure !== "DIRECT_ARRAY") {
      console.error("  [Policy Violation] Lists must use DIRECT_ARRAY structure.");
      return false;
    }

    // 3. Regla de Layout: No componentes atómicos directos en el flujo modular
    if (actionType === "COMPOSE_UI" && payload.usesAtomicDirectly) {
      console.error("  [Policy Violation] Direct atomic components forbidden. Use Orchestrated Engines.");
      return false;
    }

    // 4. Regla de Diálogo: Layout de Modal restringido
    if (actionType === "MODAL_LAYOUT" && payload.columns > 2) {
      console.error("  [Policy Violation] Modals cannot exceed 2 columns.");
      return false;
    }

    return true;
  }
}

import { PromptEngine } from "../../engines/prompt-engine";

/**
 * ModulePromptBuilder - Constructor de Contexto para Módulos.
 * 
 * Su misión es recolectar las reglas de gobernanza y las especificaciones
 * técnicas para entregárselas a los agentes especialistas.
 */
export class ModulePromptBuilder {
  /**
   * Construye el prompt completo para generar un módulo genérico.
   * Ahora soporta el 'renderingMode' para decidir entre Modal o Ruta.
   */
  static async buildGenerationPrompt(
    moduleName: string, 
    rules: string[], 
    renderingMode: "route" | "modal" = "route"
  ): Promise<string> {
    const layoutInstruction = renderingMode === "modal" 
      ? "IMPORTANTE: Este módulo debe operar en MODO MODAL. El CRUD de creación/edición debe abrirse en un ZnModal."
      : "Este módulo debe operar en MODO RUTA. El CRUD debe navegar a páginas independientes.";

    const baseInstruction = `Genera el módulo de ${moduleName} aplicando la Gobernanza v1.3. ${layoutInstruction}`;
    
    const contextParts = [
      ...rules,
      baseInstruction
    ];

    return PromptEngine.compile(contextParts);
  }
}

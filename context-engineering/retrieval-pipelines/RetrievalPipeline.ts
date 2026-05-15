/**
 * RetrievalPipeline - Pipeline de Recuperación de Contexto.
 *
 * Rol: Centralizar la lógica de recuperación de reglas, esquemas y memoria
 * del sistema para pasarlos a los agentes en el momento correcto.
 *
 * Flujo de Recuperación:
 *  1. El Orquestador recibe un prompt del Prompt Engineer.
 *  2. El Pipeline detecta la entidad, modelo y modo de renderizado.
 *  3. Recupera las reglas relevantes (field-rules, master-architect).
 *  4. Consulta MemorySelector para evitar duplicados.
 *  5. Ensambla el contexto reducido via TokenReducer.
 *  6. Entrega el paquete de contexto a DataAgent y UIAgent.
 */
export class RetrievalPipeline {
  /**
   * Detecta el modo de renderizado del prompt del Prompt Engineer.
   */
  static detectRenderingMode(prompt: string): "route" | "modal" {
    return prompt.toUpperCase().includes("MODAL MODE") ? "modal" : "route";
  }

  /**
   * Extrae el nombre del modelo backend del prompt.
   */
  static extractModel(prompt: string): string {
    const match = prompt.match(/Modelo Backend[:\s]+[`']?(\w+)[`']?/i);
    return match?.[1] || "unknown";
  }

  /**
   * Extrae el nombre de la entidad del prompt.
   */
  static extractEntity(prompt: string): string {
    const match = prompt.match(/Entidad[:\s]+[`']?(\w+)[`']?/i);
    return match?.[1] || "unknown";
  }
}

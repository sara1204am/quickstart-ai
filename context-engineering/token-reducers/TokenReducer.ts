/**
 * TokenReducer - Optimizador de Contexto para Agentes.
 *
 * Rol: Reducir el tamaño del contexto pasado a los agentes eliminando 
 * información redundante o irrelevante para la tarea actual.
 *
 * Estrategia:
 *  - Para SCHEMA_GENERATION: Solo cargar field-rules.md (Sección 1 y 4).
 *  - Para UI_GENERATION: Solo cargar field-rules.md (Sección 2, 3 y 5) + master-architect.md.
 *  - Para SIDEBAR_UPDATE: Solo el archivo Sidebar.tsx actual.
 */
export class TokenReducer {
  /**
   * Selecciona las secciones relevantes de contexto para la tarea indicada.
   */
  static reduce(taskType: "SCHEMA" | "UI" | "SERVICE" | "SIDEBAR", fullContext: string[]): string[] {
    const sectionMap: Record<string, string[]> = {
      SCHEMA: ["field-rules#validation", "field-rules#backend"],
      UI: ["field-rules#branding", "field-rules#engines", "field-rules#modal", "master-architect"],
      SERVICE: ["field-rules#backend"],
      SIDEBAR: ["sidebar-file"],
    };

    const relevantSections = sectionMap[taskType] || [];
    
    // Filtrar el contexto completo manteniendo solo secciones relevantes
    return fullContext.filter(section =>
      relevantSections.some(key => section.toLowerCase().includes(key))
    );
  }
}

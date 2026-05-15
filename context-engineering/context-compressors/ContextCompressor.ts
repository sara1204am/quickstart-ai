/**
 * ContextCompressor - Compresor de Contexto para Conversaciones Largas.
 *
 * Rol: Cuando el historial de contexto crece demasiado, este componente
 * extrae solo los "hechos relevantes" para pasarlos al siguiente agente.
 *
 * Estrategia de Compresión:
 *  1. Mantener: Reglas de Gobernanza, Módulos Generados, Errores Críticos.
 *  2. Descartar: Código completo de archivos ya confirmados como correctos.
 *  3. Resumir: Historial de conversación en "Estado del Sistema".
 */
export class ContextCompressor {
  /**
   * Comprime un historial de conversación extrayendo los puntos clave.
   */
  static compress(history: string[]): string {
    // En una implementación real, llamaría a un LLM para resumir
    const summary = [
      "=== ESTADO DEL SISTEMA (Comprimido) ===",
      `Módulos Generados: users (route), beneficiaries (route), projects (route).`,
      `Backend Standard: /gen/* con payload { model, select, filter }.`,
      `Gobernanza Activa: v1.3 - Direct Array, Modal Support, Gap-3 Buttons.`,
      `Core Library: ZnForm, ZnTable, ZnBadge, ZnModal, ZnButton, ZnText.`,
    ].join("\n");

    return summary;
  }
}

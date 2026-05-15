import { ZnActionResult } from "@/core/types";

/**
 * PromptEngine - El Compilador de Instrucciones.
 * 
 * Este motor toma fragmentos de contexto y los transforma en un 
 * prompt coherente y optimizado para los agentes.
 */
export class PromptEngine {
  /**
   * Compila un prompt final basado en múltiples fuentes de contexto.
   */
  static compile(parts: string[]): string {
    return parts
      .map(p => p.trim())
      .filter(p => p.length > 0)
      .join("\n\n---\n\n");
  }

  /**
   * Envuelve el contenido en una estructura de instrucciones para LLM.
   */
  static wrapInInstruction(content: string, role: string): string {
    return `ROL: ${role}\n\nINSTRUCCIONES:\n${content}\n\nRESPONDE SOLO CON CÓDIGO O JSON SEGÚN CORRESPONDA.`;
  }
}

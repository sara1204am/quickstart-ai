/**
 * DefaultChainPolicy - Política de Continuidad de Cadena.
 * 
 * Define las reglas de recuperación y reintento cuando un 
 * agente no cumple con los estándares.
 */
export const DefaultChainPolicy = {
  maxRetries: 3,
  onValidationError: "REPLAN", // Volver al agente de arquitectura
  onExecutionError: "ABORT",
  strictMode: true,
  logLevel: "VERBOSE"
};

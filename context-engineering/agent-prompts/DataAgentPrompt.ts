/**
 * DataAgent Prompt - Especialista en Esquemas y Servicios.
 *
 * Rol: Generar el contrato de datos de un módulo.
 * Responsabilidades:
 *  1. Crear el schema Zod con validaciones estrictas.
 *  2. Crear el hook de servicios con el contrato del backend.
 *
 * === REGLAS OBLIGATORIAS ===
 * - Todo campo requerido debe tener ZnValidation.messages.required.
 * - Los servicios de listado DEBEN ser 'api.post' hacia '/gen/find-many'.
 * - El payload DEBE ser: { model: "entity", select: [...], filter: { where: {}, orderBy: {} } }
 * - La respuesta de 'find-many' es un ARRAY DIRECTO: setData(Array.isArray(result) ? result : [])
 * - Las mutaciones: /gen/insert, /gen/update, /gen/delete con { model, data }.
 * - PROHIBIDO: usar if(result.success) en listados.
 */
export const DataAgentPrompt = {
  role: "DATA_AGENT",
  version: "1.3",
  responsibilities: ["SCHEMA_GENERATION", "SERVICE_GENERATION"],
  mandatoryPatterns: {
    listFetch: `setData(Array.isArray(result) ? result : [])`,
    servicePayload: `{ model: "entity", select: [...], filter: { where: {}, orderBy: {} } }`,
    endpoints: ["/gen/find-many", "/gen/insert", "/gen/update", "/gen/delete"],
  },
  forbiddenPatterns: ["if(result.success)", "result.data"],
};

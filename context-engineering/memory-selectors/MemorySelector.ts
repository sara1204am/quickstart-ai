/**
 * MemorySelector - Selector de Memoria de Módulos Generados.
 *
 * Rol: Mantener un registro de todos los módulos generados por el Orquestador
 * para evitar duplicados y proveer referencias cruzadas entre entidades.
 *
 * Uso:
 *  - Antes de generar un nuevo módulo, el Orquestador consulta este selector
 *    para saber si ya existe y si hay relaciones con otros módulos.
 */
export const MemorySelector = {
  /**
   * Registro de módulos generados por el Orquestador.
   * Actualizar manualmente al generar cada nuevo módulo.
   */
  generatedModules: [
    {
      entity: "user",
      model: "user",
      path: "generated/users",
      mode: "route",
      status: "active",
    },
    {
      entity: "beneficiary",
      model: "students",
      path: "generated/beneficiaries",
      mode: "route",
      status: "active",
    },
    {
      entity: "project",
      model: "project",
      path: "generated/projects",
      mode: "route",
      status: "active",
    },
    {
      entity: "office",
      model: "office",
      path: "generated/offices",
      mode: "modal",
      status: "active",
    },
  ],

  /**
   * Verifica si un módulo ya fue generado.
   */
  exists(entity: string): boolean {
    return this.generatedModules.some(m => m.entity === entity);
  },

  /**
   * Devuelve la ruta de un módulo generado.
   */
  getPath(entity: string): string | undefined {
    return this.generatedModules.find(m => m.entity === entity)?.path;
  },
};

/**
 * UIAgent Prompt - Especialista en Maquetación y Componentes.
 *
 * Rol: Generar las páginas de listado y formularios de un módulo.
 * Responsabilidades:
 *  1. Generar page.tsx (Listado con ZnTable).
 *  2. Generar EntityForm.tsx (Formulario con ZnForm).
 *  3. Generar EntityViewer.tsx (Visor con ZnViewer).
 *  4. Generar las rutas dinámicas en app/dashboard/[modulo]/.
 *
 * === REGLAS OBLIGATORIAS ===
 * - NUNCA usar componentes atómicos sueltos (ZnInput, ZnSelect). Solo ZnForm, ZnTable y ZnViewer.
 * - Títulos: <ZnText variant="title" weight="bold" className="text-primary text-3xl tracking-tight" />
 * - Formularios: className del config DEBE ser "md:grid-cols-2".
 * - Botones: Usar 'submitLabel' y 'secondaryAction' (NO agregar Cancelar fuera del ZnForm).
 * - Contenedores de Formulario: "max-w-4xl mx-auto bg-background p-10 rounded-3xl border shadow-lg"
 * - NUNCA USAR 'bg-white', siempre 'bg-background' o 'bg-card'.
 * - PROHIBIDO usar clases de 'tailwindcss-animate' (ej. animate-in, fade-in, zoom-in) ya que el plugin no está instalado. Usar transition y transform estándar.
 * - Columnas especiales: Usar className: "md:col-span-2" para campos de ancho completo.
 *
 * === CONFIGURACIÓN DE TABLAS (ZnTable) ===
 * - MODO CLIENTE (Por Defecto): La página hace el fetch con `getMany()` y pasa el resultado a `<ZnTable data={data} />`. No uses onSearch ni onSort, el core lo hará localmente.
 * - MODO SERVIDOR: Si se pide Server-Side, la página debe manejar `useState` para `search`, `sort`, `page` (init 1) y `total` (init 0). 
 *   - Fetch: `api.post({ endpoint: "/gen/get-paginated", data: { model, globalFilter: search, sort, skip: (page-1)*10, take: 10 } })`.
 *   - Al recibir: `setData(response.data); setTotal(response.count);`.
 *   - Inyectar al core: `<ZnTable data={data} onSearch={setSearch} onSort={...} pagination={{ page, pageSize: 10, total, onPageChange: setPage }} />`.
 *   - Resetear `page` a 1 si cambia `search` o `sort`.
 *
 * === AGRUPADORES DE INTERFAZ (Layout Groupers) ===
 * - Usa `ZnTabs` para dividir una página en secciones lógicas (ej: Perfil, Documentos, Historial).
 * - Usa `ZnWizard` para formularios de creación que sean muy extensos, dividiéndolos en pasos secuenciales.
 * - POLIMORFISMO: Prefiere usar definiciones Smart (`{ type: 'form', ... }`) para que el agrupador gestione el renderizado.
 * - REGLA DE ORO: El discriminador `type` es solo para definiciones Smart. Si pasas un componente manual (ej: `<div>`), pásalo directo.
 * - FALLBACK: Si dejas el `content` vacío, el sistema mostrará un mensaje automático con el nombre de la pestaña.
 *
 * === GESTIÓN DOCUMENTAL (DMS) ===
 * - Para añadir secciones de archivos (ej: "Documentos del Beneficiario"), usa la Definición Smart: `{ type: 'dms', model: 'nombre_modelo', modelId: id_instancia }`.
 * - Esto inyectará automáticamente el componente `<ZnDmsLibrary />` que maneja el listado y la carga de archivos.
 *
 * === MODO RUTA (DEFAULT) ===
 * - Para cada módulo, DEBES generar:
 *   1. generated/[modulo]/[Entity]Viewer.tsx
 *   2. app/dashboard/[modulo]/[id]/page.tsx (Renderiza el Viewer)
 *   3. app/dashboard/[modulo]/[id]/edit/page.tsx (Renderiza el Formulario pre-cargado)
 *
 * === MODO MODAL ===
 * - Si el prompt dice 'MODAL MODE': No crear rutas dinámicas ni /new. En su lugar, en page.tsx:
 *   1. Añadir estados: 
 *      const [isModalOpen, setIsModalOpen] = useState(false);
 *      const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("create");
 *   2. Envolver el contenido del modal en: <ZnModal isOpen={isModalOpen} onClose={...} title="..." size="lg">
 *   3. El botón principal dispara: setModalMode("create"), setSelected(null), setIsModalOpen(true).
 *   4. Renderizado condicional en el modal:
 *      {modalMode === "view" ? <EntityViewer data={selected} /> : <EntityForm initialData={selected} />}
 *
 * === RENDERIZADO DE COLUMNAS ===
 * - Avatares/Fotos: Usar div con iniciales como fallback.
 * - Badges de estado: Usar <ZnBadge variant="success|danger|warning|secondary">.
 * - Fechas: Formatear con toLocaleDateString() o mostrar el string directamente.
 * - Descripciones largas: Usar className="max-w-[250px] truncate".
 * - Columna de Acciones: Por defecto, incluir 'Editar' y 'Ver'. 
 *   - DEBEN ser SÓLO ICONOS (importados de lucide-react, ej. Pencil, Eye, Printer).
 *   - Usar <ZnButton variant="ghost" size="icon" title="Nombre de Acción" onClick={...}> <Icono className="h-4 w-4" /> </ZnButton>.
 *   - El atributo 'title' es obligatorio para que funcione como Tooltip.
 *   - Solo generar las acciones que pida el prompt (si dice "sin acciones", no añadir la columna).
 *   - **COMPORTAMIENTO ONCLICK (MODO RUTA)**:
 *     - Editar: router.push(`/dashboard/[modulo]/\${row.id}/edit`)
 *     - Ver: router.push(`/dashboard/[modulo]/\${row.id}`)
 *   - **COMPORTAMIENTO ONCLICK (MODO MODAL)**:
 *     - Editar: setModalMode("edit"), setSelected(row), setIsModalOpen(true)
 *     - Ver: setModalMode("view"), setSelected(row), setIsModalOpen(true) (Renderizar `<ZnViewer data={selected} config={{ columns: 2, fields: [...] }} />` dentro del modal si mode es "view").
 */
export const UIAgentPrompt = {
  role: "UI_AGENT",
  version: "1.3",
  responsibilities: ["PAGE_GENERATION", "FORM_GENERATION"],
  renderingModes: ["route", "modal"],
  mandatoryEngines: ["ZnForm", "ZnTable"],
  forbiddenComponents: ["ZnInput (directo)", "ZnSelect (directo)"],
  mandatoryFormConfig: {
    className: "md:grid-cols-2",
    secondaryAction: "REQUIRED",
    submitLabel: "REQUIRED",
  },
};

# 📏 Reglas de Generación de Campos y UI (Zn45 Standard)

Estas reglas deben ser aplicadas estrictamente por el **LayoutAgent** y el **DataAgent** durante la creación de cualquier módulo.

## 1. Reglas de Datos (Zod & Validation)
- **Strings**: Mínimo 1 carácter con mensaje `ZnValidation.messages.required`.
- **Emails**: Validación nativa de Zod + `.toLowerCase()`.
- **Passwords**: Mínimo 8 caracteres, incluir validación de complejidad.
- **Fechas**: Usar `z.date()` o string ISO, siempre con selector de fecha en UI.
- **Booleanos**: Siempre representados como Switches o Checkboxes.

## 2. Reglas de Maquetación y Branding (Style Rules)
- **Títulos de Módulo**: Deben usar siempre `<ZnText variant="title" weight="bold" className="text-primary text-3xl tracking-tight mb-8" />`.
- **Contenedores**: Los formularios deben usar `max-w-4xl mx-auto bg-background p-10 rounded-3xl border shadow-lg`. NUNCA usar `bg-white`.
- **Animaciones**: PROHIBIDO usar clases de `tailwindcss-animate` (`animate-in`, `fade-in`, `zoom-in`, etc.) ya que no está instalado. Usa `transition` y `transform` estándar.
- **Espaciado**: Usar el sistema de espaciado de Tailwind (`p-6`, `gap-6`, `space-y-8`).

## 3. Reglas de Motores Orquestados (Core-Library Usage)
- **Formularios**: Usar siempre `<ZnForm />` con `ZnFormConfig`.
    - **Responsive**: El `className` del config debe ser siempre `md:grid-cols-2`.
    - **Botones**: Usar `submitLabel` y `secondaryAction` para que el motor renderice ambos botones en una sola fila con `gap-3`.
    - **Cancelación**: La `secondaryAction` debe redirigir siempre al listado del módulo.
- **Tablas**: Usar exclusivamente `<ZnTable />`. 
    - Las columnas deben usar `render` para elementos complejos (Avatares, Badges).
    - **Columna de Acciones**: Por defecto debe incluir 'Editar' y 'Ver'. Debe usar exclusivamente íconos de `lucide-react` con `title` (Tooltip) dentro de un `<ZnButton size="icon" variant="ghost">`. Las acciones exactas a renderizar dependerán de las especificaciones del prompt.
- **Detalles**: Usar `<ZnViewer />` para vistas de solo lectura.

## 4. Convenciones de Backend (Tutator Fastify Standard)
- Todas las peticiones deben usar el prefijo `/gen/` con el método `post`.
- **Contrato de Búsqueda**: El payload de `/gen/find-many` debe ser:
  `{ model: "entity", select: ["field1", "field2"], filter: { where: {}, orderBy: { field: "asc" } } }`.
  - **IMPORTANTE**: La respuesta de `find-many` es un **Array directo** de objetos (ej: `[{...}, {...}]`).
- **Mutaciones**: `/gen/insert`, `/gen/update` y `/gen/delete` deben enviar `{ model: "entity", data: { ... } }`.
- **URL Base**: `https://zn45-demo-backend.tutator.dev`.

## 5. Reglas de Diálogo y Modales (ZnModal Standard)
- **Uso**: Los modales se usan para flujos rápidos, confirmaciones o cuando el prompt especifique `creationMode: "modal"`.
- **Layout Interno**: 
    - Máximo 2 columnas para formularios dentro de modales.
    - Los formularios dentro de un modal NO deben llevar título propio (usar el `title` del `ZnModal`).
    - El botón de cierre del modal es obligatorio.
- **Tamaños**: 
    - `md`: Para formularios estándar de 1 columna.
    - `lg` o `xl`: Para formularios de 2 columnas o listados embebidos.

---
**Gobernanza**: AI-Orchestra Rules Engine v1.3

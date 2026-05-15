# 🧠 AI-Orchestra: Manual del Motor de Orquestación

Este documento describe la arquitectura del **Ecosistema Agéntico** diseñado para la generación autónoma de módulos. El sistema no genera código de forma lineal, sino que opera mediante una red de especialistas gobernados por políticas.

---

## 🏗️ 1. Los Pilares del Ecosistema

El sistema se divide en cuatro dominios de inteligencia:

### A. Motores de Ejecución (`/engines`)
Son el "hardware lógico" que procesa las tareas.
- **PromptEngine**: Compila y optimiza las instrucciones para los LLMs.
- **PolicyEngine**: Actúa como el guardián arquitectónico, validando que el código generado no viole reglas corporativas.
- **WorkflowEngine**: Orquesta la ejecución secuencial de los agentes, manejando estados y errores.

### B. Ingeniería de Contexto (`/context-engineering`)
Es la "memoria y valores" del sistema.
- **System Prompts**: Contiene el `MasterArchitect.md` y las `FieldRules.md`. Son las leyes inmutables.
- **Prompt Builders**: Ensamblan dinámicamente el contexto necesario para cada tarea específica.
- **Chain Policies**: Definen el comportamiento del flujo (Ej: qué hacer si una validación falla).

### C. Agentes Especialistas (`/agents/specialists`)
Son los "expertos" en tareas técnicas.
- **DataAgent**: Experto en modelos de datos, Zod y servicios API.
- **UIAgent**: Experto en maquetación declarativa usando la `core-library`.

### D. El Orquestador (`/agents/orchestrator`)
Es el "Comandante Jefe". Recibe el prompt del usuario, analiza la intención y pone en marcha el flujo adecuado.

---

## 🔄 2. Flujo de Generación (The Generation Flow)

Cuando solicitas la creación de un módulo (ej. Usuarios), el sistema sigue este proceso:

1.  **Analizar**: El `Orchestrator` recibe la `ModuleDefinition`.
2.  **Construir Contexto**: El `ModulePromptBuilder` recolecta las reglas de arquitectura y diseño.
3.  **Ejecutar Cadena**: El `WorkflowEngine` inicia la secuencia:
    - **Paso 1 (Data)**: El `DataAgent` genera `schemas.ts` y `services.ts`. El `PolicyEngine` verifica la integridad del esquema.
    - **Paso 2 (UI)**: El `UIAgent` genera las páginas Next.js. El `PolicyEngine` verifica que se usen motores orquestados (`ZnForm`/`ZnTable`).
4.  **Finalizar**: El sistema registra el módulo y deposita los archivos en `/generated`.

---

## 🛠️ 3. Gobernanza y Reglas de Oro

El sistema opera bajo un modelo de **Gobernanza Estricta**:
- **Unidad Mínima**: La unidad de UI es el **Motor** (`ZnForm`), no el componente atómico.
- **Validación Obligatoria**: No existe campo sin contrato de validación (Zod).
- **Independencia de Dominio**: El motor es genérico; puede crear Usuarios, Oficinas o cualquier entidad nueva siguiendo las mismas leyes.

---
## 📊 Diagrama de Operación

```mermaid
graph TD
    UserPrompt[Prompt del Usuario] --> Orchestrator
    Orchestrator --> Context[PromptBuilder + Rules]
    Context --> Workflow[WorkflowEngine]
    Workflow --> DataAgent[DataAgent]
    DataAgent --> Policy1{Policy Check}
    Policy1 -- OK --> UIAgent[UIAgent]
    UIAgent --> Policy2{Policy Check}
    Policy2 -- OK --> GeneratedCode[Directorio /generated]
    Policy1 -- FAIL --> Retry[Retry / Replan]
```

## ⌨️ 4. Protocolo de Comunicación: El Prompt Maestro

Para que el Orquestador active el flujo correctamente, el prompt del **Prompt Engineer** (vía Antigravity) debe seguir este esquema de "Especificación Técnica":

### Ejemplo de Prompt para el Módulo de Usuarios:

> "Orquestador, genera el módulo de **Usuarios** con las siguientes especificaciones:
> - **Entidad**: Usuario (Plural: Usuarios).
> - **Campos**:
>   - `name`: Texto, obligatorio, label: 'Nombre Completo'.
>   - `email`: Email, obligatorio, único.
>   - `role`: Select (Admin, Editor, Viewer), obligatorio.
>   - `status`: Boolean (Activo/Inactivo).
> - **Acciones**: CRUD Completo (Listado, Creación, Edición).
> - **Regla Especial**: El campo `password` solo es obligatorio en la creación.
> - **Layout**: Usar 2 columnas para el formulario."

### Ejemplo de Prompt para Módulo con Modal (Oficinas):

> "Orquestador, genera el módulo de **Oficinas** con las siguientes especificaciones:
> - **Entidad**: Oficina (Plural: Oficinas).
> - **Campos**: `name`, `code`, `city` (Select), `status`.
> - **MODAL MODE**: El botón de 'Nueva Oficina' y la 'Edición' deben abrirse en un **Modal** (`size: lg`) dentro de la misma página, sin navegar a otra ruta.
> - **Navegación**: Añadir al Sidebar."

### Ejemplos de Especificación de Acciones (Botones de Tabla):
Si no se especifica, el Orquestador generará 'Editar' y 'Ver'. Puedes controlarlo así:
- **Solo Ver**: `Acciones: Solo Ver (Ícono de ojo).`
- **Ver y Editar**: `Acciones: Ver y Editar.`
- **Sin Acciones**: `Acciones: Sin acciones (no generar la columna de acciones).`
- **Acciones Custom**: `Acciones: Editar, Ver y Imprimir.`

### ¿Cómo lo procesa el Orquestador?
1. **Identifica la Entidad**: Crea el directorio `generated/[modulo]`.
2. **Genera el Contrato**: El `DataAgent` crea el esquema Zod y el servicio API (`schemas.ts`, `services.ts`).
3. **Compone la UI**: El `UIAgent` entra en acción dependiendo del modo:

   **Modo Ruta (Por Defecto)**:
   - Genera el Formulario (`[Entity]Form.tsx`).
   - Genera el Visor (`[Entity]Viewer.tsx`).
   - Genera la tabla de listado principal (`page.tsx`).
   - Genera las rutas dinámicas en `app/dashboard/[modulo]/:`
     - `/new/page.tsx` (Creación)
     - `/[id]/page.tsx` (Solo lectura, renderiza el Visor)
     - `/[id]/edit/page.tsx` (Edición, renderiza el Formulario)

   **Modo Modal (`MODAL MODE`)**:
   - Genera el Formulario (`[Entity]Form.tsx`).
   - Genera el Visor (`[Entity]Viewer.tsx`).
   - En `page.tsx` (Listado principal), inyecta los estados de React (`isModalOpen`, `modalMode: 'create' | 'edit' | 'view'`) y el componente `<ZnModal>`.
   - NO genera el directorio `/new` ni las rutas dinámicas `/[id]`, ya que todo ocurre sin recargar la página.

---
**Versión**: 1.2.0 | **Framework**: AI-Orchestra Engine

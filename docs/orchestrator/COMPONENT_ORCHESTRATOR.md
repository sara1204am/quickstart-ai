# 🛠️ Component Orchestrator (Micro-Cirugía de UI)

El **Component Orchestrator** es un flujo especializado (ejecutado por el `ComponentAgent`) diseñado exclusivamente para la creación, edición precisa y corrección de bugs de componentes de interfaz (**Formularios** y **Visores**).

A diferencia del flujo principal (que genera módulos CRUD completos), este orquestador opera como un "micro-cirujano". Su universo se limita a `ZnForm`, `ZnViewer` y las reglas de validación `Zod`.

---

## 🏗️ 1. Arquitectura y Gobernanza

1. **Aislamiento Estricto**: Los formularios (`[Entity]Form.tsx`) y los visores (`[Entity]Viewer.tsx`) **NUNCA** deben coexistir en el mismo archivo. Nacen y evolucionan por separado.
2. **Sincronización Zod**: Todo formulario generado o editado debe tener su esquema de Zod asociado y sincronizado con sus campos.
3. **Regla Delta (Edición)**: Al editar un componente existente, el Orquestador preservará **absolutamente todos** los campos que no hayan sido mencionados explícitamente en el prompt. No se reescribe desde cero, se parchea.
4. **Motor Exclusivo**: Queda prohibido el uso de inputs HTML nativos o etiquetas sueltas. Todo pasa a través de las configuraciones de `ZnForm` y `ZnViewer`.

---

## 💡 2. Anatomía de un Prompt Perfecto

Para garantizar que el Orquestador entienda tu petición sin cometer errores destructivos (como reescribir el componente entero o borrar campos existentes), tu prompt siempre debe tener estos 3 elementos clave:

1. **Invocación del Especialista**: Llamar explícitamente al agente adecuado (ej. `@ComponentAgent` o `Component Orchestrator`).
2. **Contexto Objetivo**: Mencionar el nombre exacto del archivo o componente que se va a intervenir (`[Nombre]Form.tsx` o `[Nombre]Viewer.tsx`).
3. **Restricción de Seguridad**: Declarar explícitamente la "Operación Delta" para blindar el código existente.

**✅ Ejemplo de Prompt Perfecto (Golden Standard):**
> "Orquestador (ComponentAgent), necesito aplicar una micro-cirugía en el `OfficeForm.tsx`. 
> Requiero que agregues un nuevo campo booleano llamado `isHeadquarters` justo debajo del campo `cityCt`. También asegúrate de añadir este campo al `OfficeSchema` (Zod). 
> **Regla estricta**: Aplica una Operación Delta. Mantén absolutamente todos los demás campos y configuraciones de la UI exactamente como están."

---

## 📝 3. Ejemplos de Prompts: Flujo de Creación (Zero-to-One)

Puedes solicitar crear solo un Formulario, solo un Visor, o ambos simultáneamente.

### Crear Ambos (Formulario y Visor)
> "ComponentAgent, genera el **Formulario** y el **Visor** para la entidad `Vehiculo`.
> - Campos requeridos: `placa` (texto, único), `marca` (Select: Toyota, Nissan, Ford), `anio` (número, min 2000).
> - Zod: Asegúrate de incluir reglas estrictas de Zod para estos 3 campos.
> - Layout: Ambos componentes a 2 columnas.
> Mantén los componentes en archivos aislados."

### Crear Solo Visor (Read-Only)
> "ComponentAgent, genera solo el `EmployeeViewer.tsx` para mostrar los datos de un empleado.
> Muestra los campos: `nombreCompleto`, `salario` (tipo moneda), y `fechaContratacion` (tipo fecha).
> Layout: 3 columnas."

---

## 🔬 4. Ejemplos de Prompts: Flujo de Edición (Operación Delta)

¡Cuidado! Este es el flujo más poderoso pero delicado. La orden debe ser clara sobre qué cambiar, asumiendo que **el resto se queda igual**.

### Añadir y Eliminar Campos
> "ComponentAgent, en el archivo `BeneficiaryForm.tsx`:
> 1. Añade un nuevo campo `telefonoEmergencia` (texto, obligatorio) justo debajo de `direccion`.
> 2. Elimina el campo `codigoPostal`.
> 3. Actualiza el esquema Zod respectivo.
> **Regla Delta**: No modifiques ni elimines ninguno de los otros campos existentes."

### Cambiar Keys de Base de Datos y Labels
> "ComponentAgent, en el `OfficeViewer.tsx`:
> 1. El campo que dice 'Ciudad' ahora debe llamarse 'Ciudad o Municipio'.
> 2. El campo que está mapeado a la key `cityCt` debe cambiar a mapearse con la key `municipality_id`.
> No toques los demás campos."

---

## 🐛 5. Ejemplos de Prompts: Flujo de Resolución de Bugs (Fixer Flow)

Diseñado para resolver discrepancias técnicas entre Zod, la UI y la Base de Datos.

### Desajuste de Zod vs UI
> "ComponentAgent, tengo un bug en el `UserForm`. Al enviar, Zod arroja error en `edad` diciendo 'Expected number, received string'.
> Por favor revisa el tipo de campo en el `ZnFormConfig` y sincronízalo con el esquema Zod para que haga el casteo correcto."

### Selectores sin Opciones
> "ComponentAgent, en el `ProjectForm`, el campo `estadoProyecto` es un Select pero aparece vacío.
> Asígnale las opciones estáticas (Planificación, Ejecución, Finalizado) en la configuración del campo."

---

## 🧩 6. Operaciones Combinadas (Layout + Componentes)

Cuando el diseño exige que el componente (el Visor o Formulario) conviva con elementos externos complejos en la página (como Headers especiales, botones de acción ajenos al form, o layouts divididos), debes usar un **Prompt Combinado** que instruya tanto al `@ComponentAgent` como al `@UIAgent` (o al Orquestador Central directamente).

### Ejemplo: Visor de dos paneles con Header de Página
> "Orquestador, necesito construir la pantalla de perfil. Esta es una tarea de dos pasos:
> 
> **Paso 1: Micro-Cirugía del Visor (@ComponentAgent)**
> Crea el archivo aislado `ProfileViewer.tsx`. El diseño requiere mostrar dos bloques de información en paralelo. Renderiza dos instancias de `<ZnViewer>` dentro de un `div` con `grid md:grid-cols-2 gap-8`:
> - **Visor 1**: `title: "User information"`. Campos: `firstName`, `lastName`, `email`.
> - **Visor 2**: `title: "Account Details"`. Campos: `username`, `role`.
> 
> **Paso 2: Composición de la Página (@UIAgent)**
> En el archivo de la página (`app/dashboard/settings/page.tsx`), importa y renderiza el `ProfileViewer`. 
> En la parte superior de la página, implementa un Header estándar:
> - Usa `<ZnText variant="title" weight="bold">` para el título "My Information".
> - Alineado a la derecha, coloca un `<ZnButton>` primario que diga "Edit" (usa el ícono `Pencil`)."

### Ejemplo: Formulario inyectado dentro de un Modal
> "Orquestador, necesito habilitar la edición del perfil mediante un modal. Hazlo en dos pasos:
> 
> **Paso 1: Creación del Formulario (@ComponentAgent)**
> Crea el archivo aislado `ProfileForm.tsx`. Organiza a 2 columnas usando `ZnForm` los campos: `firstName`, `lastName`, `email`, `phoneNumber`, `username`, `office`, y `role`. Incluye su esquema Zod.
> 
> **Paso 2: Integración del Modal en la Página (@UIAgent)**
> En el archivo `app/dashboard/settings/page.tsx`:
> 1. Convierte el archivo a `"use client"`.
> 2. Crea un estado booleano `isEditModalOpen`.
> 3. Conecta el botón primario de "Edit" para que ponga el estado en `true`.
> 4. Importa `<ZnModal>` y renderízalo al final de la página controlando su apertura con el estado. Título: 'Edit My Information'.
> 5. Dentro del modal, renderiza el `<ProfileForm>`."

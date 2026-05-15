# 📊 Table Orchestrator (Micro-Cirugía de Tablas)

El **Table Orchestrator** (gobernado por el `@TableAgent`) es el especialista encargado de construir el componente de interfaz `<ZnTable>`. Este agente crea envoltorios inteligentes ("Smart Wrappers") alrededor del core puro de tablas, permitiendo inyectarlas en cualquier página o dashboard sin generar un módulo CRUD completo.

## 🏗️ 1. Arquitectura Pure Core

La plataforma separa estrictamente la visualización de la obtención de datos:
- **`ZnTable` (Core)**: Es "tonto" (Dumb). Solo pinta la data que recibe y emite eventos si el usuario busca o hace clic en una cabecera para ordenar.
- **`[Entity]Table.tsx` (Smart Wrapper)**: Es el componente generado por el Agente. Este maneja la conexión con la API, el estado de búsqueda (`useState`), y le inyecta la data final al core.

---

## 💡 2. Anatomía de un Prompt para Tablas

Para que el Orquestador genere exactamente lo que necesitas, debes especificar:
1. **Invocación del Especialista**: `@TableAgent`.
2. **Nombre del Componente**: Ej. `TransactionsTable.tsx`.
3. **Columnas Requeridas**: Nombre y tipo de campo.
4. **Modo de Fetching**: `Client-Side` (por defecto) o `Server-Side`.
5. **Acciones**: Botones de la última columna.

---

## 📝 3. Ejemplos Prácticos

### Ejemplo 1: Tabla Client-Side (La más rápida)
En este modo, el componente asume que un padre superior le pasará la data ya cargada. Es útil para sub-tablas o dashboards pequeños.

> "@TableAgent, genera el componente `RecentOrdersTable.tsx` en `app/dashboard/components`.
> **Modo**: Client-side (debe recibir `data` por prop).
> **Columnas**:
> - `orderId`: Texto.
> - `clientName`: Texto.
> - `total`: Número.
> - `status`: Badge (Pending, Completed).
> **Acciones**: Solo incluir el botón de 'Ver' (ojo)."

*(El Agente generará un componente que renderiza `<ZnTable>` y que confía en el filtrado local del core).*

### Ejemplo 2: Tabla Server-Side Inteligente (Con Fetching Autónomo)
Este modo es para listas gigantescas. La tabla tomará el control total de buscar y cargar más datos desde el backend usando paginación/scroll infinito nativo.

> "@TableAgent, crea `MassiveUsersTable.tsx`.
> **Modo**: Server-Side Autónomo.
> **Comportamiento**: Debe importar `useZnApi`, manejar su propio estado de búsqueda, ordenamiento y paginación (page, total). Debe disparar el endpoint `/gen/get-paginated` enviando el payload `{ model: 'user', globalFilter: search, sort, skip: (page-1)*50, take: 50 }`. Al recibir la respuesta, debe actualizar los datos y el total de registros.
> **Columnas**: `firstName`, `lastName`, `email`.
> **Acciones**: Ver y Editar."

*(El Agente generará un componente que declara sus propios `useState`, hace el fetch, y le pasa `onSearch={setSearch}` y `onSort={setSort}` al `<ZnTable>` core).*

### Ejemplo 3: Tabla con Acciones Custom y UI Inyectada
Cuando necesitas botones de acción específicos (fuera del estándar Ver/Editar) o componentes visuales combinados.

> "@TableAgent, genera `ApprovalsTable.tsx`.
> **Modo**: Client-side.
> **Columnas**: `requestName`, `date`, `amount`.
> **Acciones Custom**: 
> 1. 'Aprobar' (Usa un botón variant='success' con ícono de Check).
> 2. 'Rechazar' (Usa un botón variant='destructive' con ícono de X).
> **Nota**: Ambos botones deben simplemente emitir un console.log con el ID por ahora."

---

## ⚙️ Reglas de Gobernanza Aplicadas
El TableAgent **NUNCA**:
- Escribirá código HTML de tabla (`<table>`, `<tr>`) manualmente.
- Generará directorios de rutas de Next.js (`[id]/page.tsx`). Para eso se usa el flujo completo del Orquestador.
- Acoplará el Core visual con llamadas `fetch` de navegador (siempre usará `useZnApi` a través del Smart Wrapper).

# 🏛️ Arquitectura Técnica: Tutator ZN45 Platform

Este documento detalla los pilares técnicos sobre los que se construye la plataforma.

## 1. Patrón "Smart Component"
A diferencia de los componentes UI tradicionales, nuestros componentes en `core-library` se dividen en dos categorías:

-   **Presentational**: (Ej: `ZnDms.tsx`) Se encargan solo de la UI y reciben datos/acciones por props.
-   **Smart/Library**: (Ej: `ZnDmsLibrary.tsx`) Contienen la lógica de negocio, se conectan a la API y gestionan el estado global de la característica.

## 2. Motor de Orquestación (Agents & Flows)
La generación de código no es estática. El `CentralOrchestrator` delega tareas a coordinadores especializados:

| Coordinador | Responsabilidad | Flujo Asociado |
| :--- | :--- | :--- |
| `ModuleCoordinator` | Generación de módulos CRUD completos | `GenerationFlow` |
| `ComponentCoordinator` | Inserción de Forms/Viewers en layouts | `ComponentSurgeryFlow` |
| `DmsCoordinator` | Orquestación de repositorios de archivos | `ComponentSurgeryFlow` (DMS mode) |
| `TableCoordinator` | Tablas de datos aisladas | `TableGenerationFlow` |

## 3. Protocolo de Comunicación (API Layer)
Utilizamos `useZnApi` que actúa como un proxy inteligente:
-   **Online**: Envía peticiones directas al backend genérico (`/gen/*` o rutas especializadas).
-   **Offline**: (En desarrollo) Maneja una cola de sincronización (Outbox) para garantizar la persistencia en entornos de baja conectividad.

## 4. Gestión de Estado
Preferimos el estado local reactivo y `useCallback` para operaciones costosas. El estado global se reserva para la sesión de usuario y preferencias de sistema.

## 5. Diseño Estético
-   **Tipografía**: Geist / Inter.
-   **Paleta**: Slate / Indigo con acentos de estado (Destructive/Success).
-   **Interactividad**: Framer Motion para transiciones suaves y Micro-animaciones en botones y modales.

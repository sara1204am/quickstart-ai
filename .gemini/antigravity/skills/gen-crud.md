---
name: "gen-crud"
description: "Genera un módulo CRUD completo (Lista, Formulario, Detalle) basado en el motor de orquestación de Tutator ZN45."
---

# 🚀 Skill: Generación de Módulo CRUD

Este comando delega la creación de un módulo completo al `CentralOrchestrator`.

## 📋 Parámetros Requeridos
- `name`: Nombre de la entidad (ej: 'Producto').
- `fields`: Lista de campos con tipos y validaciones.
- `model`: Nombre del modelo en el backend (ej: 'product').

## 🛠️ Instrucciones de Ejecución

1.  **Definición de Contrato**:
    - Generar la interfaz de TypeScript para la entidad en `generated/[name]/types.ts`.
    - Definir el esquema de validación.

2.  **Generación de Servicios**:
    - Crear los servicios de API usando `useZnApi` y los endpoints `/gen/*`.

3.  **Construcción de UI**:
    - Generar la tabla inteligente (`ZnTable`).
    - Generar el formulario dinámico (`Form`).
    - Generar la vista de detalle.

4.  **Orquestación**:
    - Llamar al `CentralOrchestrator` con el tipo `MODULE_GENERATION`.
    - Registrar el módulo en el Sidebar de la aplicación.

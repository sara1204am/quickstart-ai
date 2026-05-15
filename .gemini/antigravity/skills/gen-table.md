---
name: "gen-table"
description: "Genera listados inteligentes (Smart Tables) con búsqueda, filtros, ordenamiento y acciones integradas bajo el estándar Tutator ZN45."
---

# 📊 Skill: Generación de Listados (Smart Table)

Este comando automatiza la creación de tablas de datos relacionales.

## 📋 Parámetros
- `entity`: Nombre de la entidad (ej: 'User').
- `model`: Modelo de backend (ej: 'user').
- `columns`: Array de columnas a mostrar (nombre, label, type).
- `actions`: Lista de acciones (edit, delete, view, dms).

## 🛠️ Instrucciones de Ejecución

1.  **Configuración de la Tabla (`ZnTable`)**:
    - Importar el componente base de la tabla.
    - Definir las columnas mapeando los tipos de datos (date, status, text).

2.  **Integración de Servicios**:
    - Vincular la tabla al endpoint `POST /gen/find-many` del modelo correspondiente.
    - Implementar el estado de carga y paginación.

3.  **Filtros y Búsqueda**:
    - Generar el área de filtros superiores (búsqueda global y filtros por categoría/status si aplica).

4.  **Columna de Acciones**:
    - Inyectar los botones de acción estándar (`ZnButton` con iconos).
    - Mapear los eventos a los controladores del orquestador.

5.  **Generación de Archivo**:
    - Crear en `generated/[entity]/components/List[Entity].tsx`.

6.  **Registro**:
    - Notificar al `CentralOrchestrator` de la nueva vista de listado.

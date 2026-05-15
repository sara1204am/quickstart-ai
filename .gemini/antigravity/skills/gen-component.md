---
name: "gen-component"
description: "Genera formularios y visores empresariales con layouts multi-columna y validaciones granulares (Zod) usando la librería ZN45."
---

# 🏗️ Skill: Generación de Componentes (Forms & Viewers)

Este comando automatiza la creación de interfaces de entrada y salida de datos.

## 📋 Parámetros
- `type`: 'form' o 'viewer'.
- `entity`: Nombre de la entidad (ej: 'User').
- `columns`: Número de columnas (default: 2).
- `fields`: Lista de campos. Ejemplo: `name: string, age: number (required), email: email`.

## 🛠️ Instrucciones de Ejecución

1.  **Analizar Campos y Validaciones**:
    - Generar un esquema **Zod** dinámico basado en los tipos de datos y restricciones (required, email, min, max).
    - Para `type: 'form'`, preparar el hook `useForm` con el resolver de Zod.

2.  **Construir el Layout**:
    - Usar una cuadrícula de Tailwind: `<div className="grid grid-cols-1 md:grid-cols-${columns} gap-4">`.
    - Campos tipo `textarea` o descriptivos deben usar `col-span-full`.

3.  **Mapear Componentes UI**:
    - `string` -> `<ZnInput />`
    - `select` -> `<ZnSelect />`
    - `date` -> `<ZnDate />` (si existe) o `<ZnInput type="date" />`
    - `boolean` -> `<ZnCheckbox />` (o similar)

4.  **Manejo de Errores (Solo para Form)**:
    - Cada componente debe recibir la propiedad `error` del estado del formulario.

5.  **Generación de Archivo**:
    - Crear en `generated/[entity]/components/[Type][Entity].tsx`.
    - Exportar el componente por defecto.

6.  **Registro**:
    - Notificar al `CentralOrchestrator` sobre la existencia del nuevo componente.

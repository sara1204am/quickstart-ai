---
name: "gen-dms"
description: "Integra un módulo de Gestión Documental (DMS) inteligente en cualquier parte de la aplicación siguiendo el estándar Tutator ZN45 v2.0."
---

# 📂 Skill: Generación de DMS (ZN45 v2.0)

Este comando automatiza la integración de repositorios de archivos.

## 📋 Parámetros Requeridos
- `model`: El nombre de la entidad (ej: 'user', 'project').
- `modelId`: El identificador dinámico (ej: 'id', 'projectId').
- `path`: La ruta física en el servidor (ej: '/users/library').

## 🛠️ Instrucciones de Ejecución

1.  **Análisis de Ubicación**:
    - Si se pide en una "pestaña", localizar el componente `ZnTabs` en la página de detalle y añadir un nuevo item que renderice `<ZnDmsLibrary />`.
    - Si se pide como "página", crear la ruta en `app/` y envolver el componente en un layout estándar.

2.  **Configuración del Componente**:
    - Importar: `import { ZnDmsLibrary } from "@/core/dms/core/ZnDmsLibrary";`.
    - Configurar: 
      ```tsx
      <ZnDmsLibrary 
        model={model}
        modelId={modelId}
        path={path}
        config={{ allowUpload: true, allowDelete: true }}
      />
      ```

3.  **Protocolo de Backend**:
    - Verificar que los endpoints utilizados en la lógica interna sean `/dms/find-many-group` y `/dms/create`.

4.  **Validación**:
    - Confirmar que el botón de "+ Upload New" esté presente y que el modal de subida sea reactivo.

# 📂 DMS Orchestrator: Manual de Gestión Documental (v2.0)

Este documento define la gobernanza para la generación y orquestación de gestión de archivos.

## 🏗️ Arquitectura de Flujo (2 Pasos)
El sistema opera bajo un modelo de **Smart Components** con persistencia desacoplada:

1.  **Transporte Físico**: El archivo se envía a `/dms/upload-file`.
2.  **Persistencia Lógica**: Se crea el registro en `/dms/create` enviando el `filePath` construido manualmente (`path + "/" + fileName`).

## 📡 Endpoints Estándar
- **Listar**: `/dms/find-many-group` (Usa filtros por model y modelId).
- **Subir**: `/dms/upload-file` (Multipart FormData).
- **Registrar**: `/dms/create` (JSON con `id` prefijado `dms-sqcc-`).
- **Actualizar**: `/gen/update` (Para metadatos como nombre o descripción).
- **Descargar**: `/dms/download-file/:id`.

---

## 🎨 Estándar Visual
- **Patrón**: "Table + Modal".
- **Botón**: "+ Upload New" siempre visible en el header.
- **Acciones**: Pencil (Edit), Trash (Delete), Download, Clock (History).
- **Modal**: Formulario reactivo que muestra preview de nombre, tamaño y autocompleta el formato (extensión).

---

## 💬 Prompts de Oro (Secure Prompts)

### 1. Inserción Relacional (Tabs)
> "@UIAgent, añade una pestaña de 'Documentos' al visor de [Modulo]. Usa el DMS para el modelo '[modelo]-library', el ID del registro actual y la ruta '/[ruta]/library'."

### 2. DMS con Restricciones
> "@UIAgent, añade un componente DMS en la sección [X]. Solo permite archivos [ext] y un tamaño máximo de [size]MB."

### 3. Página Independiente
> "@UIAgent, crea una página completa para 'Gestión de Archivos' en la ruta /[ruta]. Usa el componente ZnDmsLibrary configurado para el modelo 'global-repo'."

---

## ⚠️ Errores Comunes a Evitar
- **CORS**: Asegurar que `CORS_ORIGIN` en el backend no tenga comillas y que el frontend use `NEXT_PUBLIC_API_URL`.
- **FilePath**: El `filePath` debe ser absoluto desde la raíz de subida (ej: `/students/library/foto.png`).
- **ID Generation**: Los IDs de DMS deben seguir el patrón `dms-sqcc-[timestamp]`.

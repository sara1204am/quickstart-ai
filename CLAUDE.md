# 🤖 CLAUDE.md: Instrucciones para el Agente AI

Este archivo contiene las reglas críticas para cualquier IA que trabaje en este repositorio.

## 🚀 Arquitectura de Orquestación
El proyecto utiliza un motor de orquestación centralizado en `agents/orchestrator/index.ts`.
- **Domain Coordinators**: Cada tarea compleja (CRUD, DMS, Tablas, Fixes) tiene su propio coordinador.
- **Flujos (Flows)**: Las operaciones se ejecutan mediante flujos definidos en `flows/`.

## 📂 Estándares de Gestión Documental (DMS)
- **Componente**: Usar siempre `<ZnDmsLibrary />` para integración.
- **Protocolo**: 2 Pasos (Subida física a `/dms/upload-file` -> Registro en `/dms/create`).
- **IDs**: Deben empezar por `dms-sqcc-`.
- **Rutas**: Siempre pasar el `path` absoluto (ej: `/users/library`).

## 🛠️ Reglas de Código
- **Framework**: Next.js 15 (App Router).
- **Componentes UI**: Usar exclusivamente los componentes de `core-library/ui/` (ZnButton, ZnInput, ZnText, etc.).
- **Estilo**: Tailwind CSS + CSS Modules.
- **API**: Usar siempre `useZnApi` para comunicaciones con el backend.
- **Tipado**: TypeScript estricto. Definir interfaces en `types/index.ts` de cada módulo.

## 💬 Prompts Seguros
Consultar `docs/orchestrator/DMS_ORCHESTRATOR.md` para ejemplos de prompts validados para generar nuevos módulos DMS.

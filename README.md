# 🚀 Tutator ZN45 Smart Platform

Bienvenido al núcleo de la plataforma inteligente Tutator ZN45. Este repositorio es un ecosistema de **Next.js 15** diseñado para la generación dinámica de módulos empresariales mediante orquestación agéntica.

## 🏛️ Arquitectura del Sistema

La plataforma se basa en una arquitectura de **Orquestación Cognitiva**:

-   **`agents/`**: Contiene la inteligencia de la plataforma. El `CentralOrchestrator` enruta las peticiones de creación de módulos, cirugía de componentes y gestión documental.
-   **`flows/`**: Define las recetas de generación de código (DMS, CRUD, Tables).
-   **`core-library/`**: Nuestra librería de diseño y servicios base (UI, API, Auth).
-   **`generated/`**: Módulos vivos generados por la IA que pueden ser refinados en tiempo real.

## 📂 Módulos Clave

### 📂 Gestión Documental (DMS)
Hemos implementado un motor DMS polimórfico que soporta:
-   Carga asíncrona en 2 pasos (Físico -> Lógico).
-   Edición de metadatos y reemplazo de archivos.
-   Layout estándar "Table + Modal" para máxima usabilidad.
-   *Ver más en: [DMS_ORCHESTRATOR.md](docs/orchestrator/DMS_ORCHESTRATOR.md)*

### 📊 Smart Tables & Forms
Motor de generación de CRUDs basado en contratos JSON de Tutator Gen. Soporta filtrado avanzado, ordenamiento y renderizado dinámico.

## 🛠️ Guía de Desarrollo

### Requisitos
-   Node.js 20+
-   Backend operativo en `localhost:3500` (configurado en `.env.local`).

### Comandos
```bash
npm install     # Instalar dependencias
npm run dev     # Iniciar servidor de desarrollo
```

## 🧠 Trabajo con IA
Este repositorio está optimizado para ser operado por agentes de IA. Las reglas de diseño, protocolos de API y flujos de trabajo están documentados en los archivos `CLAUDE.md` y la carpeta `docs/`.

---
© 2026 Fondation Tutator. Confidential & Proprietary.
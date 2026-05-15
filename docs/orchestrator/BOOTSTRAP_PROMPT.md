Crea la arquitectura de una plataforma AI-native sobre Next.js 15.3.x estable (App Router + Turbopack), usando React 19 y TypeScript estricto, diseñada para orquestación multi-agente, generación dinámica de módulos y ejecución enterprise escalable.

IMPORTANTE:

* NO usar versiones canary, beta o experimental.
* Todas las dependencias deben ser compatibles con Next.js 15.3.x estable.
* Usar únicamente APIs oficiales y estables de Next.js.
* Configurar el proyecto para producción enterprise escalable.
* El proyecto debe compilar correctamente con:

  * npm run dev
  * npm run build

La arquitectura NO debe pensarse como una aplicación frontend tradicional, sino como una AI Application Platform orientada a:

* generación controlada de módulos,
* ejecución determinista,
* separación estricta entre runtime humano y runtime IA,
* extensibilidad enterprise,
* y gobernanza completa del sistema.

# 1. Arquitectura Base

Genera la estructura inicial con las siguientes capas:

/app

* App Router de Next.js
* layouts
* providers
* rutas públicas
* auth
* dashboard
* middleware integration

/core-library

* Componentes enterprise reutilizables e inmutables.
* Todo el sistema depende de esta capa.
* Debe incluir:

  * ui
  * forms
  * table
  * viewer
  * browser
  * dms
  * layouts
  * hooks
  * services
  * validation
  * utils
  * theme
  * config
  * types

/agents

* Sistema multi-agente.
* Debe incluir:

  * orchestrator
  * specialists
  * reasoning
  * planning
  * execution
  * memory
  * contracts
  * policies

/flows

* Pipelines deterministas.
* Debe incluir:

  * crud
  * forms
  * reports
  * dms
  * generation
  * validation
  * orchestration

/features

* Módulos críticos manuales.
* Debe incluir:

  * auth
  * home
  * my-account
  * not-found

/generated-modules

* Output aislado generado por IA.
* Debe incluir:

  * schemas
  * actions
  * services
  * configs
  * pages
  * registry
  * versions
  * snapshots
  * approvals

/context-engineering

* Sistema de gestión inteligente de contexto para IA.
* Debe incluir:

  * prompt-builders
  * system-prompts
  * agent-prompts
  * token-reducers
  * context-compressors
  * memory-selectors
  * retrieval-pipelines
  * chain-policies

/events

* Arquitectura event-driven enterprise.
* Debe incluir:

  * domain-events
  * event-handlers
  * publishers
  * subscribers
  * queues
  * audit
  * retries

/plugins

* Sistema extensible desacoplado.
* Debe permitir agregar:

  * nuevos agentes
  * nuevos viewers
  * nuevos engines
  * nuevos flows
  * nuevos providers

/engines

* Motores reutilizables enterprise.
* Debe incluir:

  * form-engine
  * table-engine
  * viewer-engine
  * workflow-engine
  * prompt-engine
  * policy-engine

# 2. Archivos Iniciales Requeridos

Crear obligatoriamente:

* next.config.ts
* middleware.ts
* tailwind.config.ts
* tsconfig.json
* package.json
* .env.local
* .env.example

Variables mínimas:

* API_URL
* WS_URL

package.json:

* fijar versiones exactas compatibles
* evitar latest
* evitar dependencias deprecated
* evitar librerías incompatibles con React 19

# 3. Layouts y Providers

/app/layout.tsx

* Debe incluir:

  * Providers globales
  * ThemeProvider
  * Fonts
  * i18n provider
  * Query provider
  * Auth provider

/app/(dashboard)/layout.tsx

* Debe incluir:

  * Sidebar enterprise
  * Header enterprise
  * Middleware auth check
  * RBAC validation

# 4. Contratos Arquitectónicos Obligatorios

UI:

* Nunca usar HTML nativo directamente.
* Todo debe pasar por core-library/ui.

Forms:

* Todos los formularios deben usar form-engine.
* Inputs prohibidos fuera del engine.

Logic:

* Todas las Server Actions deben:

  * retornar ZnActionResult
  * validar con Zod
  * soportar tipado estricto

SSR:

* Respetar boundaries server/client.
* Optimizar Server Components por defecto.

I18n:

* Todas las cadenas visibles deben usar next-intl.
* Hardcoded strings prohibidas.

Security:

* JWT HttpOnly cookie.
* RBAC con Casbin.
* Middleware centralizado.
* Policies desacopladas.

Generated Modules:

* Todo módulo generado debe registrarse automáticamente.
* Debe incluir:

  * version
  * dependencies
  * contracts
  * owner
  * generation-date
  * ai-source

Governance:

* Ningún agente puede generar código libremente.
* Toda generación debe pasar por:

  * contracts
  * policies
  * validators
  * deterministic flows
  * architecture rules

# 5. Restricciones Obligatorias

Prohibido:

* lógica directamente en páginas
* fetch manual repetido
* imports cruzados entre features
* componentes sin tipado
* formularios fuera del form-engine
* strings hardcodeadas
* acceso directo a generated-modules
* componentes fuera de core-library

# 6. Principios Arquitectónicos

La plataforma debe seguir:

* Clean Architecture
* Modular Monolith
* AI-native Runtime
* Event-driven orchestration
* Deterministic flows
* Contract-first development
* Context Engineering
* Plugin extensibility
* Engine-based composition
* Server-first rendering
* Edge-ready execution
* Generated code isolation
* AI governance and policy enforcement

# 7. Objetivo Final

El resultado debe:

* compilar correctamente,
* levantar con npm run dev sin errores,
* levantar con npm run build sin errores,
* ser escalable enterprise,
* estar preparado para crecimiento multi-agente,
* permitir generación incremental de módulos,
* y mantener aislamiento estricto entre:

  * runtime humano
  * runtime IA
  * generated code
  * core enterprise

Si falta información importante para mantener coherencia arquitectónica, detenerse y solicitar confirmación antes de improvisar estructura.

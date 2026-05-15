# Quickstart Next.js — Arquitectura Enterprise con Orquestación AI

> Base para escalar a aplicaciones tipo Trinity v2 mediante prompts estructurados.
> Cada archivo de agente, contrato y flow está definido aquí como fuente de verdad.

---

## FILOSOFÍA DEL SISTEMA

```
PROMPT DEL DESARROLLADOR
        ↓
  ORCHESTRATOR (analiza intent, elige flow)
        ↓
  FLOW seleccionado (pipeline determinista)
        ↓
  SPECIALISTS activados (UI / Logic / DMS / Forms / etc.)
        ↓
  CONTRACTS validados (QA gate antes de pasar al siguiente step)
        ↓
  MÓDULO GENERADO en /generated-modules/
```

**Regla de oro:** La IA nunca improvisa estructura. Sigue el flow o se detiene y pide confirmación.

---

## ESTRUCTURA COMPLETA DE CARPETAS

```
quickstart-nextjs/
├── .env.local                          # API_URL, WS_URL, ENV flags
├── .env.example
├── next.config.ts                      # rewrites proxy, experimental flags
├── middleware.ts                       # auth guard + RBAC casbin check + i18n
├── tailwind.config.ts                  # extiende tokens del design system
├── tsconfig.json
├── package.json
└── src/
    │
    ├── /core-library/                  ← CAPA 1: INMUTABLE (la IA solo lee, nunca modifica)
    │   ├── /ui/                        # Átomos base del sistema
    │   │   ├── spinner.tsx             # ZnSpinner (CSS var --zn-spinner-*)
    │   │   ├── avatar.tsx              # ZnAvatar con initials fallback
    │   │   ├── badge.tsx               # ZnBadge (status, role)
    │   │   ├── tag.tsx                 # ZnTag (custom-tag del design system)
    │   │   ├── button.tsx              # ZnButton (variants: primary/ghost/danger)
    │   │   ├── dialog.tsx              # ZnDialog (modal base, reemplaza p-dialog)
    │   │   ├── toast.tsx               # ZnToast (sweetalert2 wrapper)
    │   │   ├── loader.tsx              # ZnLoader (overlay full-screen)
    │   │   ├── empty-state.tsx         # ZnEmptyState (vacío con ilustración)
    │   │   ├── record-navigator.tsx    # ZnRecordNavigator (prev/next registro)
    │   │   └── index.ts                # barrel export
    │   │
    │   ├── /forms/                     # Form Engine completo (22 tipos del trinity)
    │   │   ├── zn-form.tsx             # Orchestrator del form engine
    │   │   ├── zn-form.types.ts        # ZnFieldConfig, ZnFormSchema
    │   │   ├── zn-form.functions.ts    # buildForm, patchForm, computeFormula
    │   │   ├── zn-form-persistence.ts  # auto-save + recovery
    │   │   ├── /base/
    │   │   │   └── zn-form-base.tsx    # HOC base: label, error, required mark
    │   │   ├── /cluster/               # Layouts de campos
    │   │   │   ├── zn-row.tsx
    │   │   │   ├── zn-column.tsx
    │   │   │   ├── zn-fieldset.tsx
    │   │   │   ├── zn-accordion.tsx
    │   │   │   ├── zn-tabs.tsx
    │   │   │   ├── zn-wizard.tsx
    │   │   │   └── zn-array.tsx        # campos repetibles
    │   │   ├── /inputs/                # Los 22 tipos de campo
    │   │   │   ├── zn-text.tsx
    │   │   │   ├── zn-textarea.tsx
    │   │   │   ├── zn-number.tsx
    │   │   │   ├── zn-password.tsx
    │   │   │   ├── zn-masked-text.tsx
    │   │   │   ├── zn-select.tsx
    │   │   │   ├── zn-multiselect.tsx
    │   │   │   ├── zn-select-chips.tsx
    │   │   │   ├── zn-tree-select.tsx
    │   │   │   ├── zn-autocomplete.tsx
    │   │   │   ├── zn-checkbox.tsx
    │   │   │   ├── zn-radio.tsx
    │   │   │   ├── zn-switch.tsx
    │   │   │   ├── zn-slider.tsx
    │   │   │   ├── zn-rating.tsx
    │   │   │   ├── zn-datetime.tsx
    │   │   │   ├── zn-timepicker.tsx
    │   │   │   ├── zn-editor.tsx       # Quill rich text
    │   │   │   ├── zn-upload.tsx       # single upload + QR + remote photo
    │   │   │   ├── zn-multiple-upload.tsx
    │   │   │   ├── zn-file-picker.tsx
    │   │   │   ├── zn-signature.tsx    # signature_pad wrapper
    │   │   │   ├── zn-scanner.tsx      # html5-qrcode (SSR off)
    │   │   │   ├── zn-map.tsx          # Leaflet (SSR off)
    │   │   │   ├── zn-calculated.tsx   # campo fórmula
    │   │   │   └── zn-custom.tsx       # slot para inputs propios
    │   │   └── /validators/
    │   │       ├── sync-validators.ts
    │   │       └── async-validators.ts
    │   │
    │   ├── /viewer/                    # Viewer/Renderer (modo lectura del form engine)
    │   │   ├── zn-viewer.tsx           # Orchestrator viewer
    │   │   ├── zn-viewer.types.ts
    │   │   ├── zn-viewer.functions.ts
    │   │   ├── /formatters/            # Lógica de formateo por tipo
    │   │   │   ├── formatter.interface.ts
    │   │   │   ├── formatter-factory.ts
    │   │   │   ├── date.formatter.ts
    │   │   │   ├── number.formatter.ts
    │   │   │   ├── select.formatter.ts
    │   │   │   ├── multiselect.formatter.ts
    │   │   │   ├── checkbox.formatter.ts
    │   │   │   └── table.formatter.ts
    │   │   ├── /cluster/
    │   │   │   ├── zn-viewer-accordion.tsx
    │   │   │   ├── zn-viewer-column.tsx
    │   │   │   ├── zn-viewer-fieldset.tsx
    │   │   │   └── zn-viewer-tabs.tsx
    │   │   └── /inputs/                # Viewer por tipo de campo
    │   │       ├── zn-viewer-text.tsx
    │   │       ├── zn-viewer-number.tsx
    │   │       ├── zn-viewer-datetime.tsx
    │   │       ├── zn-viewer-select.tsx
    │   │       ├── zn-viewer-multiselect.tsx
    │   │       ├── zn-viewer-checkbox.tsx
    │   │       ├── zn-viewer-textarea.tsx
    │   │       ├── zn-viewer-table.tsx
    │   │       ├── zn-viewer-map.tsx
    │   │       ├── zn-viewer-upload.tsx
    │   │       ├── zn-viewer-signature.tsx
    │   │       ├── zn-viewer-progress.tsx
    │   │       ├── zn-viewer-kpi-card.tsx
    │   │       └── zn-viewer-custom.tsx
    │   │
    │   ├── /browser/                   # zn45-browser → ZnBrowser (tabla enterprise)
    │   │   ├── zn-browser.tsx          # Componente principal
    │   │   ├── zn-browser.types.ts     # ZnBrowserConfig, ZnColumn, ZnFilter
    │   │   ├── zn-browser.helpers.ts
    │   │   ├── /services/
    │   │   │   ├── browser-data.service.ts
    │   │   │   ├── browser-filter.service.ts
    │   │   │   └── browser-persistency.service.ts  # guarda cols/orden en localStorage
    │   │   ├── /modals/
    │   │   │   ├── column-order.tsx
    │   │   │   └── table-filter.tsx
    │   │   └── /i18n/                  # ar,en,es,fr,my,ru,sw
    │   │
    │   ├── /dms/                       # Document Management System
    │   │   ├── zn-dms.tsx
    │   │   ├── zn-dms.types.ts
    │   │   ├── zn-dms.functions.ts
    │   │   ├── zn-dms-add-file.tsx
    │   │   ├── zn-dms-history.tsx
    │   │   └── zn-dms-file-versioning.tsx
    │   │
    │   ├── /layouts/                   # Los 4 layouts del sistema
    │   │   ├── auth-layout.tsx         # 2col desktop / 1col mobile
    │   │   ├── dashboard-layout.tsx    # sidebar + header + content
    │   │   ├── public-layout.tsx       # landing/marketing
    │   │   ├── beneficiary-layout.tsx  # portal externo (estudiante/beneficiario)
    │   │   ├── header.tsx              # header con alerts, inbox badge, theme toggle
    │   │   └── sidebar-menu.tsx        # menú dinámico desde API
    │   │
    │   ├── /i18n/                      # Internacionalización global
    │   │   ├── i18n.config.ts          # next-intl config (7 idiomas)
    │   │   └── /messages/              # ar,en,es,fr,my,ru,sw
    │   │
    │   ├── /hooks/                     # Hooks reutilizables
    │   │   ├── use-api.ts              # fetch wrapper con auth + retry
    │   │   ├── use-catalog.ts          # catálogos con cache
    │   │   ├── use-socket.ts           # WebSocket connection
    │   │   ├── use-offline.ts          # connectivity + offline mode
    │   │   ├── use-permissions.ts      # Casbin RBAC hook
    │   │   └── use-local-db.ts         # Dexie wrapper (IndexedDB)
    │   │
    │   ├── /services/                  # Servicios de infraestructura
    │   │   ├── api.service.ts          # base fetch + interceptor auth
    │   │   ├── auth.service.ts         # login, refresh token, 2FA
    │   │   ├── backend.service.ts      # CRUD genérico sobre api.service
    │   │   ├── local-db.service.ts     # Dexie/IndexedDB
    │   │   ├── opfs.worker.ts          # Origin Private File System worker
    │   │   ├── socket.service.ts       # WebSocket manager
    │   │   └── catalog.store.ts        # Zustand store de catálogos
    │   │
    │   ├── /utils/                     # Utilidades puras
    │   │   ├── http-utils.ts
    │   │   ├── immutable-utils.ts
    │   │   ├── safe-json.ts
    │   │   ├── date-utils.ts           # date-fns wrappers
    │   │   └── crypto-utils.ts         # crypto-js helpers
    │   │
    │   ├── /validation/                # Schemas Zod base del sistema
    │   │   ├── base.schemas.ts         # email, password, uuid, phone, url
    │   │   ├── auth.schemas.ts         # login, reset, 2FA
    │   │   └── pagination.schemas.ts   # page, limit, sort, filter
    │   │
    │   └── /theme/                     # Design system tokens
    │       ├── globals.css             # @import tailwindcss + @theme tokens
    │       ├── tokens.css              # --color-primary, --color-secondary, etc.
    │       └── buttons.css             # .zn-btn-* variants
    │
    ├── /agents/                        ← CAPA 2: EL CEREBRO AI
    │   │
    │   ├── /orchestrator/
    │   │   ├── index.ts                # Entry point: recibe prompt → devuelve ExecutionPlan
    │   │   ├── router.ts               # Detecta intent → flow correcto
    │   │   ├── context-manager.ts      # Estado cognitivo global del proyecto
    │   │   ├── planner.ts              # Descompone prompt en steps ordenados
    │   │   └── reflection-loop.ts      # Detecta inconsistencias → reactiva fix-flow
    │   │
    │   ├── /specialists/
    │   │   ├── ui-specialist.ts        # Ensambla ZnForm, ZnBrowser, layouts
    │   │   ├── logic-specialist.ts     # Server Actions, Zod, API calls
    │   │   ├── forms-specialist.ts     # Configura el form engine (22 tipos)
    │   │   ├── viewer-specialist.ts    # Renderiza viewer desde schema de form
    │   │   ├── dms-specialist.ts       # Integra DMS en módulos con documentos
    │   │   ├── auth-specialist.ts      # Flows de auth, 2FA, RBAC, guards
    │   │   ├── i18n-specialist.ts      # Genera traducciones en 7 idiomas
    │   │   ├── socket-specialist.ts    # Integra WebSocket en módulos realtime
    │   │   ├── report-specialist.ts    # Report builder, charts, exports
    │   │   └── offline-specialist.ts   # OPFS, Dexie, sync patterns
    │   │
    │   └── /contracts/                 # REGLAS DURAS (el QA gate del sistema)
    │       ├── ui-contract.ts
    │       ├── logic-contract.ts
    │       ├── forms-contract.ts
    │       ├── ssr-contract.ts
    │       ├── i18n-contract.ts
    │       └── security-contract.ts
    │
    ├── /flows/                         ← CAPA 3: PIPELINES DETERMINISTAS
    │   ├── feature-flow.ts             # CRUD completo
    │   ├── detail-flow.ts              # Vista detalle con tabs
    │   ├── forms-flow.ts               # Módulo con form engine
    │   ├── report-flow.ts              # Reportes + charts + export
    │   ├── dms-flow.ts                 # Módulo con gestión documental
    │   ├── inbox-flow.ts               # Módulo de mensajería
    │   ├── calendar-flow.ts            # Módulo con calendario
    │   ├── auth-flow.ts                # Pantallas de auth completas
    │   ├── beneficiary-flow.ts         # Portal externo (distinto auth)
    │   ├── admin-flow.ts               # Módulos de administración
    │   └── fix-flow.ts                 # Corrección con reflection loop
    │
    ├── /features/                      ← CAPA 4: MÓDULOS MANUALES / CRÍTICOS
    │   ├── /auth/
    │   │   ├── /login/
    │   │   ├── /reset-password/
    │   │   ├── /signup/
    │   │   ├── /2fa/
    │   │   └── /auth-callback/         # OAuth callback
    │   ├── /home/                      # Shell del dashboard (sidebar, header, menus)
    │   ├── /my-account/                # Perfil, preferencias, historial sesiones
    │   └── /not-found/                 # 404
    │
    ├── /generated-modules/             ← CAPA 5: OUTPUT DE LA FÁBRICA AI
    │   └── .gitkeep                    # Se llena con cada run del orchestrator
    │
    └── /app/                           ← CAPA 6: NEXT.JS APP ROUTER
        ├── layout.tsx                  # Root: Providers, fonts, ThemeProvider
        ├── providers.tsx               # 'use client': ReactQuery, i18n, Zustand
        ├── (public)/                   # landing, marketing
        ├── (auth)/                     # login, signup, reset — AuthLayout
        ├── (beneficiary)/              # portal externo — BeneficiaryLayout
        ├── (dashboard)/                # app privada — DashboardLayout
        │   └── layout.tsx              # sidebar + header + middleware check
        └── api/                        # Route handlers Next.js internos
```

---

## CONTRATOS (Los 6 archivos más importantes del sistema)

### `/agents/contracts/ui-contract.ts`
```typescript
/**
 * CONTRATO UI — Reglas que el UI Specialist NUNCA puede violar
 * Violation → QA gate bloquea y activa fix-flow
 */
export const UI_CONTRACT = {
  // PROHIBICIONES ABSOLUTAS
  forbidden: [
    'HTML nativo: <input>, <button>, <form>, <select>, <textarea>',
    'Estilos inline style={} en producción',
    'Hardcodear colores — usar tokens CSS var(--color-*)',
    'Importar desde rutas absolutas fuera de src/',
    'Crear layouts fuera de /core-library/layouts/',
    'usar localStorage directamente — usar use-local-db hook',
  ],

  // OBLIGACIONES
  required: [
    'Todo input → componente de /core-library/forms/inputs/',
    'Todo modal → ZnDialog de /core-library/ui/dialog',
    'Toda tabla → ZnBrowser de /core-library/browser/',
    'Todo spinner → ZnLoader o ZnSpinner',
    'Toda pantalla → uno de los 4 layouts del sistema',
    "'use client' solo cuando se necesita: eventos, state, browser APIs",
    'dark mode via class="dark" en <html>, nunca prefers-color-scheme',
    'i18n: toda cadena visible usa useTranslations() de next-intl',
  ],

  // PATRONES OBLIGATORIOS
  patterns: {
    serverComponent: 'default — sin directiva',
    clientComponent: "'use client' — solo para interacción/estado",
    dataFetching: 'Server Component + Server Action — nunca fetch en useEffect',
    leaflet: "dynamic(() => import('leaflet'), { ssr: false }) siempre",
    qrScanner: "dynamic import + 'use client' obligatorio",
    signature: "dynamic import + 'use client' obligatorio",
  },
} as const;
```

### `/agents/contracts/logic-contract.ts`
```typescript
/**
 * CONTRATO LÓGICA — Estructura obligatoria de Server Actions y API
 */
export type ZnActionResult<T = unknown> = {
  ok: boolean;
  data?: T;
  error?: string;
  code?: number; // HTTP status code
};

export const LOGIC_CONTRACT = {
  // Toda Server Action DEBE retornar ZnActionResult
  serverActionShape: `
    'use server';
    export async function actionName(input: ZodSchema): Promise<ZnActionResult<T>> {
      try {
        const validated = schema.safeParse(input);
        if (!validated.success) return { ok: false, error: validated.error.message };
        const data = await backendService.call(...);
        revalidatePath('/path');
        return { ok: true, data };
      } catch (e) {
        return { ok: false, error: String(e), code: 500 };
      }
    }
  `,

  forbidden: [
    'fetch() directamente en Client Components',
    'useEffect para data fetching inicial',
    'Retornar datos sin validar con Zod',
    'Credenciales o tokens en el cliente',
    'throw sin catch en Server Actions',
    'Mutaciones sin revalidatePath o revalidateTag',
  ],

  required: [
    'Toda SA valida input con Zod antes de procesar',
    'Toda SA retorna { ok, data?, error? }',
    'Toda mutación llama revalidatePath() o revalidateTag()',
    'Auth check: await verifySession() al inicio de SA protegidas',
    'RBAC check: await checkPermission(user, resource, action)',
  ],
} as const;
```

### `/agents/contracts/forms-contract.ts`
```typescript
/**
 * CONTRATO FORMS — Cómo el forms-specialist configura el form engine
 */
export const FORMS_CONTRACT = {
  // Schema obligatorio para ZnForm
  fieldConfigShape: `
    type ZnFieldConfig = {
      key: string;                    // único en el form
      type: ZnFieldType;              // uno de los 22 tipos
      label: string;                  // i18n key o string directo
      required?: boolean;
      validators?: ZnValidator[];
      showOn?: ZnShowOnRule[];        // visibilidad condicional
      readOnly?: boolean;
      defaultValue?: unknown;
      catalogKey?: string;            // para select/multiselect
      formula?: string;               // para calculated
      layout?: 'row' | 'column' | 'fieldset' | 'tabs' | 'wizard' | 'accordion';
    }
  `,

  validFieldTypes: [
    'text', 'textarea', 'number', 'password', 'masked-text',
    'select', 'multiselect', 'select-chips', 'tree-select', 'autocomplete',
    'checkbox', 'radio', 'switch', 'slider', 'rating',
    'datetime', 'timepicker', 'editor', 'upload', 'multiple-upload',
    'file-picker', 'signature', 'scanner', 'map', 'calculated', 'custom',
  ],

  forbidden: [
    'HTML nativo <input> dentro de un ZnForm',
    'react-hook-form directamente sin pasar por ZnForm',
    'Catálogos hardcodeados — siempre vienen de API o catalog.store',
    'Validación fuera de validators/ del form engine',
  ],
} as const;
```

### `/agents/contracts/ssr-contract.ts`
```typescript
/**
 * CONTRATO SSR — Qué puede y no puede ser Server Component
 */
export const SSR_CONTRACT = {
  mustBeClient: [
    'ZnMap (Leaflet)',
    'ZnScanner (html5-qrcode)',
    'ZnSignature (signature_pad)',
    'ZnEditor (Quill)',
    'ZnSocket / use-socket hook',
    'ZnOffline / use-offline hook',
    'Cualquier componente con useState, useEffect, useRef',
    'Cualquier componente con event listeners del DOM',
    'OPFS worker interactions',
    'Dexie / IndexedDB access',
  ],

  mustBeServer: [
    'Data fetching inicial de páginas',
    'Verificación de sesión (auth check)',
    'Llamadas a la API backend que no dependan de interacción',
    'Generación de metadata (export const metadata)',
  ],

  canBeBoth: [
    'ZnBrowser — datos vía Server, filtros interactivos vía Client',
    'ZnForm — estructura vía Server, estado vía Client',
    'Layouts — Server wrapper + Client interactive parts',
  ],
} as const;
```

### `/agents/contracts/i18n-contract.ts`
```typescript
/**
 * CONTRATO I18N — Reglas de internacionalización
 * El sistema soporta 7 idiomas: ar, en, es, fr, my, ru, sw
 */
export const I18N_CONTRACT = {
  languages: ['ar', 'en', 'es', 'fr', 'my', 'ru', 'sw'] as const,
  defaultLanguage: 'en',

  required: [
    'Toda cadena visible al usuario usa t("key") de next-intl',
    'Nunca string hardcodeado en JSX',
    'Cada módulo generado crea su namespace en /messages/{lang}/{module}.json',
    'RTL automático para árabe via dir="rtl" en <html>',
    'Fechas siempre con date-fns y locale del usuario',
    'Números con Intl.NumberFormat(locale)',
  ],

  fileStructure: `
    /messages/
      en/
        common.json      # strings globales
        auth.json
        {module}.json    # generado por i18n-specialist
      es/
        ...
  `,
} as const;
```

### `/agents/contracts/security-contract.ts`
```typescript
/**
 * CONTRATO SEGURIDAD — RBAC + Auth rules
 */
export const SECURITY_CONTRACT = {
  authStrategy: 'JWT en HttpOnly cookie — nunca localStorage',
  rbacEngine: 'Casbin — políticas del backend',

  required: [
    'middleware.ts verifica sesión en TODAS las rutas (dashboard)/*',
    'Server Actions verifican permisos con checkPermission()',
    'RBAC check con casbin-validate antes de renderizar elementos sensitivos',
    'Token refresh transparente con token-refresh.service',
    '2FA flow completo en my-account + opción de activación',
    'Session timeout con @ng-idle equivalente (idle detection)',
    'audit log en mutaciones críticas (crear, editar, eliminar)',
  ],

  forbidden: [
    'Tokens JWT en localStorage o sessionStorage',
    'Lógica de autorización solo en el cliente',
    'Rutas del dashboard sin middleware auth check',
    'Datos sensibles en URL params',
    'console.log con datos de usuario en producción',
  ],
} as const;
```

---

## AGENTES — MANUALES DE IDENTIDAD

### `/agents/orchestrator/router.ts`
```typescript
/**
 * ROUTER DEL ORQUESTADOR
 * Analiza el prompt y decide qué flow activar
 */

type Intent =
  | 'CRUD_SIMPLE'         // "crear módulo de clientes"
  | 'CRUD_WITH_DETAIL'    // "módulo con lista y detalle con tabs"
  | 'FORM_ENGINE'         // "formulario dinámico con N campos"
  | 'REPORT'              // "reporte de X con filtros y export"
  | 'DMS_MODULE'          // "módulo con gestión de documentos"
  | 'INBOX'               // "módulo de mensajería interna"
  | 'CALENDAR'            // "módulo con calendario de eventos"
  | 'AUTH_SCREEN'         // "pantalla de login/registro/reset"
  | 'BENEFICIARY_PORTAL'  // "portal externo para usuario final"
  | 'ADMIN_MODULE'        // "módulo de administración"
  | 'FIX'                 // "hay un error en módulo X"
  | 'UNKNOWN';            // pedir aclaración

// Keywords por intent para el router
export const INTENT_KEYWORDS: Record<Intent, string[]> = {
  CRUD_SIMPLE: ['módulo de', 'listado de', 'ABM de', 'CRUD de', 'gestión de'],
  CRUD_WITH_DETAIL: ['con detalle', 'con tabs', 'ficha de', 'perfil de'],
  FORM_ENGINE: ['formulario', 'form dinámico', 'campos de', 'wizard'],
  REPORT: ['reporte', 'dashboard', 'estadísticas', 'gráfico', 'export'],
  DMS_MODULE: ['documentos', 'archivos', 'versioning', 'DMS'],
  INBOX: ['mensajes', 'inbox', 'notificaciones', 'mensajería'],
  CALENDAR: ['calendario', 'eventos', 'agenda', 'schedule'],
  AUTH_SCREEN: ['login', 'registro', 'signup', 'reset password', 'autenticación'],
  BENEFICIARY_PORTAL: ['portal', 'beneficiario', 'externo', 'estudiante'],
  ADMIN_MODULE: ['admin', 'usuarios', 'catálogos', 'configuración', 'permisos'],
  FIX: ['error', 'bug', 'arreglar', 'fix', 'no funciona'],
  UNKNOWN: [],
};
```

### `/agents/orchestrator/context-manager.ts`
```typescript
/**
 * CONTEXT MANAGER
 * Persiste el estado cognitivo del proyecto entre sesiones
 */
export type ProjectContext = {
  projectName: string;
  generatedModules: string[];         // módulos ya creados
  coreLibraryVersion: string;         // para saber qué componentes están disponibles
  activeRoutes: string[];             // rutas registradas en el router
  catalogKeys: string[];              // catálogos disponibles en el backend
  lastDecisions: Decision[];          // historial de decisiones del orquestador
  openIssues: Issue[];                // problemas detectados por reflection loop
};

// Se persiste en /agents/orchestrator/.context.json (gitignored)
// El orquestador lo lee al inicio de cada sesión
```

---

## FLOWS — DEFINICIÓN COMPLETA

### `/flows/feature-flow.ts` — CRUD completo
```
TRIGGER: Intent = CRUD_SIMPLE | CRUD_WITH_DETAIL

STEPS:
  1. [logic-specialist]   → Zod schema en /generated-modules/{name}/{name}.schema.ts
  2. [logic-specialist]   → Server Actions en /generated-modules/{name}/actions.ts
  3. [logic-specialist]   → API service en /generated-modules/{name}/{name}.service.ts
  4. [i18n-specialist]    → Namespaces en /messages/{lang}/{name}.json
  5. [ui-specialist]      → ZnBrowser config en /generated-modules/{name}/{name}.browser.ts
  6. [forms-specialist]   → ZnForm config en /generated-modules/{name}/{name}.form.ts
  7. [viewer-specialist]  → ZnViewer config en /generated-modules/{name}/{name}.viewer.ts
  8. [ui-specialist]      → page.tsx en /app/(dashboard)/{name}/page.tsx
  9. [auth-specialist]    → Registrar ruta con permisos en middleware
 10. [QA gate]            → Validar contratos UI + Logic + Forms + SSR
      → si falla: activar fix-flow para el step fallido
      → si pasa: módulo listo
```

### `/flows/detail-flow.ts` — Vista detalle con tabs
```
TRIGGER: Intent = CRUD_WITH_DETAIL (extends feature-flow)

STEPS ADICIONALES (después del step 8):
  8b. [ui-specialist]     → detail/page.tsx con ZnTabs
  8c. [ui-specialist]     → /tabs/info-tab.tsx
  8d. [ui-specialist]     → /tabs/documents-tab.tsx (si DMS requerido)
  8e. [ui-specialist]     → /tabs/history-tab.tsx (si audit log requerido)
  8f. [record-navigator]  → ZnRecordNavigator prev/next integrado
```

### `/flows/forms-flow.ts` — Form engine dinámico
```
TRIGGER: Intent = FORM_ENGINE

STEPS:
  1. [forms-specialist]   → Analizar campos requeridos → ZnFieldConfig[]
  2. [forms-specialist]   → Definir layout: row/column/fieldset/tabs/wizard
  3. [logic-specialist]   → Zod schema derivado del form config
  4. [forms-specialist]   → Reglas showOn (visibilidad condicional)
  5. [forms-specialist]   → Fórmulas calculadas si aplica
  6. [viewer-specialist]  → Viewer espejado del form
  7. [logic-specialist]   → Server Action para submit + persistence
  8. [ui-specialist]      → Integrar en page o modal
  9. [QA gate]            → Validar forms-contract
```

### `/flows/dms-flow.ts` — Gestión documental
```
TRIGGER: Intent = DMS_MODULE | documentos en feature

STEPS:
  1. [dms-specialist]     → ZnDms config con tipos de archivo permitidos
  2. [dms-specialist]     → File versioning si requerido
  3. [logic-specialist]   → Upload Server Actions con validación MIME
  4. [ui-specialist]      → Integrar ZnDms en tab de detalle
  5. [dms-specialist]     → Integrar ZnMultipleUpload si bulk upload
  6. [QA gate]            → Validar permisos de upload por rol
```

### `/flows/report-flow.ts` — Reportes y dashboards
```
TRIGGER: Intent = REPORT

STEPS:
  1. [logic-specialist]   → Data fetching SA con filtros tipados
  2. [report-specialist]  → Config de charts (chart.js) con tokens de color
  3. [ui-specialist]      → ZnBrowser con filtros avanzados
  4. [report-specialist]  → Export xlsx con SheetJS
  5. [report-specialist]  → Export PDF con jsPDF + pdfmake
  6. [ui-specialist]      → KPI cards con ZnViewerKpiCard
  7. [QA gate]            → Validar que no hay fetch en client
```

### `/flows/fix-flow.ts` — Corrección con reflection
```
TRIGGER: Intent = FIX | reflection-loop detecta inconsistencia

STEPS:
  1. [orchestrator]       → Identificar módulo y tipo de error
  2. [orchestrator]       → Identificar agente responsable
  3. [agente]             → Aplicar patch mínimo (no reescribir todo)
  4. [QA gate]            → Validar contratos del agente responsable
  5. [orchestrator]       → Si falla → volver a step 3 (máx 3 intentos)
  6. [orchestrator]       → Si sigue fallando → escalar a humano con reporte
```

---

## STACK TECNOLÓGICO DEFINITIVO

```
Framework:        Next.js 15 (App Router, Turbopack)
Language:         TypeScript 5.7
Styling:          Tailwind CSS v4 + tokens propios
Component base:   shadcn/ui + Radix primitives
Forms:            react-hook-form + Zod (dentro del ZnForm engine)
Tables:           TanStack Table v8 (dentro de ZnBrowser)
State:            Zustand (catalog store, auth store)
Server state:     TanStack Query v5
i18n:             next-intl (7 idiomas)
Dates:            date-fns + date-fns-tz
Charts:           chart.js + chartjs-plugin-annotation
Maps:             Leaflet 1.9 (dynamic import, SSR off)
Rich text:        Quill 2.x (dynamic import)
Signature:        signature_pad (dynamic import)
QR:               html5-qrcode (dynamic import)
PDF:              jsPDF + pdfmake
Excel:            SheetJS (xlsx)
Local DB:         Dexie (IndexedDB)
File storage:     OPFS worker
Sockets:          native WebSocket
Auth:             JWT en HttpOnly cookie + 2FA TOTP
RBAC:             Casbin (políticas del backend)
Crypto:           crypto-js
QR gen:           qrcode-react
Alerts:           sweetalert2
Animations:       CSS + @keyframes (no GSAP)
```

---

## REGLAS DE ORO DEL ORQUESTADOR

```
REGLA 1 — NO IMPROVISAR
  Si el intent no está claro → pedir aclaración antes de generar código.
  No generar código que "probablemente es correcto".

REGLA 2 — STEP A LA VEZ
  Ejecutar un step del flow, validar contrato, luego continuar.
  Nunca generar todo el módulo de golpe sin validación intermedia.

REGLA 3 — EL CORE ES SAGRADO
  Nunca modificar archivos de /core-library/ para hacer funcionar un módulo.
  Si el core no tiene lo que se necesita → escalar a humano.

REGLA 4 — FIX MÍNIMO
  En fix-flow: patch quirúrgico. Nunca reescribir el módulo completo.
  Si el fix requiere reescribir > 30% del módulo → escalar a humano.

REGLA 5 — I18N SIEMPRE
  Todo string visible va a los 7 archivos de traducción.
  No se genera ningún módulo sin su namespace de i18n.

REGLA 6 — CONTRATOS PRIMERO
  Antes de escribir cualquier componente, el especialista verifica
  que su output cumple el contrato correspondiente.
  Un output que viola un contrato no existe.

REGLA 7 — CONTEXT PERSISTENCE
  Al inicio de cada sesión: leer context-manager.ts
  Al final de cada sesión: actualizar context-manager.ts
  Sin contexto → no generar código nuevo.
```

---

## CÓMO ESCALAR AL TRINITY

Módulos del Trinity → Flow activado:

| Módulo Trinity          | Flow                  | Specialists          |
|-------------------------|-----------------------|----------------------|
| students                | feature + detail      | ui + logic + dms     |
| tr-contractors          | feature + detail      | ui + logic + dms     |
| tr-projects             | feature + detail      | ui + logic + report  |
| tr-timecards            | calendar + feature    | ui + logic + forms   |
| tr-payroll              | report + feature      | report + logic       |
| tr-expenses             | feature               | ui + logic + forms   |
| inbox / inbox-admin     | inbox                 | socket + ui          |
| catalogs                | admin                 | ui + logic           |
| offices                 | admin + detail        | ui + logic           |
| users / admin           | admin + detail        | auth + logic         |
| treports                | report                | report + logic       |
| data-import             | admin                 | forms + logic        |
| anonymizer              | admin                 | logic                |
| consent-agreements      | feature + forms       | forms + dms + logic  |
| address-book            | feature + detail      | ui + logic           |
| library                 | feature               | ui + dms             |
| synchronize             | admin                 | offline + logic      |
| student-beneficiary     | beneficiary           | auth + forms + dms   |
| my-account (2FA)        | auth                  | auth + security      |
| logs                    | admin                 | logic                |
| support-tickets         | feature               | ui + logic           |
| admin-files             | dms                   | dms + logic          |
| zn45-browser            | [CORE — no generar]  | —                    |
| zn45-forms              | [CORE — no generar]  | —                    |
| zn45-viewer             | [CORE — no generar]  | —                    |
| zn45-dms                | [CORE — no generar]  | —                    |
```
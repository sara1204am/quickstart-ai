# 🏛️ Zn45 Core-Library - Master Guide

Bienvenido al núcleo de la plataforma **AI-Orchestra**. Esta librería no es solo un conjunto de componentes, sino un **Ecosistema Agéntico** diseñado para construir interfaces enterprise de alta fidelidad, con soporte nativo para offline, validación estricta y orquestación por IA.

---

## 🏗️ Arquitectura de Capas (Atomic-System Design)

La librería se organiza en tres capas de profundidad, garantizando que un cambio en la base se propague coherentemente a toda la suite.

### 1. Capa Atómica (`@/core/ui`)
Los ladrillos fundamentales de la interfaz. No tienen lógica de negocio.
- **Componentes**: `ZnButton`, `ZnInput`, `ZnSelect`, `ZnText`, `ZnBadge`.
- **Uso**: Para construir interfaces personalizadas fuera de los sistemas declarativos.

### 2. Capa de Sistemas Orquestados (`@/core/forms`, `viewer`, `table`, `dms`)
Motores declarativos que construyen UI compleja basada en objetos de configuración.
- **ZnForm**: Motor de formularios con validación Zod integrada.
- **ZnViewer**: Visualización estructurada de datos en grids dinámicos.
- **ZnTable**: Grids de datos de alto rendimiento con paginación y acciones.
- **ZnDms**: Sistema de gestión documental con soporte Drag & Drop.

### 3. Capa de Inteligencia e Infraestructura (`@/core/theme`, `config`, `validation`, `hooks`, `services`)
El "cerebro" que gobierna el comportamiento y la estética.
- **Theme**: Registro centralizado de tokens de marca (Deep Navy, Slate Blue).
- **Config**: Gestión de endpoints, feature flags y variables de entorno.
- **Validation**: Motor de reglas de integridad basado en Zod.
- **Hooks/Services**: Lógica reactiva y orquestación Online/Offline (`useZnApi`).

---

## 🛠️ Guía de Uso para Programadores e IA

### 1. Importación Estandarizada
Nunca utilices rutas relativas complejas. Usa siempre el alias `@/core`:
```tsx
import { ZnForm, useZnApi, ZnConfig, ZnText } from "@/core";
```

### 2. Patrón de Formularios (Declarative Workflow)
La IA debe generar configuraciones, no código HTML:
```tsx
const config = {
  fields: [{ key: "name", type: "text", label: "Nombre", required: true }]
};

<ZnForm config={config} onSubmit={handleAction} />
```

### 3. Consumo de API con Resiliencia (Online/Offline)
Utiliza siempre el orquestador de servicios para garantizar que la app funcione sin internet:
```tsx
const api = useZnApi();
const data = await api.getMany({ code: 'STUDENTS' });
```

---

## 🎨 Design System (Tokens Oficiales)
- **Primary**: `#1A3A52` (Deep Navy)
- **Secondary**: `#2B5A7D` (Slate Blue)
- **Accent**: `#7B68D6` (Purple Accent)
- **Neutral**: `#FAFBFD` (Almost White)

---

## 🤖 Directivas para Agentes de IA
1. **Preferir Composición**: Al crear nuevos módulos, utiliza los sistemas orquestados (`ZnForm`, `ZnTable`) antes que crear componentes `ui` desde cero.
2. **Validación Primero**: Toda entrada de datos debe estar gobernada por un esquema de `ZnValidation`.
3. **Estilo Consistente**: Usa siempre `ZnText` con sus variantes (`title`, `subtitle`, `body`, `small`) para asegurar la jerarquía tipográfica.

---
**Versión**: 1.0.0 | **Owner**: Core Architecture Team

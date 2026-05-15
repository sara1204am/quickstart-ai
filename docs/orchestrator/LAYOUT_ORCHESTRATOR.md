# Layout Orchestrator: Tabs, Accordion & Wizard

Esta guía detalla el uso de los **Agrupadores de Interfaz** polimórficos. Estos componentes permiten organizar información compleja mediante una arquitectura de **Discriminated Unions**, garantizando seguridad y coherencia en la generación por IA.

## 🏛️ Conceptos Core: Arquitectura Polimórfica

Todos los agrupadores (`ZnTabs`, `ZnAccordion`, `ZnWizard`) aceptan un array de ítems donde la propiedad `content` es polimórfica.

### Tipo de Contenido (`ZnContent`)
1. **JSX Directo**: Para componentes pre-existentes.
2. **Smart Definition**: Objeto con `type: 'form' | 'viewer' | 'table'` que genera el componente al vuelo.
3. **Render Function**: `(context) => ReactNode` para contenido dinámico.

---

## 📑 ZnTabs (Pestañas)
Ideal para dividir paneles de control o perfiles de usuario.

### Ejemplo de Prompt
> "@ComponentAgent, crea un bloque de pestañas para 'Configuración de Cuenta':
> - Tab 1: 'Perfil' -> Genera un formulario con 2 columnas para (firstName, lastName, email).
> - Tab 2: 'Seguridad' -> Renderiza el componente pre-existente <SecuritySettings />."

---

## 🪗 ZnAccordion (Colapsables)
Ideal para secciones de detalles secundarios o FAQs.

### Ejemplo de Prompt
> "@UIAgent, en la página de detalles del beneficiario, añade un acordeón llamado 'Historial de Cambios'. Dentro, usa un `type: 'table'` configurado para mostrar los logs de la entidad."

---

## 🧙‍♂️ ZnWizard (Stepper)
Ideal para procesos de registro largos divididos en pasos secuenciales.

### Ejemplo de Prompt
> "@UIAgent, crea un proceso de 'Nuevo Registro de Empresa' usando un Wizard de 3 pasos:
> 1. 'Datos Legales': Formulario con 2 columnas (RUC, Razón Social).
> 2. 'Ubicación': Formulario con 3 columnas (País, Ciudad, Dirección).
> 3. 'Resumen': Viewer que muestre todos los datos ingresados."

---

## 📂 ZnDms (Gestión Documental)
Ideal para añadir capacidades de carga y listado de archivos en cualquier parte de la aplicación.

### Ejemplo de Prompt
> "@UIAgent, en la pestaña 'Documentos' del beneficiario, añade un visor de archivos usando el tipo 'dms' para el modelo 'beneficiary' y el id actual."

---

## 🛠️ Reglas Técnicas para el Programador

1. **Discriminador Obligatorio**: Si usas un objeto en `content`, SIEMPRE debe llevar `type`.
2. **Contexto Compartido**: Los agrupadores aceptan una prop `context`. Este objeto se pasa automáticamente a los Visores (como data) y a las Funciones de Renderizado.
3. **Layout Independiente**: Cada pestaña o paso puede tener su propia configuración de columnas (`columns: 1 | 2 | 3`).

```tsx
// Ejemplo de uso Smart
<ZnTabs 
  items={[
    { 
      id: 'tab1', 
      label: 'Datos', 
      content: { type: 'form', columns: 3, config: myConfig } 
    }
  ]} 
/>
```

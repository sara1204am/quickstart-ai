Orquestador, necesito añadir una tabla de historial de sesiones en la pantalla de configuración. Realiza esto en dos pasos:

Paso 1: Construcción de la Tabla (@TableAgent) Crea el componente aislado SessionLogTable.tsx en app/dashboard/settings/.

Modo: Server-Side Autónomo.
Comportamiento: El componente debe usar useZnApi, manejar su propio estado de búsqueda (search) y ordenamiento (sort), y disparar el fetching hacia el endpoint /get-paginated inyectando el payload exacto: { model: 'user_login_log', globalFilter: search, sort, skip, take: 10 }. Pasa los datos resultantes al <ZnTable>.
Columnas: ip (texto), createdAt (texto/fecha), location (texto).
Acciones: Mostrar solo el botón de 'Ver' (usando el ícono Eye de lucide-react).
Paso 2: Inyección en la Vista (@ComponentAgent) Modifica el archivo de la página app/dashboard/settings/page.tsx:

Importa el <SessionLogTable /> que acabas de crear.
Renderiza la tabla al final de la página, justo debajo del contenedor actual del perfil/formulario.
Antes de la tabla, añade un título descriptivo usando <ZnText variant="subtitle" weight="bold" className="mt-12 mb-4"> con el texto "Session Logs".


"@UIAgent, añade un ZnTabs al inicio de la página de settings (antes de My Information) con las pestañas 'Perfil' y 'Seguridad' vacías."

"@UIAgent, reorganiza la página de settings: mueve el bloque de 'My Information' (ProfileViewer) dentro de la pestaña 'Perfil' y mueve la tabla de 'Session Logs' (SessionLogTable) dentro de la pestaña 'Seguridad'."
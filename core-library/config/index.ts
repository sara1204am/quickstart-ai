/**
 * ZnConfig - Core Application Configuration
 * 
 * Centraliza las variables de entorno, endpoints de API y feature flags.
 * Proporciona un punto único de verdad para el comportamiento de la plataforma.
 */

export const ZnConfig = {
  api: {
/*     baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://zn45-demo-backend.tutator.dev", */
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3500",
    timeout: 30000,
    endpoints: {
      login: "/user/login",
      profile: "/user/profile",
      dms: "/dms",
      forms: "/forms",
    }
  },
  auth: {
    tokenKey: "auth_token",
    sessionTimeout: 3600, // 1 hora en segundos
  },
  features: {
    enableAiAssistant: true,
    enableDarkTheme: true,
    enableNotifications: false,
  },
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en", "fr"],
  },
  app: {
    name: "AI Orchestra",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
  }
} as const;

export type ZnConfigType = typeof ZnConfig;

/**
 * Utilidad para obtener una configuración de forma segura
 */
export const getConfig = <T>(path: string, defaultValue?: T): T => {
  const keys = path.split('.');
  let current: any = ZnConfig;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return defaultValue as T;
    }
  }
  return current as T;
};

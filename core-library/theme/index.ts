/**
 * ZnTheme - Core Design Tokens Registry
 * 
 * Este archivo centraliza el conocimiento visual de la plataforma.
 * Se utiliza tanto para estilos dinámicos en TS como para referencia de agentes de IA.
 */

export const ZnTheme = {
  colors: {
    brand: {
      navy: "#1A3A52",
      slate: "#2B5A7D",
      periwinkle: "#5B7DBE",
      lightblue: "#D8E5F2",
      purple: "#7B68D6",
      softperiwinkle: "#8B9FD6",
      lightperiwinkle: "#A8BAE0",
      verylightpurple: "#E0D8F2",
      highlight: "#F0ECFF",
      white: "#FAFBFD",
    },
    status: {
      success: "#27AE60",
      successBg: "#E8F8F0",
      danger: "#DC3545",
      dangerBg: "#FCE8E8",
    },
    text: {
      primary: "#1A2B3E",
      secondary: "#5B7795",
      muted: "#8FA3B8",
    },
    bg: {
      light: "#F8F9FB",
      white: "#FFFFFF",
    }
  },
  radius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  }
} as const;

export type ZnThemeType = typeof ZnTheme;

export { ThemeToggle } from "./ThemeToggle";

/**
 * Hook o utilidad para obtener colores de forma segura en componentes
 */
export const getBrandColor = (path: string): string => {
  const keys = path.split('.');
  let current: any = ZnTheme.colors;
  for (const key of keys) {
    if (current[key]) current = current[key];
    else return "#000000";
  }
  return current;
};

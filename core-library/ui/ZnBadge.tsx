import React from "react";
import { cn } from "../utils/cn";

interface ZnBadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
  className?: string;
}

/**
 * ZnBadge - Componente de Etiqueta Enterprise.
 * Utilizado para mostrar estados, roles y categorías.
 */
export const ZnBadge: React.FC<ZnBadgeProps> = ({ 
  children, 
  variant = "primary", 
  className 
}) => {
  const variants = {
    primary: "bg-primary/10 text-primary border-primary/20",
    secondary: "bg-slate-500/10 text-slate-700 border-slate-500/20",
    success: "bg-success-bg text-success border-success/20",
    danger: "bg-danger-bg text-danger border-danger/20",
    warning: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
    info: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border animate-in fade-in duration-300",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../utils/cn";
import { ZnText } from "./ZnText";

interface ZnModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  showCloseButton?: boolean;
}

/**
 * ZnModal - Componente de Diálogo Enterprise.
 * Proporciona un contenedor modal con fondo desenfocado y animaciones fluidas.
 */
export const ZnModal: React.FC<ZnModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  showCloseButton = true,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
    full: "max-w-[95vw] h-[95vh]",
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop con Blur Premium */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Contenedor del Modal */}
      <div className={cn(
        "relative w-full bg-background rounded-[2rem] shadow-2xl border flex flex-col overflow-hidden transition-all transform",
        sizes[size]
      )}>
        {/* Header del Modal */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between p-6 border-b bg-muted/50">
            <div className="space-y-1">
              {title && (
                <ZnText variant="subtitle" weight="bold" className="text-xl text-primary">
                  {title}
                </ZnText>
              )}
              {description && (
                <ZnText variant="tiny" className="text-muted-foreground uppercase tracking-widest font-semibold">
                  {description}
                </ZnText>
              )}
            </div>
            
            {showCloseButton && (
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-200/50 text-muted-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        )}

        {/* Contenido con Scroll si es necesario */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

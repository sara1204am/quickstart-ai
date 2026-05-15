"use client";

import React, { useState } from "react";
import { ZnLayoutItem } from "../../types/layouts";
import { cn } from "../../utils/cn";
import { ZnRenderContent } from "./ZnRenderContent";
import { ZnText } from "../ZnText";

interface ZnTabsProps {
  items: ZnLayoutItem[];
  defaultTabId?: string;
  className?: string;
  context?: any;
}

/**
 * ZnTabs - Sistema de Pestañas Enterprise.
 * Soporta contenido polimórfico (JSX, Form, Viewer, Table o Función).
 */
export const ZnTabs: React.FC<ZnTabsProps> = ({ items, defaultTabId, className, context }) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId || items[0]?.id);

  const activeItem = items.find((item) => item.id === activeTabId);

  return (
    <div className={cn("w-full space-y-6", className)}>
      {/* Tab Headers */}
      <div className="flex border-b border-muted overflow-x-auto scrollbar-hide">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => !item.disabled && setActiveTabId(item.id)}
            className={cn(
              "px-6 py-3 text-sm font-medium transition-all relative whitespace-nowrap",
              item.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:text-primary",
              activeTabId === item.id 
                ? "text-primary border-b-2 border-primary" 
                : "text-muted-foreground border-b-2 border-transparent"
            )}
          >
            <div className="flex items-center gap-2">
              {item.label}
            </div>
          </button>
        ))}
      </div>

      {/* Tab Content Area */}
      <div className="min-h-[200px] transition-all duration-300 ease-in-out">
        {activeItem && (
          <div key={activeItem.id} className="animate-in fade-in zoom-in-95 duration-300">
            <ZnRenderContent 
              content={activeItem.content || <ZnText variant="small" className="text-muted-foreground italic">Contenido de {activeItem.label} no disponible</ZnText>} 
              context={context} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

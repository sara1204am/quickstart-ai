"use client";

import React, { useState } from "react";
import { ZnLayoutItem } from "../../types/layouts";
import { cn } from "../../utils/cn";
import { ZnRenderContent } from "./ZnRenderContent";
import { ChevronDown } from "lucide-react";

interface ZnAccordionProps {
  items: ZnLayoutItem[];
  allowMultiple?: boolean;
  className?: string;
  context?: any;
}

/**
 * ZnAccordion - Sistema de Desplegables Enterprise.
 * Soporta contenido polimórfico (JSX, Form, Viewer, Table o Función).
 */
export const ZnAccordion: React.FC<ZnAccordionProps> = ({ 
  items, 
  allowMultiple = false, 
  className,
  context 
}) => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) => 
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={cn("w-full space-y-2", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div 
            key={item.id} 
            className="border rounded-xl bg-background shadow-sm overflow-hidden"
          >
            <button
              onClick={() => !item.disabled && toggle(item.id)}
              className={cn(
                "w-full px-6 py-4 flex justify-between items-center transition-colors",
                isOpen ? "bg-muted/30" : "hover:bg-muted/10",
                item.disabled && "opacity-50 cursor-not-allowed"
              )}
            >
              <span className="font-semibold text-sm">{item.label}</span>
              <ChevronDown 
                className={cn(
                  "w-4 h-4 transition-transform duration-200",
                  isOpen && "rotate-180"
                )} 
              />
            </button>
            <div 
              className={cn(
                "grid transition-all duration-300 ease-in-out",
                isOpen ? "grid-rows-[1fr] opacity-100 p-6 border-t" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <ZnRenderContent content={item.content} context={context} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

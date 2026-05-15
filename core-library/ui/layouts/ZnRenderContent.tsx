import React from "react";
import { ZnContent, ZnRenderDefinition } from "../../types/layouts";
import { ZnForm } from "../../forms/core/ZnForm";
import { ZnViewer } from "../../viewer/core/ZnViewer";
import { ZnTable } from "../../table/core/ZnTable";
import { ZnDmsLibrary } from "../../dms/core/ZnDmsLibrary";

interface ZnRenderContentProps {
  content: ZnContent;
  context?: any;
}

/**
 * Componente interno para resolver y renderizar el contenido polimórfico.
 */
export const ZnRenderContent: React.FC<ZnRenderContentProps> = ({ content, context }) => {
  // 1. Caso: Sin contenido
  if (!content) {
    return null;
  }

  // 2. Caso: Función de Renderizado
  if (typeof content === "function") {
    return <>{content(context)}</>;
  }

  // 3. Caso: Definición Declarativa (Smart Definition)
  // Verificamos explícitamente que sea uno de nuestros tipos controlados
  if (
    content && 
    typeof content === "object" && 
    "type" in content && 
    ["form", "viewer", "table", "dms"].includes((content as any).type)
  ) {
    const def = content as ZnRenderDefinition;
    
    switch (def.type) {
      case "form":
        return <ZnForm config={def.config} />;
      case "viewer":
        return <ZnViewer config={def.config} data={context} />;
      case "table":
        return <ZnTable config={def.config} />;
      case "dms":
        return <ZnDmsLibrary model={def.model} modelId={def.modelId} categoryCt={def.categoryCt} config={def.config} />;
    }
  }

  // 4. Caso: ReactNode (JSX Directo, Strings, Numbers, etc.)
  return <>{content}</>;
};

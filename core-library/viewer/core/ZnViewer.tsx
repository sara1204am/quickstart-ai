import React from "react";
import { ZnViewerConfig } from "../types";
import { ZnViewerField } from "./ZnViewerField";
import { ZnText } from "@/core/ui";
import { cn } from "@/core/utils/cn";

const ZnField = ZnViewerField;

interface ZnViewerProps {
  config: ZnViewerConfig;
  data: any;
}

export const ZnViewer: React.FC<ZnViewerProps> = ({ config, data }) => {
  const columnClasses: Record<number, string> = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("space-y-6", config.className)}>
      {(config.title || config.description) && (
        <div className="space-y-1">
          {config.title && (
            <ZnText variant="subtitle" weight="bold" className="text-foreground">
              {config.title}
            </ZnText>
          )}
          {config.description && (
            <ZnText variant="small" className="opacity-70">
              {config.description}
            </ZnText>
          )}
        </div>
      )}

      <div className={cn("grid gap-x-8 gap-y-6", columnClasses[config.columns || 3])}>
        {config.fields.map((field) => (
          <ZnField key={field.key} config={field} data={data} />
        ))}
      </div>
    </div>
  );
};

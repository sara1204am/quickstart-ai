import React from "react";
import { cn } from "@/core/utils/cn";
import { ZnText } from "@/core/ui";
import { ZnViewerCatalogItem } from "../../types";

interface ZnViewerBadgeProps {
  label?: string;
  value: any;
  options?: ZnViewerCatalogItem[];
  className?: string;
}

export const ZnViewerBadge: React.FC<ZnViewerBadgeProps> = ({
  label,
  value,
  options,
  className,
}) => {
  const option = options?.find((o) => o.value === value);
  const displayLabel = option ? option.label : value || "—";
  const color = option?.color || "gray";

  const colorClasses: Record<string, string> = {
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    green: "bg-green-100 text-green-700 border-green-200",
    red: "bg-red-100 text-red-700 border-red-200",
    yellow: "bg-yellow-100 text-yellow-700 border-yellow-200",
    purple: "bg-purple-100 text-purple-700 border-purple-200",
    orange: "bg-orange-100 text-orange-700 border-orange-200",
    gray: "bg-gray-100 text-gray-700 border-gray-200",
  };

  const currentClass = colorClasses[color] || colorClasses.gray;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <ZnText variant="tiny" className="text-muted-foreground font-medium">
          {label}
        </ZnText>
      )}
      <div className="flex">
        <div className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors", currentClass)}>
          {displayLabel}
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { cn } from "@/core/utils/cn";
import { ZnText } from "@/core/ui";

interface ZnViewerTextProps {
  label?: string;
  value: any;
  prefix?: string;
  suffix?: string;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
}

export const ZnViewerText: React.FC<ZnViewerTextProps> = ({
  label,
  value,
  prefix,
  suffix,
  className,
  labelClassName,
  valueClassName,
}) => {
  const displayValue = value !== undefined && value !== null ? `${prefix || ""}${value}${suffix || ""}` : "—";

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <ZnText variant="tiny" className={cn("text-muted-foreground font-medium", labelClassName)}>
          {label}
        </ZnText>
      )}
      <ZnText variant="body" className={cn("text-foreground break-words", valueClassName)}>
        {displayValue}
      </ZnText>
    </div>
  );
};

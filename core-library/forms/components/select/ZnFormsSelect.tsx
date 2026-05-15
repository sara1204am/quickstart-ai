"use client";

import React from "react";
import { useFormContext } from "react-hook-form";
import { cn } from "@/core/utils/cn";
import { ZnText } from "@/core/ui";
import { ZnSelect } from "@/core/ui";
import { ZnFormOption } from "../../types";

interface ZnFormsSelectProps {
  name: string;
  label?: string;
  options: ZnFormOption[];
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export const ZnFormsSelect: React.FC<ZnFormsSelectProps> = ({
  name,
  label,
  options,
  placeholder = "Select an option...",
  description,
  disabled,
  required,
  className,
}) => {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name]?.message as string;

  return (
    <div className={cn("space-y-2 w-full", className)}>
      <ZnSelect
        {...register(name)}
        label={label}
        options={options}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        error={error}
      />

      {description && !error && (
        <ZnText variant="tiny" className="text-muted-foreground">
          {description}
        </ZnText>
      )}
    </div>
  );
};

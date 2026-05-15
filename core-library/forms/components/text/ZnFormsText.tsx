"use client";

import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { cn } from "@/core/utils/cn";
import { ZnText } from "@/core/ui";
import { ZnInput } from "@/core/ui";
import { X, Copy, Check } from "lucide-react";

interface ZnFormsTextProps {
  name: string;
  label?: string;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  className?: string;
  showCounter?: boolean;
  maxLength?: number;
  allowCopy?: boolean;
  autocapitalize?: "none" | "sentences" | "words" | "characters";
}

export const ZnFormsText: React.FC<ZnFormsTextProps> = ({
  name,
  label,
  placeholder,
  description,
  disabled,
  readOnly,
  required,
  className,
  showCounter,
  maxLength,
  allowCopy,
  autocapitalize = "none",
}) => {
  const { register, watch, setValue, formState: { errors } } = useFormContext();
  const value = watch(name) || "";
  const [copied, setCopied] = useState(false);
  const error = errors[name]?.message as string;

  const handleClear = () => {
    setValue(name, "", { shouldValidate: true });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (!value) return;
    
    let transformed = value;
    if (autocapitalize === "characters") {
      transformed = value.toUpperCase();
    } else if (autocapitalize === "words") {
      transformed = value.replace(/\b\w/g, (char: string) => char.toUpperCase());
    } else if (autocapitalize === "sentences") {
      transformed = value.replace(/(^\s*\w|[.!?]\s*\w)/g, (char: string) => char.toUpperCase());
    }

    if (transformed !== value) {
      setValue(name, transformed);
    }
  }, [value, autocapitalize, name, setValue]);

  return (
    <div className={cn("space-y-2 w-full", className)}>
      <div className="flex justify-between items-end">
        {label && (
          <label className="text-sm font-medium leading-none">
            {label} {required && <span className="text-destructive">*</span>}
          </label>
        )}
        {showCounter && maxLength && (
          <ZnText variant="tiny" className="opacity-50">
            {value.length} / {maxLength}
          </ZnText>
        )}
      </div>

      <div className="relative group">
        <ZnInput
          {...register(name)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          error={error}
          className={cn(
            allowCopy && "pr-20",
            !allowCopy && value && "pr-10"
          )}
        />
        
        <div className="absolute right-2 top-[30px] -translate-y-1/2 flex items-center gap-1">
          {value && !disabled && !readOnly && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 hover:bg-accent rounded text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          {allowCopy && value && (
            <button
              type="button"
              onClick={handleCopy}
              className="p-1 hover:bg-accent rounded text-muted-foreground hover:text-foreground"
            >
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {description && !error && (
        <ZnText variant="tiny" className="text-muted-foreground">
          {description}
        </ZnText>
      )}
    </div>
  );
};

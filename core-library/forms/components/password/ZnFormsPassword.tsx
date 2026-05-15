"use client";

import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { cn } from "../../../utils/cn";
import { ZnText } from "../../../ui/ZnText";
import { Eye, EyeOff, Lock } from "lucide-react";

interface ZnFormsPasswordProps {
  name: string;
  label?: string;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  showStrengthIndicator?: boolean;
}

export const ZnFormsPassword: React.FC<ZnFormsPasswordProps> = ({
  name,
  label,
  placeholder = "••••••••",
  description,
  disabled,
  required,
  className,
  showStrengthIndicator,
}) => {
  const { register, watch, formState: { errors } } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);
  const value = watch(name) || "";
  const error = errors[name]?.message as string;

  const toggleVisibility = () => setShowPassword(!showPassword);

  const getStrength = (val: string) => {
    if (!val) return 0;
    let strength = 0;
    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    return strength;
  };

  const strength = getStrength(value);

  return (
    <div className={cn("space-y-2 w-full", className)}>
      {label && (
        <label className="text-sm font-medium leading-none">
          {label} {required && <span className="text-destructive">*</span>}
        </label>
      )}

      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Lock className="h-4 w-4" />
        </div>
        <input
          {...register(name)}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "flex h-10 w-full rounded-md border border-input bg-background pl-10 pr-10 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
            error && "border-destructive focus-visible:ring-destructive"
          )}
        />
        <button
          type="button"
          onClick={toggleVisibility}
          disabled={disabled}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-accent rounded text-muted-foreground hover:text-foreground transition-colors"
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {showStrengthIndicator && value && (
        <div className="flex gap-1 h-1 w-full mt-1 bg-accent rounded-full overflow-hidden">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={cn(
                "flex-1 transition-all duration-500",
                step <= strength 
                  ? strength <= 2 ? "bg-orange-500" : "bg-green-500"
                  : "bg-transparent"
              )}
            />
          ))}
        </div>
      )}

      {description && !error && (
        <ZnText variant="tiny" className="text-muted-foreground">
          {description}
        </ZnText>
      )}
      
      {error && (
        <ZnText variant="tiny" className="text-destructive">
          {error}
        </ZnText>
      )}
    </div>
  );
};

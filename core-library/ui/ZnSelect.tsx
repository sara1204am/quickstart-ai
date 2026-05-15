"use client";

import React from "react";
import { cn } from "../utils/cn";
import { ChevronDown } from "lucide-react";

interface ZnSelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface ZnSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  name: string;
  label?: string;
  options: ZnSelectOption[];
  error?: string;
  placeholder?: string;
}

export const ZnSelect = React.forwardRef<HTMLSelectElement, ZnSelectProps>(
  ({ className, name, label, options, error, ...props }, ref) => {
    return (
      <div className="space-y-2 w-full">
        {label && (
          <label className="text-sm font-medium leading-none">
            {label}
          </label>
        )}
        <div className="relative group">
          <select
            className={cn(
              "flex h-10 w-full appearance-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
              error && "border-destructive focus-visible:ring-destructive",
              className
            )}
            ref={ref}
            name={name}
            {...props}
          >
            {props.placeholder && (
              <option value="" disabled>
                {props.placeholder}
              </option>
            )}
            {options.map((option) => (
              <option 
                key={option.value} 
                value={option.value} 
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground group-hover:text-foreground transition-colors">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
        {error && (
          <p className="text-xs font-medium text-destructive">{error}</p>
        )}
      </div>
    );
  }
);

ZnSelect.displayName = "ZnSelect";

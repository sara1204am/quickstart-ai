import { z } from "zod";

export type ZnFormFieldType = "text" | "password" | "select";

export interface ZnFormOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface ZnFormFieldConfig {
  key: string;
  type: ZnFormFieldType;
  label?: string;
  placeholder?: string;
  description?: string;
  defaultValue?: any;
  required?: boolean;
  disabled?: boolean;
  options?: ZnFormOption[]; // Only for 'select'
  validation?: z.ZodTypeAny;
  className?: string;
}

export interface ZnFormConfig {
  title?: string;
  description?: string;
  fields: ZnFormFieldConfig[];
  submitLabel?: string;
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  };
  className?: string;
}

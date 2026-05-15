import React from "react";
import { useForm, FormProvider, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ZnButton } from "@/core/ui/ZnButton";

interface FormEngineProps<T extends z.ZodType<any, any>> {
  schema: T;
  onSubmit: (data: z.infer<T>) => void | Promise<void>;
  children: (methods: UseFormReturn<z.infer<T>>) => React.ReactNode;
  defaultValues?: Partial<z.infer<T>>;
  submitLabel?: string;
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  };
  className?: string;
}

export function FormEngine<T extends z.ZodType<any, any>>({
  schema,
  onSubmit,
  children,
  defaultValues,
  submitLabel = "Submit",
  secondaryAction,
  className,
}: FormEngineProps<T>) {
  const methods = useForm<z.infer<T>>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as any,
  });

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className={className}
      >
        <div className="space-y-6">
          {children(methods)}
          <div className="flex justify-end gap-3 pt-6 border-t mt-6">
            {secondaryAction && (
              <ZnButton 
                type="button" 
                variant={secondaryAction.variant || "outline"} 
                onClick={secondaryAction.onClick}
              >
                {secondaryAction.label}
              </ZnButton>
            )}
            <ZnButton type="submit" isLoading={methods.formState.isSubmitting}>
              {submitLabel}
            </ZnButton>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

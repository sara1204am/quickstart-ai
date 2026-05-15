"use client";

import React from "react";
import { FormEngine } from "@/engines/form-engine";
import { ZnFormConfig } from "../types";
import { ZnFormField } from "./ZnFormField";
import { ZnText } from "../../ui/ZnText";
import { ZnValidation } from "../../validation";
import { z } from "zod";
import { cn } from "../../utils/cn";

interface ZnFormProps {
  config: ZnFormConfig;
  onSubmit: (data: any) => void | Promise<void>;
  schema?: z.ZodObject<any>;
  initialValues?: any;
}

/**
 * ZnForm - Motor de Formularios Orquestado.
 * Diseño responsivo con encabezado superior y grid de campos independiente.
 */
export const ZnForm: React.FC<ZnFormProps> = ({ config, onSubmit, schema, initialValues }) => {
  const derivedSchema = schema || z.object(
    config.fields.reduce((acc, field) => {
      let fieldSchema: z.ZodTypeAny = z.any();
      if (field.required) {
        fieldSchema = z.string().min(1, ZnValidation.messages.required);
      }
      return { ...acc, [field.key]: fieldSchema };
    }, {})
  );

  return (
    <div className="w-full">
      {/* Encabezado fuera del Grid para evitar desbalance */}
      {(config.title || config.description) && (
        <div className="mb-8 space-y-2 border-b pb-6">
          {config.title && (
            <ZnText variant="title" weight="bold" className="text-3xl text-primary tracking-tight">
              {config.title}
            </ZnText>
          )}
          {config.description && (
            <ZnText variant="subtitle" className="text-base text-muted-foreground">
              {config.description}
            </ZnText>
          )}
        </div>
      )}

      <FormEngine
        schema={derivedSchema}
        onSubmit={onSubmit}
        submitLabel={config.submitLabel || "Guardar"}
        secondaryAction={config.secondaryAction}
        defaultValues={initialValues || undefined}
      >
        {() => (
          /* El Grid se aplica SOLO a los campos */
          <div className={cn(
            "grid grid-cols-1 gap-x-8 gap-y-6",
            config.className // Aquí el Orquestador puede inyectar md:grid-cols-2
          )}>
            {config.fields.map((field) => (
              <div 
                key={field.key} 
                className={cn(field.className || "col-span-1")}
              >
                <ZnFormField config={field} />
              </div>
            ))}
          </div>
        )}
      </FormEngine>
    </div>
  );
};

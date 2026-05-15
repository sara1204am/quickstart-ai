"use client";

import React from "react";
import { ZnFormFieldConfig } from "../types";
import { ZnFormsText } from "../components/text/ZnFormsText";
import { ZnFormsPassword } from "../components/password/ZnFormsPassword";
import { ZnFormsSelect } from "../components/select/ZnFormsSelect";

interface ZnFormFieldProps {
  config: ZnFormFieldConfig;
}

export const ZnFormField: React.FC<ZnFormFieldProps> = ({ config }) => {
  switch (config.type) {
    case "text":
      return (
        <ZnFormsText
          name={config.key}
          label={config.label}
          placeholder={config.placeholder}
          description={config.description}
          disabled={config.disabled}
          required={config.required}
          className={config.className}
        />
      );
    case "password":
      return (
        <ZnFormsPassword
          name={config.key}
          label={config.label}
          placeholder={config.placeholder}
          description={config.description}
          disabled={config.disabled}
          required={config.required}
          className={config.className}
        />
      );
    case "select":
      return (
        <ZnFormsSelect
          name={config.key}
          label={config.label}
          options={config.options || []}
          placeholder={config.placeholder}
          description={config.description}
          disabled={config.disabled}
          required={config.required}
          className={config.className}
        />
      );
    default:
      return <div>Unsupported field type: {config.type}</div>;
  }
};

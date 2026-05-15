import React from "react";
import { ZnViewerFieldConfig } from "../types";
import { ZnViewerText } from "../components/text/ZnViewerText";
import { ZnViewerBadge } from "../components/badge/ZnViewerBadge";

interface ZnViewerFieldProps {
  config: ZnViewerFieldConfig;
  data: any;
}

export const ZnViewerField: React.FC<ZnViewerFieldProps> = ({ config, data }) => {
  const value = data[config.key];

  switch (config.type) {
    case "text":
    case "select": // For simpler version, treat select as text unless we implement catalog lookup
      return (
        <ZnViewerText
          label={config.label}
          value={value}
          prefix={config.prefix}
          suffix={config.suffix}
          className={config.className}
          labelClassName={config.labelClassName}
          valueClassName={config.valueClassName}
        />
      );
    case "badge":
      return (
        <ZnViewerBadge
          label={config.label}
          value={value}
          options={config.options}
          className={config.className}
        />
      );
    default:
      return (
        <ZnViewerText
          label={config.label}
          value={value}
          className={config.className}
        />
      );
  }
};

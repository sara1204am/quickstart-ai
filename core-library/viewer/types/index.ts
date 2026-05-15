export type ZnViewerFieldType = "text" | "badge" | "date" | "select" | "currency" | "boolean";

export interface ZnViewerCatalogItem {
  value: string | number;
  label: string;
  color?: string;
}

export interface ZnViewerFieldConfig {
  key: string;
  type: ZnViewerFieldType;
  label?: string;
  prefix?: string;
  suffix?: string;
  catalogCode?: string;
  options?: ZnViewerCatalogItem[];
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
}

export interface ZnViewerConfig {
  title?: string;
  description?: string;
  fields: ZnViewerFieldConfig[];
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

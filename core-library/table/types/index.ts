import { ZnViewerFieldType, ZnViewerCatalogItem } from "../../viewer/types";

export interface ZnTableColumnConfig {
  key: string;
  title: string;
  type?: ZnViewerFieldType;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  width?: string;
  options?: ZnViewerCatalogItem[]; // For badges in cells
}

export interface ZnTableRowAction {
  key: string;
  label: string;
  icon?: string;
  variant?: "primary" | "secondary" | "destructive" | "ghost";
  onClick: (row: any) => void;
}

export interface ZnTableConfig {
  title?: string;
  columns: ZnTableColumnConfig[];
  rowActions?: ZnTableRowAction[];
  emptyMessage?: string;
  className?: string;
  searchPlaceholder?: string;
}

export interface ZnTablePaginationConfig {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

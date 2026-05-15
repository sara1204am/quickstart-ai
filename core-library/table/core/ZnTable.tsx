"use client";

import React from "react";
import { ZnTableConfig, ZnTablePaginationConfig, ZnTableColumnConfig } from "../types";
import { ZnText } from "../../ui/ZnText";
import { ZnButton } from "../../ui/ZnButton";
import { cn } from "../../utils/cn";
import { ZnViewerField } from "../../viewer/core/ZnViewerField";
import { ChevronLeft, ChevronRight, Search, ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

interface ZnTableProps {
  /** Configuración completa del motor (Opcional si se pasan props directas) */
  config?: ZnTableConfig;
  /** Columnas de la tabla (Si no se usa config) */
  columns?: ZnTableColumnConfig[];
  /** Datos a mostrar */
  data?: any[];
  /** Paginación */
  pagination?: ZnTablePaginationConfig;
  /** Estado de carga */
  isLoading?: boolean;
  /** Clase CSS adicional */
  className?: string;
  /** Mensaje cuando no hay datos */
  emptyMessage?: string;
  /** Callback para búsqueda global (si se provee, la tabla asume modo controlado y NO filtra localmente) */
  onSearch?: (query: string) => void;
  /** Callback para ordenamiento (si se provee, asume modo controlado) */
  onSort?: (key: string, direction: "asc" | "desc") => void;
  /** Callback para scroll infinito / cargar más */
  onLoadMore?: () => void;
}

/**
 * ZnTable - Motor de Tablas Enterprise.
 * Soporta tanto configuración declarativa como paso directo de propiedades.
 */
export const ZnTable: React.FC<ZnTableProps> = ({
  config,
  columns: directColumns,
  data: directData = [],
  pagination,
  isLoading,
  className,
  emptyMessage,
  onSearch,
  onSort,
  onLoadMore
}) => {
  const [localSearch, setLocalSearch] = React.useState("");
  const [localSort, setLocalSort] = React.useState<{ key: string; direction: "asc" | "desc" } | null>(null);

  // Unificar configuración
  const finalColumns = config?.columns || directColumns || [];
  const finalData = config?.data || directData;
  const finalClassName = config?.className || className;
  const finalEmptyMessage = config?.emptyMessage || emptyMessage || "No se encontraron datos";
  const searchPlaceholder = config?.searchPlaceholder || "Buscar...";

  // Manejador de búsqueda
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalSearch(val);
    if (onSearch) onSearch(val);
  };

  // Manejador de Sort
  const handleSortClick = (key: string) => {
    const isAsc = localSort?.key === key && localSort.direction === "asc";
    const newDir = isAsc ? "desc" : "asc";
    setLocalSort({ key, direction: newDir });
    if (onSort) onSort(key, newDir);
  };

  // Procesamiento local (Fallback si no hay callbacks)
  const processedData = React.useMemo(() => {
    let result = [...finalData];
    
    // Filtro local solo si NO hay onSearch
    if (!onSearch && localSearch) {
      const q = localSearch.toLowerCase();
      result = result.filter(row => 
        Object.values(row).some(val => 
          val !== null && val !== undefined && String(val).toLowerCase().includes(q)
        )
      );
    }
    
    // Sort local solo si NO hay onSort
    if (!onSort && localSort) {
      result.sort((a, b) => {
        const aVal = a[localSort.key];
        const bVal = b[localSort.key];
        if (aVal < bVal) return localSort.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return localSort.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    
    return result;
  }, [finalData, localSearch, localSort, onSearch, onSort]);

  return (
    <div className={cn("w-full space-y-4", finalClassName)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        {config?.title ? (
          <ZnText variant="subtitle" weight="bold" className="text-xl">
            {config.title}
          </ZnText>
        ) : <div />}
        
        {/* Barra de Búsqueda Integrada */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text"
            placeholder={searchPlaceholder}
            value={localSearch}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-4 py-2 text-sm bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border bg-background shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground border-b uppercase text-xs font-semibold">
              <tr>
                {finalColumns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "px-4 py-3 select-none transition-colors",
                      col.sortable !== false && "cursor-pointer hover:bg-muted/80 hover:text-foreground"
                    )}
                    style={{ width: col.width }}
                    onClick={() => col.sortable !== false && handleSortClick(col.key)}
                  >
                    <div className={cn(
                      "flex items-center gap-2",
                      col.align === "center" && "justify-center",
                      col.align === "right" && "justify-end"
                    )}>
                      {col.title || col.label}
                      {col.sortable !== false && (
                        <span className="text-muted-foreground/50">
                          {localSort?.key === col.key ? (
                            localSort.direction === "asc" ? <ArrowUp className="w-3 h-3 text-primary" /> : <ArrowDown className="w-3 h-3 text-primary" />
                          ) : (
                            <ArrowUpDown className="w-3 h-3" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
                {config?.rowActions && config.rowActions.length > 0 && (
                  <th className="px-4 py-3 text-right">Acciones</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {finalColumns.map((col) => (
                      <td key={col.key} className="px-4 py-4">
                        <div className="h-4 bg-muted rounded w-3/4" />
                      </td>
                    ))}
                    {config?.rowActions && <td className="px-4 py-4" />}
                  </tr>
                ))
              ) : processedData.length === 0 ? (
                <tr>
                  <td
                    colSpan={finalColumns.length + (config?.rowActions ? 1 : 0)}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    {finalEmptyMessage}
                  </td>
                </tr>
              ) : (
                processedData.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    {finalColumns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          "px-4 py-3",
                          col.align === "center" && "text-center",
                          col.align === "right" && "text-right"
                        )}
                      >
                        {col.render ? (
                          col.render(row)
                        ) : (
                          <ZnViewerField
                            config={{
                              key: col.key,
                              type: col.type || "text",
                              options: col.options,
                              valueClassName: "text-sm",
                            }}
                            data={row}
                          />
                        )}
                      </td>
                    ))}
                    {config?.rowActions && (
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-1">
                          {config.rowActions.map((action) => (
                            <ZnButton
                              key={action.key}
                              variant={action.variant || "ghost"}
                              size="sm"
                              onClick={() => action.onClick(row)}
                            >
                              {action.label}
                            </ZnButton>
                          ))}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Botón de Load More (Si se pasa la prop, se asume Infinite Scroll nativo / Manual Load) */}
      {!pagination && onLoadMore && processedData.length > 0 && (
        <div className="flex justify-center pt-2">
          <ZnButton variant="outline" onClick={onLoadMore}>
            Cargar más registros
          </ZnButton>
        </div>
      )}

      {pagination && (
        <div className="flex items-center justify-between px-2 py-4">
          <ZnText variant="small" className="text-muted-foreground">
            Mostrando {finalData.length} de {pagination.total} registros
          </ZnText>
          <div className="flex items-center gap-2">
            <ZnButton
              variant="outline"
              size="sm"
              disabled={pagination.page <= 1}
              onClick={() => pagination.onPageChange(pagination.page - 1)}
            >
              Anterior
            </ZnButton>
            <ZnButton
              variant="outline"
              size="sm"
              disabled={pagination.page * pagination.pageSize >= pagination.total}
              onClick={() => pagination.onPageChange(pagination.page + 1)}
            >
              Siguiente
            </ZnButton>
          </div>
        </div>
      )}
    </div>
  );
};

"use client";

import React from "react";
import { ZnText } from "@/core/ui/ZnText";

interface Column<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (item: T) => React.ReactNode;
}

interface TableEngineProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  isLoading?: boolean;
}

export function TableEngine<T>({
  data,
  columns,
  onRowClick,
  isLoading,
}: TableEngineProps<T>) {
  if (isLoading) {
    return (
      <div className="w-full h-32 flex items-center justify-center border rounded-lg bg-card">
        <ZnText>Loading table data...</ZnText>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden border rounded-lg bg-card">
      <table className="w-full text-left border-collapse">
        <thead className="bg-muted/50 border-b">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="px-6 py-4">
                <ZnText weight="semibold" variant="small" className="text-foreground">
                  {col.header}
                </ZnText>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick?.(row)}
              className={onRowClick ? "hover:bg-accent/50 cursor-pointer transition-colors" : ""}
            >
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="px-6 py-4">
                  <ZnText variant="body">
                    {col.cell ? col.cell(row) : (row[col.accessorKey as keyof T] as any)}
                  </ZnText>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="p-12 text-center">
          <ZnText variant="body" className="text-muted-foreground">
            No data available.
          </ZnText>
        </div>
      )}
    </div>
  );
}

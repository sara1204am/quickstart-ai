"use client";

import React, { useState, useEffect } from "react";
import { ZnTable } from "@/core/table/core/ZnTable";
import { ZnTableColumnConfig, ZnTableConfig } from "@/core/table/types";
import { useZnApi } from "@/core/services/api/useZnApi";

export const SessionLogTable = () => {
  const api = useZnApi();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Paginación
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [total, setTotal] = useState(0);

  const loadData = async () => {
    setLoading(true);
    try {
      const payload = {
        model: "user_login_log",
        globalFilter: search || null,
        sort: sort ? { [sort.key]: sort.direction } : undefined,
        skip: (page - 1) * pageSize,
        take: pageSize,
      };
      
      const response = await api.post({
        endpoint: "/gen/get-paginated",
        data: payload
      });
      if (response && response.data) {
        setData(response.data);
        setTotal(response.count || 0);
      } else {
        setData([]);
        setTotal(0);
      }
    } catch (error) {
      console.error("Error loading session logs", error);
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [search, sort, page]);

  // Si cambia la búsqueda o sort, regresar a la página 1
  useEffect(() => {
    setPage(1);
  }, [search, sort]);

  const config: ZnTableConfig = {
    searchPlaceholder: "Buscar por IP o ubicación...",
    columns: [
      { key: "ip", title: "IP Address", type: "text" },
      { key: "createdAt", title: "Date", type: "text" },
      { key: "location", title: "Location", type: "text" },
    ],
    rowActions: [
      {
        key: "view",
        label: "Ver",
        variant: "ghost",
        onClick: (row) => console.log("View log", row.id),
      }
    ]
  };

  return (
    <ZnTable 
      config={config} 
      data={data} 
      isLoading={loading} 
      onSearch={setSearch} 
      onSort={(key, direction) => setSort({ key, direction })}
      pagination={{
        page,
        pageSize,
        total,
        onPageChange: setPage
      }}
    />
  );
};

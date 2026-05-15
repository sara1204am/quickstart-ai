"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ZnDms } from "./ZnDms";
import { ZnDmsFile, ZnDmsConfig } from "../types";
import { useZnApi } from "../../services/api/useZnApi";
import { ZnText } from "../../ui/ZnText";

interface ZnDmsLibraryProps {
  model: string;
  modelId: string;
  categoryCt?: string;
  path?: string; // Ruta personalizada en el servidor
  config?: Partial<ZnDmsConfig>;
}

/**
 * ZnDmsLibrary - Componente Inteligente (Smart) para gestión de documentos.
 * Maneja el fetching, upload y delete automáticamente usando useZnApi.
 */
export const ZnDmsLibrary: React.FC<ZnDmsLibraryProps> = ({
  model,
  modelId,
  categoryCt,
  path,
  config = {},
}) => {
  const [files, setFiles] = useState<ZnDmsFile[]>([]);
  const [loading, setLoading] = useState(true);
  const api = useZnApi();

  const fetchFiles = useCallback(async () => {
    setLoading(true);
    try {
      // Llamada especializada para obtener archivos del DMS
      const response = await api.post<any[]>({
        endpoint: "/dms/find-many-group",
        data: {
          model: "dms",
          filter: {
            model: model,
            modelId: modelId,
            categoryCt: categoryCt,
          },
        },
      });

      // Mapear respuesta al formato ZnDmsFile
      const mappedFiles: ZnDmsFile[] = response.map((f: any) => ({
        id: f.id,
        name: f.name || f.fileName,
        fileName: f.fileName,
        filePath: f.filePath,
        fileSize: f.fileSize,
        fileMime: f.fileMime,
        extension: f.fileName?.split(".").pop() || "file",
        uploadedAt: f.createdAt,
        model: f.model,
        modelId: f.modelId,
      }));

      setFiles(mappedFiles);
    } catch (error) {
      console.error("Error fetching DMS files:", error);
    } finally {
      setLoading(false);
    }
  }, [api, model, modelId, categoryCt]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  const handleUpload = async (newFiles: File[], metadata?: { name: string; description?: string; categoryCt?: string }) => {
    try {
      const uploadPath = path || `${model}/${modelId}`;
      const groupId = Date.now().toString();

      for (const file of newFiles) {
        // 1. Subir archivo físico
        const uploadRes = await api.uploadFile!(file, uploadPath);
        
        // 2. Crear registro en BD DMS especializado (/dms/create)
        const dmsId = `dms-sqcc-${Date.now()}`;
        const fileName = uploadRes.fileName || file.name;
        const filePath = `${uploadPath}/${fileName}`;
        
        await api.post({
          endpoint: "/dms/create",
          data: {
            id: dmsId,
            groupId: groupId,
            model: model,
            modelId: modelId,
            name: metadata?.name || file.name,
            description: metadata?.description || null,
            categoryCt: metadata?.categoryCt || null,
            fileName: fileName,
            filePath: filePath,
            fileSize: file.size,
            fileMime: file.type,
            userId: "admin"
          }
        });
      }
      fetchFiles();
    } catch (error) {
      console.error("Error uploading files:", error);
    }
  };

  const handleUpdate = async (file: ZnDmsFile, metadata: { name: string; description?: string; categoryCt?: string }, newFile?: File) => {
    try {
      let fileData = {};
      
      if (newFile) {
        const uploadPath = path || `${model}/${modelId}`;
        const uploadRes = await api.uploadFile!(newFile, uploadPath);
        const fileName = uploadRes.fileName || newFile.name;
        const filePath = `${uploadPath}/${fileName}`;
        
        fileData = {
          fileName: fileName,
          filePath: filePath,
          fileSize: newFile.size,
          fileMime: newFile.type
        };
      }

      await api.post({
        endpoint: "/gen/update",
        data: {
          model: "dms",
          data: {
            id: file.id,
            name: metadata.name,
            description: metadata.description,
            categoryCt: metadata.categoryCt,
            ...fileData
          }
        }
      });
      fetchFiles();
    } catch (error) {
      console.error("Error updating file:", error);
    }
  };

  const handleDelete = async (file: ZnDmsFile) => {
    if (!confirm(`¿Está seguro de eliminar el archivo ${file.name}?`)) return;
    
    try {
      await api.post({
        endpoint: "/gen/delete",
        data: {
          model: "dms",
          id: file.id
        }
      });
      fetchFiles();
    } catch (error) {
      console.error("Error deleting file:", error);
    }
  };

  const handleDownload = (file: ZnDmsFile) => {
    // Implementación de descarga similar a zn45-frontend-demo
    window.open(`${process.env.NEXT_PUBLIC_API_URL}/dms/download-file/${file.id}`, "_blank");
  };

  if (loading && files.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <ZnText variant="small" className="animate-pulse">Cargando documentos...</ZnText>
      </div>
    );
  }

  return (
    <ZnDms 
      files={files}
      config={{
        ...config,
        model,
        modelId,
      }}
      actions={{
        onUpload: handleUpload,
        onUpdate: handleUpdate,
        onDelete: handleDelete,
        onDownload: handleDownload,
        onEdit: (file) => console.log("Edit file:", file),
        onRefresh: fetchFiles,
      }}
    />
  );
};

"use client";

import React, { useState } from "react";
import { ZnDmsFile, ZnDmsConfig, ZnDmsActionHandlers } from "../types";
import { formatFileSize, getFileIcon } from "../utils";
import { ZnText, ZnButton, ZnInput, ZnModal, ZnUpload } from "../../ui";
import { cn } from "../../utils/cn";
import { 
  File, 
  FileText, 
  Image as ImageIcon, 
  Table as TableIcon, 
  Presentation, 
  Archive, 
  Download, 
  Trash2, 
  Pencil,
  Clock,
  Search,
  Plus
} from "lucide-react";

interface ZnDmsProps {
  files: ZnDmsFile[];
  config?: ZnDmsConfig;
  actions?: ZnDmsActionHandlers;
}

const IconMap: Record<string, any> = {
  "file-text": FileText,
  "file": File,
  "image": ImageIcon,
  "table": TableIcon,
  "presentation": Presentation,
  "archive": Archive,
};

export const ZnDms: React.FC<ZnDmsProps> = ({
  files,
  config = { allowUpload: true, allowDelete: true, allowDownload: true, allowEdit: true },
  actions,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [editingFile, setEditingFile] = useState<ZnDmsFile | null>(null);

  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={cn("space-y-4", config.className)}>
      {/* Header: Search and Upload */}
      <div className="flex justify-between items-center gap-4 bg-background p-1 rounded-xl">
        <div className="relative flex-1 max-w-md">
          <ZnInput 
            placeholder="Search..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
        
        <ZnButton 
          variant="primary" 
          className="flex items-center gap-2"
          onClick={() => {
            setEditingFile(null);
            setSelectedFile(null);
            setIsUploadModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Upload New
        </ZnButton>
      </div>

      {/* Table Content */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-muted/50 border-b">
              <th className="p-4"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Document Name ↑↓</ZnText></th>
              <th className="p-4"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Description ↑↓</ZnText></th>
              <th className="p-4"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Category ↑↓</ZnText></th>
              <th className="p-4"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Date Added ↑↓</ZnText></th>
              <th className="p-4"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Size (MB) ↑↓</ZnText></th>
              <th className="p-4"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Format ↑↓</ZnText></th>
              <th className="p-4 text-center"><ZnText variant="tiny" weight="bold" className="uppercase text-muted-foreground">Actions</ZnText></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredFiles.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-12 text-center text-muted-foreground italic">
                  No documents found
                </td>
              </tr>
            ) : (
              filteredFiles.map((file) => {
                const Icon = IconMap[getFileIcon(file.extension)] || File;
                return (
                  <tr key={file.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-primary" />
                        <ZnText variant="small" weight="medium" className="text-primary truncate max-w-[200px]">
                          {file.name}
                        </ZnText>
                      </div>
                    </td>
                    <td className="p-4">
                      <ZnText variant="tiny" className="text-muted-foreground truncate max-w-[200px]">
                        {file.description || "-"}
                      </ZnText>
                    </td>
                    <td className="p-4">
                      <ZnText variant="tiny" className="text-muted-foreground">
                        {file.categoryCt || "Fiction"}
                      </ZnText>
                    </td>
                    <td className="p-4">
                      <ZnText variant="tiny" className="text-muted-foreground">
                        {new Date(file.uploadedAt || file.createdAt).toLocaleDateString()}
                      </ZnText>
                    </td>
                    <td className="p-4">
                      <ZnText variant="tiny" className="text-muted-foreground">
                        {formatFileSize(file.fileSize)}
                      </ZnText>
                    </td>
                    <td className="p-4">
                      <ZnText variant="tiny" className="text-muted-foreground uppercase">
                        {file.extension || "JPG"}
                      </ZnText>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1">
                        <ZnButton 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                          onClick={() => {
                            setEditingFile(file);
                            setSelectedFile(null); // Reset select since we edit metadata or replace
                            setIsUploadModalOpen(true);
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </ZnButton>
                        <ZnButton 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => actions?.onDelete?.(file)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </ZnButton>
                        <ZnButton 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                          onClick={() => actions?.onDownload?.(file)}
                        >
                          <Download className="h-4 w-4" />
                        </ZnButton>
                        <ZnButton variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                          <Clock className="h-4 w-4" />
                        </ZnButton>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Upload/Edit Modal */}
      <ZnModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)}
        title={editingFile ? "Editar Archivo" : "Agregar Archivo"}
      >
        <form 
          className="p-6 space-y-6"
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const metadata = {
              name: formData.get("name") as string,
              description: formData.get("description") as string,
              categoryCt: formData.get("categoryCt") as string,
            };

            if (editingFile) {
              await actions?.onUpdate?.(editingFile, metadata, selectedFile || undefined);
            } else {
              if (!selectedFile || !metadata.name) {
                alert("Name and File are required");
                return;
              }
              await actions?.onUpload?.([selectedFile], metadata);
            }
            setIsUploadModalOpen(false);
          }}
        >
          <div className="space-y-2">
            <ZnText variant="tiny" weight="bold" className="uppercase">Document Name <span className="text-destructive">*</span></ZnText>
            <ZnInput 
              name="name" 
              required 
              placeholder="Enter document name" 
              defaultValue={editingFile?.name || ""} 
            />
          </div>

          <div className="space-y-2">
            <ZnText variant="tiny" weight="bold" className="uppercase">Description</ZnText>
            <textarea 
              name="description" 
              className="w-full p-3 rounded-xl border bg-background min-h-[100px] text-sm focus:ring-2 focus:ring-primary outline-none"
              placeholder="Enter description..."
              defaultValue={editingFile?.description || ""}
            />
          </div>

          <div className="space-y-2">
            <ZnText variant="tiny" weight="bold" className="uppercase">Category <span className="text-destructive">*</span></ZnText>
            <select 
              name="categoryCt" 
              required 
              className="w-full p-3 rounded-xl border bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
              defaultValue={editingFile?.categoryCt || ""}
            >
              <option value="">Select an option</option>
              <option value="1">General</option>
              <option value="2">Technical</option>
              <option value="3">Legal</option>
            </select>
          </div>

          <div className="space-y-2">
            <ZnText variant="tiny" weight="bold" className="uppercase">Upload</ZnText>
            {selectedFile || editingFile ? (
              <div className="border rounded-xl p-6 bg-muted/20 flex flex-col items-center justify-center gap-2 text-center">
                <ZnText weight="bold" className="text-primary truncate max-w-full">
                  {selectedFile ? selectedFile.name : editingFile?.name}
                </ZnText>
                <div className="flex flex-col gap-1">
                  <ZnText variant="tiny" className="text-muted-foreground">
                    Size: {selectedFile ? (selectedFile.size / (1024 * 1024)).toFixed(3) : formatFileSize(editingFile?.fileSize || 0)} MB
                  </ZnText>
                  <ZnText variant="tiny" className="text-muted-foreground">
                    Ext: {selectedFile ? selectedFile.name.split(".").pop() : editingFile?.extension}
                  </ZnText>
                </div>
                <ZnButton 
                  type="button" 
                  variant="primary" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => {
                    setSelectedFile(null);
                    if (editingFile) {
                      // Permite al usuario elegir uno nuevo incluso en edit
                      const input = document.createElement("input");
                      input.type = "file";
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) setSelectedFile(file);
                      };
                      input.click();
                    }
                  }}
                >
                  Change File
                </ZnButton>
              </div>
            ) : (
              <ZnUpload 
                onChange={(files) => {
                  if (files && files.length > 0) {
                    setSelectedFile(files[0]);
                  }
                }}
                accept={config.allowedExtensions?.join(",")}
                maxSize={config.maxFileSize ? config.maxFileSize / (1024 * 1024) : undefined}
              />
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <ZnText variant="tiny" weight="bold" className="uppercase">Date Added</ZnText>
              <ZnInput 
                value={new Date(editingFile?.uploadedAt || Date.now()).toLocaleDateString()} 
                disabled 
                className="bg-muted/50" 
              />
            </div>
            <div className="space-y-2">
              <ZnText variant="tiny" weight="bold" className="uppercase">Format</ZnText>
              <ZnInput 
                value={editingFile ? editingFile.extension.toUpperCase() : (selectedFile ? selectedFile.name.split(".").pop()?.toUpperCase() : "")} 
                disabled 
                className="bg-muted/50 uppercase" 
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <ZnButton type="button" variant="ghost" onClick={() => setIsUploadModalOpen(false)}>
              Cancel
            </ZnButton>
            <ZnButton type="submit" variant="primary" className="px-8" disabled={!editingFile && !selectedFile}>
              {editingFile ? "Actualizar" : "Upload"}
            </ZnButton>
          </div>
        </form>
      </ZnModal>
    </div>
  );
};

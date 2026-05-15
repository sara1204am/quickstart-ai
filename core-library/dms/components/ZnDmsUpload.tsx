"use client";

import React, { useCallback, useState } from "react";
import { Upload, FilePlus, X } from "lucide-react";
import { cn } from "@/core/utils/cn";
import { ZnText } from "@/core/ui";

interface ZnDmsUploadProps {
  onUpload: (files: File[]) => void;
  maxSize?: number;
  allowedExtensions?: string[];
  className?: string;
}

export const ZnDmsUpload: React.FC<ZnDmsUploadProps> = ({
  onUpload,
  maxSize,
  allowedExtensions,
  className,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(Array.from(e.dataTransfer.files));
    }
  }, [onUpload]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(Array.from(e.target.files));
    }
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      className={cn(
        "relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 flex flex-col items-center justify-center gap-4 group",
        isDragging 
          ? "border-primary bg-primary/5 scale-[1.01]" 
          : "border-muted-foreground/20 hover:border-primary/50 hover:bg-muted/30",
        className
      )}
    >
      <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
        <Upload className="h-6 w-6" />
      </div>
      
      <div className="text-center space-y-1">
        <ZnText variant="body" weight="medium">
          Haz clic o arrastra archivos aquí
        </ZnText>
        <ZnText variant="tiny" className="text-muted-foreground">
          {allowedExtensions ? `Permitidos: ${allowedExtensions.join(", ")}` : "Todos los archivos permitidos"}
          {maxSize && ` (Máx. ${maxSize / (1024 * 1024)}MB)`}
        </ZnText>
      </div>

      <input
        type="file"
        multiple
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleFileInput}
      />
    </div>
  );
};

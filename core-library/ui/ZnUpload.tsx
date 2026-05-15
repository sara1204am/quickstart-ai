"use client";

import React, { useRef } from "react";
import { Upload, X, FileText, Image as ImageIcon, File } from "lucide-react";
import { ZnText } from "./ZnText";
import { cn } from "../utils/cn";

interface ZnUploadProps {
  label?: string;
  value?: File | File[] | null;
  onChange: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
  maxSize?: number; // in MB
  error?: string;
  className?: string;
}

export const ZnUpload: React.FC<ZnUploadProps> = ({
  label,
  value,
  onChange,
  multiple = false,
  accept,
  maxSize,
  error,
  className,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onChange(files);
    }
  };

  const removeFile = (index: number) => {
    if (Array.isArray(value)) {
      const newList = [...value];
      newList.splice(index, 1);
      onChange(newList);
    } else {
      onChange([]);
    }
  };

  const filesToDisplay = Array.isArray(value) ? value : value ? [value] : [];

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <ZnText variant="small" weight="medium" className="text-foreground">
          {label}
        </ZnText>
      )}

      <div
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 transition-all cursor-pointer",
          "hover:border-primary hover:bg-primary/5",
          error ? "border-destructive bg-destructive/5" : "border-muted-foreground/20 bg-background"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          multiple={multiple}
          accept={accept}
          onChange={handleFileChange}
        />
        
        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <Upload className="h-6 w-6" />
        </div>

        <div className="text-center">
          <ZnText variant="body" weight="medium">
            Haga clic para cargar o arrastre y suelte
          </ZnText>
          <ZnText variant="tiny" className="text-muted-foreground">
            {accept ? accept : "Cualquier archivo"} {maxSize ? `(Max. ${maxSize}MB)` : ""}
          </ZnText>
        </div>
      </div>

      {filesToDisplay.length > 0 && (
        <div className="space-y-2 mt-4">
          {filesToDisplay.map((file, idx) => (
            <div 
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between p-3 rounded-lg border bg-muted/30"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <div className="flex flex-col">
                  <ZnText variant="small" weight="medium" className="truncate max-w-[200px]">
                    {file.name}
                  </ZnText>
                  <ZnText variant="tiny" className="text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </ZnText>
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); removeFile(idx); }}
                className="p-1 hover:bg-destructive/10 rounded-full text-destructive transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <ZnText variant="tiny" className="text-destructive mt-1">
          {error}
        </ZnText>
      )}
    </div>
  );
};

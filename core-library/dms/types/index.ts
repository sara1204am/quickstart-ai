export interface ZnDmsFile {
  id: string;
  name: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  fileMime: string;
  extension: string;
  url?: string;
  model: string;
  modelId: string;
  categoryCt?: string;
  groupId?: string;
  description?: string;
  createdAt: string | Date;
  uploadedAt: string | Date;
  userId?: string;
}

export interface ZnDmsConfig {
  title?: string;
  model: string;
  modelId: string;
  categoryCt?: string;
  allowUpload?: boolean;
  allowDelete?: boolean;
  allowDownload?: boolean;
  allowEdit?: boolean;
  maxFileSize?: number; // In bytes
  allowedExtensions?: string[];
  className?: string;
}

export interface ZnDmsActionHandlers {
  onUpload?: (files: File[], metadata?: { name: string; description?: string; categoryCt?: string }) => void | Promise<void>;
  onDelete?: (file: ZnDmsFile) => void | Promise<void>;
  onDownload?: (file: ZnDmsFile) => void | Promise<void>;
  onEdit?: (file: ZnDmsFile) => void | Promise<void>;
  onUpdate?: (file: ZnDmsFile, metadata: { name: string; description?: string; categoryCt?: string }, newFile?: File) => void | Promise<void>;
  onRefresh?: () => void;
}

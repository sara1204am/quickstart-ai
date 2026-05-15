export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const getFileIcon = (extension: string): string => {
  const ext = extension.toLowerCase().replace(".", "");
  const map: Record<string, string> = {
    pdf: "file-text",
    doc: "file",
    docx: "file",
    xls: "table",
    xlsx: "table",
    ppt: "presentation",
    pptx: "presentation",
    jpg: "image",
    jpeg: "image",
    png: "image",
    gif: "image",
    zip: "archive",
    rar: "archive",
    txt: "file-text",
  };
  return map[ext] || "file";
};

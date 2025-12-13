// API Configuration
// Environment variable'dan API URL'ini al, yoksa default olarak localhost kullan
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

// Photo URL helper
export const getPhotoUrl = (filePath: string): string => {
  if (!filePath) return '';
  if (/^https?:\/\//.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};


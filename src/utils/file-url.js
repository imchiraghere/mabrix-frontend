import { API_URL } from "@/utils/const";

export const resolveFileUrl = (value) => {
  if (!value || typeof value !== "string") return "";
  if (/^(https?:|blob:|data:)/i.test(value) || value.startsWith("/")) return value;
  return `${API_URL}/file/file-content?file_url=${encodeURIComponent(value)}`;
};

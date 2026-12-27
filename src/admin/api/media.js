import axiosInstance from "./index";

export const getMediaConfig = () => axiosInstance.get("/media/config");

export const saveStorageConfig = (data) => axiosInstance.put("/media/storage", data);

export const testStorageConfig = (data) => axiosInstance.post("/media/storage/test", data);

export const deleteStorageConfig = () => axiosInstance.delete("/media/storage");

export const getMediaFiles = (params = {}) => axiosInstance.get("/media", { params });

export const uploadMediaFiles = (files, { folder = "/mabrix-media", alt_text = "", description = "", onUploadProgress } = {}) => {
  const formData = new FormData();
  const list = Array.isArray(files) ? files : [files];
  list.forEach((file) => formData.append("files", file));
  formData.append("folder", folder);
  if (alt_text) formData.append("alt_text", alt_text);
  if (description) formData.append("description", description);

  return axiosInstance.post("/media/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
};

export const updateMediaFile = ({ id, ...data }) => axiosInstance.put(`/media/${id}`, data);

export const deleteMediaFile = (id) => axiosInstance.delete(`/media/${id}`);

export const formatFileSize = (bytes) => {
  const num = Number(bytes || 0);
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  if (num < 1024 * 1024 * 1024) return `${(num / (1024 * 1024)).toFixed(1)} MB`;
  return `${(num / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

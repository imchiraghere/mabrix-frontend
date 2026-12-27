import axiosInstance from "./index";

export const uploadFile = (payload) => {
  const { file, acceptedFormat, onUploadProgress } = payload;
  const formData = new FormData();
  formData.append("file", file);
  if (acceptedFormat) {
    formData.append("file_type", acceptedFormat);
  }

  return axiosInstance.post("/file/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
};

export const getFileUrl = async (params) => {
  return axiosInstance.get("/file/file-url", { params });
};

export const getFileContent = async (params) => {
  return axiosInstance.get("/file/file-content", { params });
};

export const getMediaConfig = () => axiosInstance.get("/file/config");

export const createMediaProcess = ({ file, mode }) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("mode", mode);

  return axiosInstance.post("/file/process", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getMediaProcess = (id) => axiosInstance.get(`/file/process/${id}`);

export const getMediaProcessPreview = (id) =>
  axiosInstance.get(`/file/process/${id}/preview`, { responseType: "blob" });

export const uploadMediaProcess = ({ id, onUploadProgress }) =>
  axiosInstance.post(`/file/process/${id}/upload`, {}, { onUploadProgress });

export const cancelMediaProcess = (id) => axiosInstance.delete(`/file/process/${id}`);

const utilsApi = {
  uploadFile,
  getFileUrl,
  getFileContent,
  getMediaConfig,
  createMediaProcess,
  getMediaProcess,
  getMediaProcessPreview,
  uploadMediaProcess,
  cancelMediaProcess,
};

export default utilsApi;


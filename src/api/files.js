import axiosInstance from "./index";

// params: file_url, download ("true" for an attachment), filename
export const getFileSignedUrl = (params) => axiosInstance.get("/file/file-url", { params });

import axiosInstance from "./index";

export const getSchemes = (params) => axiosInstance.get("/public/schemes", { params: { limit: "all", ...params } });
export const getScheme = (slug_url) => axiosInstance.get(`/public/schemes/${encodeURIComponent(slug_url)}`);

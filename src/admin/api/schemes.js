import axiosInstance from "./index";

export const getSchemes = (params) => axiosInstance.get("/schemes", { params: { limit: "all", ...params } });

export const getScheme = (id) => axiosInstance.get(`/schemes/${id}`);

export const createScheme = (data) => axiosInstance.post("/schemes", data);

export const updateScheme = ({ id, ...data }) => axiosInstance.put(`/schemes/${id}`, data);

export const deleteScheme = (id) => axiosInstance.delete(`/schemes/${id}`);

// Replaces the whole ordered list in one transaction (used by the bulk editing screens)
export const bulkSaveSchemes = (items) => axiosInstance.put("/schemes/bulk", { items });

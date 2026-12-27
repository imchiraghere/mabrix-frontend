import axiosInstance from "./index";

// media_type: "photo" | "video"
export const getMoments = (params) => axiosInstance.get("/capturing-moments", { params: { limit: "all", ...params } });

export const getMoment = (id) => axiosInstance.get(`/capturing-moments/${id}`);

export const createMoment = (data) => axiosInstance.post("/capturing-moments", data);

export const updateMoment = ({ id, ...data }) => axiosInstance.put(`/capturing-moments/${id}`, data);

export const deleteMoment = (id) => axiosInstance.delete(`/capturing-moments/${id}`);

// Replaces all photos (or all videos) in one transaction
export const bulkSaveMoments = ({ media_type, items }) => axiosInstance.put(`/capturing-moments/bulk/${media_type}`, { items });

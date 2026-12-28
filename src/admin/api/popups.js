import axiosInstance from "./index";

export const getPopups = (params) =>
  axiosInstance.get("/popups", { params: { limit: "all", ...params } });

export const getPopup = (id) => axiosInstance.get(`/popups/${id}`);

export const createPopup = (data) => axiosInstance.post("/popups", data);

export const updatePopup = ({ id, ...data }) =>
  axiosInstance.put(`/popups/${id}`, data);

export const deletePopup = (id) => axiosInstance.delete(`/popups/${id}`);

export const bulkSavePopups = (items) =>
  axiosInstance.put("/popups/bulk", { items });

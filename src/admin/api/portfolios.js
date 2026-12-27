import axiosInstance from "./index";

export const getPortfolios = (params) => axiosInstance.get("/portfolios", { params: { limit: "all", ...params } });

export const getPortfolio = (id) => axiosInstance.get(`/portfolios/${id}`);

export const createPortfolio = (data) => axiosInstance.post("/portfolios", data);

export const updatePortfolio = ({ id, ...data }) => axiosInstance.put(`/portfolios/${id}`, data);

export const deletePortfolio = (id) => axiosInstance.delete(`/portfolios/${id}`);

// Replaces the whole ordered list in one transaction (used by the bulk editing screens)
export const bulkSavePortfolios = (items) => axiosInstance.put("/portfolios/bulk", { items });

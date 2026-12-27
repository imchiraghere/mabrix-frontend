import axiosInstance from "./index";

export const getProducts = (params) => axiosInstance.get("/products", { params: { limit: "all", ...params } });

export const getProduct = (id) => axiosInstance.get(`/products/${id}`);

export const createProduct = (data) => axiosInstance.post("/products", data);

export const updateProduct = ({ id, ...data }) => axiosInstance.put(`/products/${id}`, data);

export const deleteProduct = (id) => axiosInstance.delete(`/products/${id}`);

// Replaces the whole ordered list in one transaction (used by the bulk editing screens)
export const bulkSaveProducts = (items) => axiosInstance.put("/products/bulk", { items });

import axiosInstance from "./index";

export const getProducts = (params) => axiosInstance.get("/public/products", { params: { limit: "all", ...params } });
export const getProduct = (slug_url) => axiosInstance.get(`/public/products/${encodeURIComponent(slug_url)}`);

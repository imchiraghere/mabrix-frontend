import axiosInstance from "./index";

export const getPage = (page_key) => axiosInstance.get(`/public/pages/${page_key}`);

export const getCustomPage = (slug) => axiosInstance.get(`/public/custom-pages/${slug}`);

import axiosInstance from "./index";

export const getBlogs = (params) => axiosInstance.get("/public/blogs", { params: { limit: "all", ...params } });
export const getBlog = (slug_url) => axiosInstance.get(`/public/blogs/${encodeURIComponent(slug_url)}`);

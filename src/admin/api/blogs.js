import axiosInstance from "./index";

export const getBlogs = (params) => axiosInstance.get("/blogs", { params: { limit: "all", ...params } });

export const getBlog = (id) => axiosInstance.get(`/blogs/${id}`);

export const createBlog = (data) => axiosInstance.post("/blogs", data);

export const updateBlog = ({ id, ...data }) => axiosInstance.put(`/blogs/${id}`, data);

export const deleteBlog = (id) => axiosInstance.delete(`/blogs/${id}`);

// Replaces the whole ordered list in one transaction (used by the bulk editing screens)
export const bulkSaveBlogs = (items) => axiosInstance.put("/blogs/bulk", { items });

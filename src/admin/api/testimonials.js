import axiosInstance from "./index";

export const getTestimonials = (params) => axiosInstance.get("/testimonials", { params: { limit: "all", ...params } });

export const getTestimonial = (id) => axiosInstance.get(`/testimonials/${id}`);

export const createTestimonial = (data) => axiosInstance.post("/testimonials", data);

export const updateTestimonial = ({ id, ...data }) => axiosInstance.put(`/testimonials/${id}`, data);

export const deleteTestimonial = (id) => axiosInstance.delete(`/testimonials/${id}`);

// Replaces the whole ordered list in one transaction (used by the bulk editing screens)
export const bulkSaveTestimonials = (items) => axiosInstance.put("/testimonials/bulk", { items });

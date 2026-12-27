import axiosInstance from "./index";

export const getTestimonials = (params) => axiosInstance.get("/public/testimonials", { params: { limit: "all", ...params } });


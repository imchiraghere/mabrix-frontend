import axiosInstance from "./index";

// Links of every page and published product, scheme and blog.
export const getSitemap = () => axiosInstance.get("/public/sitemap");

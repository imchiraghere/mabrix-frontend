import axiosInstance from "./index";

// page_key: home | about | contact | blogs | products | schemes | portfolios | testimonials | capturing_moments | privacy-policy | terms-services
export const getPage = (page_key) => axiosInstance.get(`/pages/${page_key}`);

export const updatePage = ({ page_key, ...data }) => axiosInstance.put(`/pages/${page_key}`, data);

export const updatePageSection = ({ page_key, section, data }) => axiosInstance.put(`/pages/${page_key}/${section}`, data);

export const getCustomPages = () => axiosInstance.get("/custom-pages");

export const getTrashedCustomPages = () => axiosInstance.get("/custom-pages-trash");

export const saveCustomPage = ({ slug, ...data }) => axiosInstance.put(`/custom-pages/${slug}`, data);

export const restoreCustomPage = (slug) => axiosInstance.post(`/custom-pages/${slug}/restore`);

export const deleteCustomPage = (slug, { permanent = false } = {}) =>
  axiosInstance.delete(`/custom-pages/${slug}`, {
    params: permanent ? { permanent: "true" } : undefined,
  });

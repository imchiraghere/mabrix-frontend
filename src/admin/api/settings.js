import axiosInstance from "./index";

export const getSettings = () => axiosInstance.get("/settings");

export const updateSettings = (data) => axiosInstance.put("/settings", data);

export const updateSettingsSection = ({ section, data }) => axiosInstance.put(`/settings/${section}`, data);

import axiosInstance from "./index";

export const getSettings = () => axiosInstance.get("/public/settings");

import axiosInstance from "./index";

export const login = (data) => axiosInstance.post("/auth/login", data);

export const getProfile = () => axiosInstance.get("/auth/profile");

export const updateProfile = (data) => axiosInstance.put("/auth/profile", data);

export const changePassword = (data) => axiosInstance.post("/auth/change-password", data);

import axiosInstance from "./index";

// media_type: "photo" | "video"
export const getMoments = (params) => axiosInstance.get("/public/capturing-moments", { params: { limit: "all", ...params } });

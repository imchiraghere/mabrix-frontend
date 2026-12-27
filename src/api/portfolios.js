import axiosInstance from "./index";

export const getPortfolios = (params) => axiosInstance.get("/public/portfolios", { params: { limit: "all", ...params } });


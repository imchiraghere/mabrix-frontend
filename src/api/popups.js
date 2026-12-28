import axiosInstance from "./index";

export const getPublicPopups = (params = {}) =>
  axiosInstance
    .get("/public/popups", { params })
    .then((res) => res.data)
    .catch(() => ({ rows: [], count: 0 }));

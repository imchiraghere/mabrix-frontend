import axios from "axios";
import { API_BASE_URL, API_PREFIX, STORAGE_KEYS } from "../utils/constant";

const axiosInstance = axios.create({
  baseURL: `${API_BASE_URL}${API_PREFIX}`,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // ignore
  }
  return config;
});

const PUBLIC_AUTH_PATHS = ["/auth/login"];

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const requestUrl = error?.config?.url || "";
    const isPublicAuthCall = PUBLIC_AUTH_PATHS.some((path) => requestUrl.includes(path));
    if (status === 401 && !isPublicAuthCall) {
      try {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
      } catch {
        // ignore
      }
      if (typeof window !== "undefined" && window.location && !window.location.pathname.startsWith("/admin/login")) {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;

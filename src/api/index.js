import axios from "axios";
import { API_URL } from "../utils/const";

const baseURL =
  typeof window === "undefined" && process.env.INTERNAL_API_URL
    ? process.env.INTERNAL_API_URL
    : API_URL;

const axiosInstance = axios.create({
  baseURL,
});

export default axiosInstance;

import axios from "axios";

const AxiosInstance = axios.create({
  baseURL: process.env.BACKEND_BASE_URL || "http://localhost:8080",
  withCredentials: true,
});

AxiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalReq = error.config;

    if (error.response?.status !== 401 || originalReq.retry || originalReq.url === '/auth/refresh')
      return Promise.reject(error);

    return AxiosInstance.post("/auth/refresh")
      .then(() => {
        originalReq.retry = true;
        return AxiosInstance(originalReq);
      })
      .catch((refreshError) => {
        window.location.href = "/auth";
        return Promise.reject(refreshError);
      });
  },
);

export const api = AxiosInstance;

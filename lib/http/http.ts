import axios, { AxiosError, AxiosInstance } from "axios";
import toast from "react-hot-toast";
import { ENV } from "@/lib/constants/env.constants";
import type { ApiError, ApiResponse } from "./http.types";
import { tokenService } from "./token-service";

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = tokenService.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    if (ENV.IS_DEV)
      console.log(`[HTTP] ${config.method?.toUpperCase()} → ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (res) => res,
  (error: AxiosError<ApiError>) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || "Unexpected error";

    if (status === 401) toast.error("Unauthorized");
    else if (status === 403) toast.error("Forbidden");
    else if (status === 404) toast.error("Not found");
    else if (status && status >= 500) toast.error("Server error");
    else toast.error(message);

    return Promise.reject(error);
  }
);

// Typed handler
async function handleRequest<T>(promise: Promise<{ data: ApiResponse<T> }>): Promise<T> {
  try {
    const res = await promise;
    return res.data.data ?? (res.data as any);
  } catch (err) {
    const error = err as AxiosError<ApiError>;
    throw {
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
    } as ApiError;
  }
}

// Define a new interface extending AxiosInstance for strong typing
interface TypedHttp extends AxiosInstance {
  get<T>(url: string, config?: any): Promise<T>;
  post<T>(url: string, data?: any, config?: any): Promise<T>;
  put<T>(url: string, data?: any, config?: any): Promise<T>;
  patch<T>(url: string, data?: any, config?: any): Promise<T>;
  delete<T>(url: string, config?: any): Promise<T>;
}

// Implement typed axios instance
const http = axiosInstance as TypedHttp;

http.get = async function <T>(url: string, config?: any): Promise<T> {
  return handleRequest<T>(axiosInstance.get(url, config));
};
http.post = async function <T>(url: string, data?: any, config?: any): Promise<T> {
  return handleRequest<T>(axiosInstance.post(url, data, config));
};
http.put = async function <T>(url: string, data?: any, config?: any): Promise<T> {
  return handleRequest<T>(axiosInstance.put(url, data, config));
};
http.patch = async function <T>(url: string, data?: any, config?: any): Promise<T> {
  return handleRequest<T>(axiosInstance.patch(url, data, config));
};
http.delete = async function <T>(url: string, config?: any): Promise<T> {
  return handleRequest<T>(axiosInstance.delete(url, config));
};

export { http };

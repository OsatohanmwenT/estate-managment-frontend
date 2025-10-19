import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { APP_CONFIG } from "~/config";
import { refreshAccessToken } from "~/lib/auth/tokenRefresh";
import { TokenStorage } from "~/lib/auth/tokenStorage";

export const createAxiosInstance = (
  clientUrl: string,
  headers?: Record<string, string>
) => {
  const instance = axios.create({
    timeout: 120000,
    baseURL: `${APP_CONFIG.API_URL}/${clientUrl}`,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  });

  // Request interceptor - Add access token to requests
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const accessToken = TokenStorage.getAccessToken();

      if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor - Handle 401 errors and refresh token
  instance.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const newAccessToken = await refreshAccessToken();

          if (newAccessToken && originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            return instance(originalRequest);
          }
        } catch (refreshError) {
          TokenStorage.clearAll();
          if (typeof window !== "undefined") {
            window.location.href = "/sign-in";
          }
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

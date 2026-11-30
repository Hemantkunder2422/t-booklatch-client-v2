import axios, { AxiosError, AxiosRequestConfig } from "axios";
import type { ApiError } from "@/types/api";

type NestErrorBody = {
  statusCode?: number;
  message?: string | string[];
  error?: string;
};

type RetryConfig = AxiosRequestConfig & { _retry?: boolean };

export const api = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
  timeout: 30_000,
});

// Auth calls whose 401 means "wrong credentials / session over", never "refresh and retry"
const NO_REFRESH = ["/auth/signal", "/auth/refresh", "/auth/signout"];

let refreshing: Promise<unknown> | null = null;

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError<NestErrorBody>) => {
    const original = error.config as RetryConfig | undefined;
    const canRefresh =
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !NO_REFRESH.some((u) => original.url?.startsWith(u));

    if (canRefresh) {
      original._retry = true;
      try {
        //many requests can 401 at once;they all wait on one refresh call
        refreshing ??= api
          .post("/auth/refresh")
          .finally(() => (refreshing = null));
        await refreshing;
        return api(original);
      } catch {
        if (
          typeof window !== "undefined" &&
          !location.pathname.startsWith("/login")
        )
          location.assign(
            `/login?next=${encodeURIComponent(location.pathname + location.search)}`,
          );
      }
    }
    return Promise.reject(toApiError(error));
  },
);

const toApiError = (error: AxiosError<NestErrorBody>): ApiError => {
  const msg = error.response?.data?.message;
  const messages = Array.isArray(msg) ? msg : msg ? [msg] : [];
  return {
    status: error.response?.status ?? null,
    message:
      messages[0] ?? error.message ?? "Something wemt wrong. Please try again",
    messages,
  };
};

// Helpers that return response.data directly

export const http = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    api.get<T>(url, config).then((r) => r.data),
  post: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    api.post<T>(url, body, config).then((r) => r.data),
  put: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    api.put<T>(url, body, config).then((r) => r.data),
  patch: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    api.patch<T>(url, body, config).then((r) => r.data),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    api.delete<T>(url, config).then((r) => r.data),
};

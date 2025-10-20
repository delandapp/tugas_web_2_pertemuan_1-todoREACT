const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") ?? "http://localhost:8000";

const API_PREFIX =
  import.meta.env.VITE_API_PREFIX?.replace(/^\/?/, "/") ?? "/api/v1";

const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT ?? 10000);

export const env = {
  apiBaseUrl: API_BASE_URL,
  apiPrefix: API_PREFIX,
  apiTimeout: API_TIMEOUT,
} as const;

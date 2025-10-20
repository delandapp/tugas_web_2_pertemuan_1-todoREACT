import axios from "axios";

import { env } from "@/config/env";
import { ApiError, toApiError } from "@/api/errors";

export const apiClient = axios.create({
  baseURL: `${env.apiBaseUrl}${env.apiPrefix}`,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: env.apiTimeout,
  withCredentials: false,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.isAxiosError) {
      throw toApiError(error);
    }

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError({
      status: 0,
      message: "Terjadi kesalahan tidak diketahui.",
    });
  },
);

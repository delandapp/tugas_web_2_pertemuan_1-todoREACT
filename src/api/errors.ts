import type { AxiosError } from "axios";

export interface ApiErrorPayload {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
  data?: unknown;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly errors?: Record<string, string[]>;
  public readonly data?: unknown;

  constructor({ status, message, errors, data }: ApiErrorPayload) {
    super(message);
    this.status = status;
    this.errors = errors;
    this.data = data;
  }
}

export const toApiError = (error: AxiosError): ApiError => {
  const status = error.response?.status ?? 0;
  const data = (error.response?.data ?? {}) as Record<string, any>;
  const message: string =
    data?.message ??
    error.message ??
    "Terjadi kesalahan saat menghubungi server.";

  const errors = (data?.errors ?? undefined) as Record<string, string[]>;

  return new ApiError({
    status,
    message,
    errors,
    data,
  });
};

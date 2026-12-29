import type { ApiErrorResponse, ApiSuccessResponse } from "@/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
export const AUTH_TOKEN_KEY = "brandora_auth_token";

export class ApiClientError extends Error {
  code: string;
  status: number;
  details?: unknown;

  constructor(message: string, code: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export function getStoredToken(): string | null {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiSuccessResponse<T>> {
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const token = getStoredToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const payload = (await response.json().catch(() => null)) as
    | ApiSuccessResponse<T>
    | ApiErrorResponse
    | null;

  if (!response.ok || !payload || !payload.success) {
    const err = payload && !payload.success ? payload.error : null;
    throw new ApiClientError(
      err?.message || `Request failed with status ${response.status}`,
      err?.code || "REQUEST_FAILED",
      response.status,
      err?.details
    );
  }

  return payload;
}

export interface HealthResponse {
  service: string;
  status: string;
  environment: string;
  timestamp: string;
  integrations: {
    database: "mysql";
    mysqlConfigured: boolean;
    mysqlConnected: boolean;
    jwtConfigured: boolean;
    geminiConfigured: boolean;
    geminiModel: string;
  };
}

export async function fetchServerHealth(): Promise<HealthResponse | null> {
  try {
    const res = await apiRequest<HealthResponse>("/health");
    return res.data;
  } catch {
    return null;
  }
}

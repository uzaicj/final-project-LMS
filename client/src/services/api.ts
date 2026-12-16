
import type { ApiOptions } from "../types/api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export class Api {
  private _baseUrl: string;
  private _headers: HeadersInit;

  constructor(options: ApiOptions) {
    this._baseUrl = options.baseUrl;
    this._headers = options.headers ?? {};
  }

  private getHeaders(requestHeaders?: HeadersInit): Headers {
    const headers = new Headers(this._headers);
    const additionalHeaders = new Headers(requestHeaders);

    additionalHeaders.forEach((value, key) => {
      headers.set(key, value);
    });

    const token = localStorage.getItem("jwt");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  }

  async request<T>(
    path: string,
    options: RequestInit = {},
  ): Promise<T> {
    const response = await fetch(`${this._baseUrl}${path}`, {
      ...options,
      headers: this.getHeaders(options.headers),
    });

    if (response.status === 204) {
      return undefined as T;
    }

    const data: unknown = await response.json();

    if (!response.ok) {
      const message =
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
          ? data.message
          : `Error en la solicitud: ${response.status}`;

      throw new ApiError(message, response.status);
    }

    return data as T;
  }
}

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const api = new Api({
  baseUrl: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

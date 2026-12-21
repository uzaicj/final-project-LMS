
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
    let response: Response;

    try {
      response = await fetch(`${this._baseUrl}${path}`, {
        ...options,
        headers: this.getHeaders(options.headers),
      });
    } catch {
      throw new ApiError(
        "No pudimos conectar con el servidor. Comprueba tu conexión e inténtalo nuevamente.",
        0,
      );
    }

    if (response.status === 204) {
      return undefined as T;
    }

    let data: unknown;

    try {
      data = await response.json();
    } catch {
      throw new ApiError(
        "El servidor devolvió una respuesta que no pudimos procesar.",
        response.status,
      );
    }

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

const API_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV
    ? "http://localhost:3001"
    : "https://english-lms-api.vercel.app");

const api = new Api({
  baseUrl: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

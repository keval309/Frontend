import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { getToken } from "@/lib/auth";

/* =======================================================
   ENV CONFIG
======================================================= */

const API_BASE_URL =
  (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_API_URL) ||
  "http://localhost:8080";

/* =======================================================
   AXIOS INSTANCE
======================================================= */

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

/* =======================================================
   API CONFIG
======================================================= */

const apiConfig = (isMultipart = false): AxiosRequestConfig => {
  const token = getToken();

  if (token) {
    return {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": isMultipart
          ? "multipart/form-data"
          : "application/json",
      },
    };
  }

  return {
    withCredentials: true,
  };
};

/* =======================================================
   NAVIGATION HANDLER (For 401 redirect)
======================================================= */

export type NavigateFn = (path: string) => void;

let navigateRef: NavigateFn | null = null;

export const setNavigate = (navigateInstance: NavigateFn): void => {
  navigateRef = navigateInstance;
};

/* =======================================================
   RESPONSE INTERCEPTOR
======================================================= */

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<{ error?: { code?: number; status?: number; errorDescription?: string }; message?: string }>) => {
    const token = getToken();

    if (error.response?.status === 401) {
      navigateRef?.("/login");
    }

    if (
      error.response?.data?.error?.code === 102 &&
      error.response?.data?.error?.status === 400 &&
      error.response?.data?.message === "Bad request"
    ) {
      const description =
        error.response.data.error?.errorDescription ?? "";

      const fullMessage = description
        .split(",")
        .map((msg: string) => msg.trim())
        .filter(Boolean)[0];

      if (error.response?.data) {
        error.response.data.message =
          fullMessage ||
          description ||
          error.response.data.message;
      }
    }

    return Promise.reject(error);
  }
);

/* =======================================================
   GENERIC API METHODS
======================================================= */

/* -------------------- GET -------------------- */

export const getApi = <T>(
  url: string,
  params?: Record<string, unknown>
): Promise<AxiosResponse<T>> => {
  return api.get<T>(url, {
    params,
    ...apiConfig(),
  });
};

/* -------------------- POST -------------------- */

export const postApi = <T, D = unknown>(
  url: string,
  data?: D,
  isMultipart?: boolean
): Promise<AxiosResponse<T>> => {
  return api.post<T>(url, data, apiConfig(isMultipart));
};

/* -------------------- PUT -------------------- */

export const putApi = <T, D = unknown>(
  url: string,
  data: D,
  isMultipart?: boolean
): Promise<AxiosResponse<T>> => {
  return api.put<T>(url, data, apiConfig(isMultipart));
};

/* -------------------- DELETE -------------------- */

export const deleteApi = <T>(url: string): Promise<AxiosResponse<T>> => {
  return api.delete<T>(url, apiConfig());
};

/* -------------------- DELETE WITH BODY -------------------- */

export const deleteApiWithData = <T, D = unknown>(
  url: string,
  data?: D
): Promise<AxiosResponse<T>> => {
  return api.delete<T>(url, {
    data,
    ...apiConfig(),
  });
};

/* -------------------- PUT NO HEADER -------------------- */

export const putApiNoHeader = <T, D = unknown>(
  url: string,
  data: D
): Promise<AxiosResponse<T>> => {
  const token = getToken();

  if (!token) {
    return Promise.reject(new Error("No access token available"));
  }

  return api.put<T>(url, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

/* =======================================================
   FILE DOWNLOAD APIs
======================================================= */

/* -------------------- EXCEL -------------------- */

export const getApiExcel = (
  url: string,
  params?: Record<string, unknown>
): Promise<AxiosResponse<ArrayBuffer>> => {
  return api.get(url, {
    params,
    responseType: "arraybuffer",
    ...apiConfig(),
  });
};

/* -------------------- PDF -------------------- */

export const getApiPDF = (
  url: string,
  params?: Record<string, unknown>
): Promise<AxiosResponse<Blob>> => {
  return api.get(url, {
    params,
    responseType: "blob",
    ...apiConfig(),
  });
};

/* -------------------- CSV -------------------- */

export const getApiCSV = (
  url: string,
  params?: Record<string, unknown>
): Promise<AxiosResponse<ArrayBuffer>> => {
  return api.get(url, {
    params,
    responseType: "arraybuffer",
    ...apiConfig(),
  });
};

/* =======================================================
   LEGACY / CONVENIENCE
======================================================= */

export { API_BASE_URL };

/** Minimal fetch-like helper; returns response data. Prefer getApi/postApi/putApi/deleteApi. */
export async function request<T>(
  path: string,
  config: RequestInit & { params?: Record<string, string> } = {}
): Promise<T> {
  const { params, method = "GET", body } = config;
  if (method === "GET") {
    const res = await getApi<T>(path, params as Record<string, unknown>);
    return res.data;
  }
  if (method === "POST") {
    const res = await postApi<T>(path, body ? JSON.parse(body as string) : undefined);
    return res.data;
  }
  if (method === "PUT") {
    const res = await putApi<T>(path, body ? JSON.parse(body as string) : undefined);
    return res.data;
  }
  if (method === "DELETE") {
    const res = await deleteApi<T>(path);
    return res.data;
  }
  const res = await getApi<T>(path, params as Record<string, unknown>);
  return res.data;
}

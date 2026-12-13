import axios from "axios";

const TOKEN_KEY = "token";

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const saveToken = (token: string): void =>
  localStorage.setItem(TOKEN_KEY, token);

export const removeToken = (): void => localStorage.removeItem(TOKEN_KEY);

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  console.error("Falta la variable de entorno VITE_API_URL");
}

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export type SearchResults<T> = {
  results: T[];
  total: number;
};

export const isAccountSuspended = (error: unknown): boolean =>
  axios.isAxiosError<{ code?: string }>(error) &&
  error.response?.data?.code === "ACCOUNT_SUSPENDED";

export const isNicknameTaken = (error: unknown): boolean =>
  axios.isAxiosError<{ code?: string }>(error) &&
  error.response?.data?.code === "NICKNAME_TAKEN";

export const isUnauthorized = (error: unknown): boolean =>
  axios.isAxiosError(error) && error.response?.status === 401;

export const isServerUnavailable = (error: unknown): boolean =>
  axios.isAxiosError(error) &&
  (error.response === undefined || error.response.status >= 500);

type ErrorResponse = {
  message?: string;
  errors?: { messages: string[] }[];
};

export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (!axios.isAxiosError<ErrorResponse>(error)) return fallback;
  const data = error.response?.data;
  return data?.errors?.[0]?.messages[0] ?? data?.message ?? fallback;
};

export default api;

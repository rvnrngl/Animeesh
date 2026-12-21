import axios from "axios";

import { endSession, getToken } from "@/utils/session";

const BASE_URL =
  import.meta.env.MODE === "production"
    ? import.meta.env.VITE_API_USER_PROD
    : import.meta.env.VITE_API_USER_LOCAL;

export const userService = axios.create({
  baseURL: BASE_URL,
});

userService.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// pages show error.message as it is, so keep it readable
userService.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401) {
    // missing or invalid token: reload as a logged-out visitor
    endSession();
    window.location.reload();
    return Promise.reject(new Error("Please log in again."));
  }
  return Promise.reject(
    new Error("Could not reach the server. Please try again in a minute."),
  );
});

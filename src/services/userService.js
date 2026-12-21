import axios from "axios";

const BASE_URL =
  import.meta.env.MODE === "production"
    ? import.meta.env.VITE_API_USER_PROD
    : import.meta.env.VITE_API_USER_LOCAL;

export const userService = axios.create({
  baseURL: BASE_URL,
});

// pages show error.message as it is, so keep it readable
userService.interceptors.response.use(undefined, () =>
  Promise.reject(
    new Error("Could not reach the server. Please try again in a minute."),
  ),
);

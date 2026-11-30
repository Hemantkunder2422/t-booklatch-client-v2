import "server-only";

const API_URL = process.env.API_URL;
if (!API_URL) throw new Error("API_URL is not set (see .env)");

export const AUTH_COOKIES = ["accessToken", "refreshToken"];

export const backendUrl = (path: string, search = "") => {
  return `${API_URL}/api/v1/${path}${search}`;
};

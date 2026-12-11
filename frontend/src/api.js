import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim() || "http://localhost:8000";
const normalizedApiUrl = /^https?:\/\//i.test(configuredApiUrl)
  ? configuredApiUrl
  : `https://${configuredApiUrl}`;

export const API_BASE_URL = normalizedApiUrl.replace(/\/$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;

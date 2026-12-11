import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim() || "http://localhost:8000";
const hasProtocol = /^https?:\/\//i.test(configuredApiUrl);
const isLocalHost = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredApiUrl);
const apiHost = !hasProtocol && !isLocalHost && !configuredApiUrl.includes(".")
  ? `${configuredApiUrl}.onrender.com`
  : configuredApiUrl;
const normalizedApiUrl = hasProtocol ? apiHost : `https://${apiHost}`;

export const API_BASE_URL = normalizedApiUrl.replace(/\/$/, "");

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;

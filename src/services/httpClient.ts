import axios from 'axios';
import type { AxiosInstance } from 'axios';

// All configuration comes from environment variables (see .env.template).
export const BASE_URL = import.meta.env.VITE_API_URL;

// Main API client. The auth interceptors (Bearer header + refresh on 401)
// are attached to it in src/services/authInterceptors.ts.
const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export default apiClient;

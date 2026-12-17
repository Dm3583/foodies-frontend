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

// Requests that upload a photo (recipe, avatar) can take longer than the
// default timeout: cold start on Render + upload to Cloudinary. If the
// client gave up earlier, the backend would still finish the request.
export const UPLOAD_TIMEOUT = 60_000;

export default apiClient;

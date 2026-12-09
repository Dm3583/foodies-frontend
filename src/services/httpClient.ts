import axios from 'axios';
import type { AxiosInstance } from 'axios';

// All configuration comes from environment variables (see .env.template).
const BASE_URL = import.meta.env.VITE_API_URL;

const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export default apiClient;

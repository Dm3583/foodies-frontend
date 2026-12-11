import { isAxiosError, type InternalAxiosRequestConfig } from 'axios';
import apiClient from './httpClient';
import { AUTH_STORAGE_KEY, useAuthStore } from '../store/authStore';

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

// A 401 from these endpoints means "wrong credentials", not "expired token".
const NO_REFRESH_URLS = ['/auth/login', '/auth/register', '/auth/refresh'];

const getBearer = (token: string) => `Bearer ${token}`;

let isSetUp = false;

/**
 * Wires auth into the app. Call once, before the first render:
 *  - adds `Authorization: Bearer <accessToken>` to every API request;
 *  - on 401 refreshes the token pair once and retries the request;
 *  - keeps the session in sync between browser tabs;
 *  - restores the session from the persisted refresh token.
 */
export function setupAuth() {
  if (isSetUp) return;
  isSetUp = true;

  apiClient.interceptors.request.use((config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken) {
      config.headers.Authorization = getBearer(accessToken);
    }
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (!isAxiosError(error) || error.response?.status !== 401) {
        return Promise.reject(error);
      }

      const original = error.config as RetriableRequestConfig | undefined;
      const { refreshToken, accessToken, refreshTokens } =
        useAuthStore.getState();

      if (
        !original ||
        original._retry ||
        !refreshToken ||
        NO_REFRESH_URLS.some((url) => original.url?.includes(url))
      ) {
        return Promise.reject(error);
      }

      original._retry = true;

      try {
        // If the token was already refreshed while this request was in
        // flight, just retry with the new one instead of rotating again.
        const sentToken = String(original.headers.Authorization ?? '');
        const token =
          accessToken && sentToken !== getBearer(accessToken)
            ? accessToken
            : await refreshTokens();

        original.headers.Authorization = getBearer(token);
        return apiClient(original);
      } catch {
        return Promise.reject(error);
      }
    },
  );

  // Logging in / out in one tab is reflected in the other tabs.
  window.addEventListener('storage', (event) => {
    if (event.key !== null && event.key !== AUTH_STORAGE_KEY) return;

    void useAuthStore.persist.rehydrate()?.then(() => {
      const state = useAuthStore.getState();
      if (!state.refreshToken && state.isLoggedIn) {
        state.clearAuth();
      } else if (state.refreshToken && !state.isLoggedIn) {
        void state.restoreSession();
      }
    });
  });

  void useAuthStore.getState().restoreSession();
}

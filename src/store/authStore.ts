import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  fetchCurrentUser,
  loginRequest,
  logoutRequest,
  refreshRequest,
  registerRequest,
} from '../services/authApi';
import { getErrorStatus } from '../services/getErrorMessage';
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from '../types/auth';
import type { User } from '../types/user';

export const AUTH_STORAGE_KEY = 'foodies-auth';

/*
 * Token storage strategy (see the backend: tokens come in the JSON body,
 * the refresh token is sent back in the body and rotated on every refresh):
 *   - accessToken  → memory only (never persisted). Short-lived (15 min),
 *                    restored after a page reload via the refresh token.
 *   - refreshToken → localStorage (persisted), the only thing needed to
 *                    restore the session after a reload / in a new tab.
 *   - user         → memory, always loaded fresh from GET /auth/me.
 */
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoggedIn: boolean;
  /** True while the session is being restored on app start. */
  isAuthChecking: boolean;
}

interface AuthActions {
  register: (payload: RegisterPayload) => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  /** Rotates the token pair; concurrent calls share one request. */
  refreshTokens: () => Promise<string>;
  /** Restores the session from the persisted refresh token. */
  restoreSession: () => Promise<void>;
  setUser: (user: User) => void;
  clearAuth: () => void;
}

type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoggedIn: false,
  isAuthChecking: false,
};

// Shared in-flight promises (single-flight). The backend rotates refresh
// tokens strictly: if two requests sent the same refresh token, the second
// one would get 401 and log the user out. So all callers await one request.
let refreshPromise: Promise<string> | null = null;
let restorePromise: Promise<void> | null = null;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => {
      const startSession = ({
        accessToken,
        refreshToken,
        user,
      }: AuthResponse) =>
        set({ accessToken, refreshToken, user, isLoggedIn: true });

      const doRefresh = async (allowRetry = true): Promise<string> => {
        const sentToken = get().refreshToken;
        if (!sentToken) {
          get().clearAuth();
          throw new Error('No refresh token');
        }

        try {
          const tokens = await refreshRequest(sentToken);
          set(tokens);
          return tokens.accessToken;
        } catch (error) {
          if (getErrorStatus(error) !== 401) {
            // Network error / 429 / 5xx: keep the session, it may recover.
            throw error;
          }
          // Another tab may have rotated the token meanwhile: pick up the
          // latest value from localStorage and try once more with it.
          await useAuthStore.persist.rehydrate();
          const latestToken = get().refreshToken;
          if (allowRetry && latestToken && latestToken !== sentToken) {
            return doRefresh(false);
          }
          // The refresh token is invalid or expired: the session is over.
          get().clearAuth();
          throw error;
        }
      };

      return {
        ...initialState,

        register: async (payload) => {
          startSession(await registerRequest(payload));
        },

        login: async (payload) => {
          startSession(await loginRequest(payload));
        },

        logout: async () => {
          try {
            if (get().refreshToken) await logoutRequest();
          } catch {
            // Even if the request fails, the user is logged out locally.
          } finally {
            get().clearAuth();
          }
        },

        refreshTokens: () => {
          refreshPromise ??= doRefresh().finally(() => {
            refreshPromise = null;
          });
          return refreshPromise;
        },

        restoreSession: () => {
          if (!get().refreshToken) return Promise.resolve();

          restorePromise ??= (async () => {
            set({ isAuthChecking: true });
            try {
              await get().refreshTokens();
              const user = await fetchCurrentUser();
              set({ user, isLoggedIn: true });
            } catch {
              // 401 → refreshTokens already cleared the session.
              // Other errors → stay a guest for now, keep the refresh token.
            } finally {
              set({ isAuthChecking: false });
              restorePromise = null;
            }
          })();
          return restorePromise;
        },

        setUser: (user) => set({ user }),

        clearAuth: () => set({ ...initialState }),
      };
    },
    {
      name: AUTH_STORAGE_KEY,
      // Persist ONLY the refresh token.
      partialize: (state) => ({ refreshToken: state.refreshToken }),
      // v0 persisted { user, token } (demo data) — drop it.
      version: 1,
      migrate: () => ({ refreshToken: null }),
    },
  ),
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types/user';

// Example zustand store (follows the create + persist pattern).
// Add further slices in src/store as the app grows.
interface AuthStore {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoggedIn: false,
      setAuth: (user, token) => set({ user, token, isLoggedIn: true }),
      clearAuth: () => set({ user: null, token: null, isLoggedIn: false }),
    }),
    {
      name: 'foodies-auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
);

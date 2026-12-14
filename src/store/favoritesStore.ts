import { create } from 'zustand';
import type { FavoritesStatus } from '../types/favorite';

import {
  addFavorite,
  removeFavorite,
  fetchFavoritesStatus,
} from '../services/favoritesApi';

import { useAuthStore } from './authStore';

interface FavoritesStore {
  statuses: Partial<FavoritesStatus>;
  pending: Record<string, boolean>;
  error: string | null;
  revision: number;

  loadStatuses: (recipeIds: string[]) => Promise<void>;
  toggleFavorite: (recipeId: string) => Promise<boolean>;
  reset: () => void;
}

let sessionVersion = 0;

export const useFavoritesStore = create<FavoritesStore>()((set, get) => ({
  statuses: {},
  pending: {},
  error: null,
  revision: 0,

  loadStatuses: async (recipeIds) => {
    const { user, isLoggedIn } = useAuthStore.getState();

    if (!user || !isLoggedIn) return;

    const ids = [...new Set(recipeIds)].filter((id) => !get().pending[id]);

    if (ids.length === 0) return;

    const version = sessionVersion;

    set((state) => ({
      pending: {
        ...state.pending,
        ...Object.fromEntries(ids.map((id) => [id, true])),
      },
      error: null,
    }));

    try {
      for (let i = 0; i < ids.length; i += 100) {
        const batch = ids.slice(i, i + 100);

        if (version !== sessionVersion) return;

        try {
          const data = await fetchFavoritesStatus(batch);

          if (version !== sessionVersion) return;

          set((state) => ({
            statuses: { ...state.statuses, ...data },
          }));
        } catch {
          if (version !== sessionVersion) return;

          set({ error: 'Failed to load favorite statuses.' });
        }
      }
    } finally {
      if (version === sessionVersion) {
        set((state) => ({
          pending: {
            ...state.pending,
            ...Object.fromEntries(ids.map((id) => [id, false])),
          },
        }));
      }
    }
  },

  toggleFavorite: async (recipeId) => {
    const { user, isLoggedIn } = useAuthStore.getState();
    const { statuses, pending } = get();

    if (!user || !isLoggedIn || pending[recipeId]) return false;

    const version = sessionVersion;

    set((state) => ({
      pending: { ...state.pending, [recipeId]: true },
      error: null,
    }));

    try {
      let isFavorite = statuses[recipeId];

      if (isFavorite === undefined) {
        try {
          const data = await fetchFavoritesStatus([recipeId]);

          if (version !== sessionVersion) return false;

          isFavorite = data[recipeId];

          if (typeof isFavorite !== 'boolean') {
            throw new Error('Favorite status is missing.');
          }

          set((state) => ({
            statuses: {
              ...state.statuses,
              [recipeId]: isFavorite,
            },
          }));
        } catch {
          if (version !== sessionVersion) return false;

          set({ error: 'Failed to load favorite status.' });

          return false;
        }
      }

      let nextStatus = false;

      if (isFavorite) {
        await removeFavorite(recipeId);
      } else {
        const data = await addFavorite(recipeId);
        nextStatus = data.isFavorite;
      }

      if (version !== sessionVersion) return false;

      set((state) => ({
        statuses: {
          ...state.statuses,
          [recipeId]: nextStatus,
        },
        revision: state.revision + 1,
      }));

      return true;
    } catch {
      if (version !== sessionVersion) return false;

      set({ error: 'Failed to update favorites.' });

      return false;
    } finally {
      if (version === sessionVersion) {
        set((state) => ({
          pending: { ...state.pending, [recipeId]: false },
        }));
      }
    }
  },

  reset: () => {
    sessionVersion += 1;

    set({
      statuses: {},
      pending: {},
      error: null,
      revision: 0,
    });
  },
}));

useAuthStore.subscribe((state, previousState) => {
  if (
    state.user?.id !== previousState.user?.id ||
    state.isLoggedIn !== previousState.isLoggedIn
  ) {
    useFavoritesStore.getState().reset();
  }
});

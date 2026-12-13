import { create } from 'zustand';
import { fetchAreas } from '../services/areasApi';
import type { Area } from '../types/area';

interface AreasState {
  areas: Area[];
  isLoading: boolean;
  error: string | null;
  loadAreas: () => Promise<void>;
}

export const useAreasStore = create<AreasState>((set, get) => ({
  areas: [],
  isLoading: false,
  error: null,

  loadAreas: async () => {
    const { areas, isLoading } = get();
    if (isLoading || areas.length > 0) return;

    set({ isLoading: true, error: null });
    try {
      set({ areas: await fetchAreas() });
    } catch {
      set({ error: 'Failed to load areas' });
    } finally {
      set({ isLoading: false });
    }
  },
}));

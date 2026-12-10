import { create } from 'zustand';
import { fetchCategories } from '../services/categoriesApi';
import type { Category } from '../types/category';

// Categories rarely change, so they are loaded once and shared between
// the home page block and the recipe filters.
interface CategoriesStore {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  loadCategories: () => Promise<void>;
}

export const useCategoriesStore = create<CategoriesStore>()((set, get) => ({
  categories: [],
  isLoading: false,
  error: null,
  loadCategories: async () => {
    const { isLoading, categories } = get();
    if (isLoading || categories.length > 0) return;

    set({ isLoading: true, error: null });
    try {
      const data = await fetchCategories();
      set({ categories: data, isLoading: false });
    } catch {
      set({
        isLoading: false,
        error: 'Failed to load categories. Please try again.',
      });
    }
  },
}));

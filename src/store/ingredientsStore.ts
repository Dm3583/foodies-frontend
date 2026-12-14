import { create } from 'zustand';
import { fetchIngredients } from '../services/ingredientsApi';
import type { Ingredient } from '../types/ingredient';

interface IngredientsStore {
  ingredients: Ingredient[];
  isLoading: boolean;
  error: string | null;
  loadIngredients: () => Promise<void>;
}

export const useIngredientsStore = create<IngredientsStore>()((set, get) => ({
  ingredients: [],
  isLoading: false,
  error: null,
  loadIngredients: async () => {
    const { isLoading, ingredients } = get();
    if (isLoading || ingredients.length > 0) return;

    set({ isLoading: true, error: null });
    try {
      const data = await fetchIngredients();
      set({ ingredients: data, isLoading: false });
    } catch {
      set({ isLoading: false, error: 'Failed to load ingredients.' });
    }
  },
}));

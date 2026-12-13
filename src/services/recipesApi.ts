import apiClient from './httpClient';
import type { RecipeDetails } from '../types/recipe';

// GET /api/recipes/:id (BE-11): 404 if the recipe does not exist, 400 for an invalid id
export async function fetchRecipeById(
  id: string,
  signal?: AbortSignal,
): Promise<RecipeDetails> {
  const { data } = await apiClient.get<RecipeDetails>(`/recipes/${id}`, {
    signal,
  });

  return data;
}

import apiClient from './httpClient';
import type { RecipeDetails, UserRecipesResponse } from '../types/recipe';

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

// GET /api/users/:userId/recipes (BE-14)
export async function fetchUserRecipes(
  userId: string,
  page = 1,
  limit = 9,
): Promise<UserRecipesResponse> {
  const { data } = await apiClient.get<UserRecipesResponse>(
    `/users/${userId}/recipes`,
    {
      params: { page, limit },
    },
  );

  return data;
}

// DELETE /api/recipes/:recipeId (BE-26)
export async function deleteRecipe(recipeId: string): Promise<void> {
  await apiClient.delete(`/recipes/${recipeId}`);
}

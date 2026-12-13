import apiClient from './httpClient';
import type {
  RecipeDetails,
  RecipesResponse,
  UserRecipesResponse,
} from '../types/recipe';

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

interface RecipesQuery {
  category: string | null;
  ingredient: string | null;
  area: string | null;
  page: number;
  limit: number;
}

// GET /api/recipes (BE-09, BE-10): empty filters are not sent
export async function fetchRecipes(
  { category, ingredient, area, page, limit }: RecipesQuery,
  signal?: AbortSignal,
): Promise<RecipesResponse> {
  const { data } = await apiClient.get<RecipesResponse>('/recipes', {
    params: {
      category: category ?? undefined,
      ingredient: ingredient ?? undefined,
      area: area ?? undefined,
      page,
      limit,
    },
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

// POST /api/recipes (BE-13)
export async function createRecipe(formData: FormData): Promise<RecipeDetails> {
  const { data } = await apiClient.post<RecipeDetails>('/recipes', formData);
  return data;
}

// DELETE /api/recipes/:recipeId (BE-26)
export async function deleteRecipe(recipeId: string): Promise<void> {
  await apiClient.delete(`/recipes/${recipeId}`);
}

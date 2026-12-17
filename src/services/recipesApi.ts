import apiClient, { UPLOAD_TIMEOUT } from './httpClient';
import type {
  RecipeDetails,
  RecipeCardData,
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
  const { data } = await apiClient.post<RecipeDetails>('/recipes', formData, {
    timeout: UPLOAD_TIMEOUT,
  });
  return data;
}

// PATCH /api/recipes/:id
export async function updateRecipe(
  id: string,
  formData: FormData,
): Promise<RecipeDetails> {
  const { data } = await apiClient.patch<RecipeDetails>(
    `/recipes/${id}`,
    formData,
    { timeout: UPLOAD_TIMEOUT },
  );
  return data;
}

// DELETE /api/recipes/:recipeId (BE-26)
export async function deleteRecipe(recipeId: string): Promise<void> {
  await apiClient.delete(`/recipes/${recipeId}`);
}

// GET /api/recipes/popular (BE-12)
export async function fetchPopularRecipes(
  limit = 4,
  signal?: AbortSignal,
): Promise<RecipeCardData[]> {
  const { data } = await apiClient.get<{ data: RecipeCardData[] }>(
    '/recipes/popular',
    {
      params: { limit },
      signal,
    },
  );

  return data.data;
}

// GET /api/recipes/random: "What should I cook today?" (404 if nothing matches)
export async function fetchRandomRecipe(): Promise<{ id: string }> {
  const { data } = await apiClient.get<{ id: string }>('/recipes/random');

  return data;
}

import apiClient from './httpClient';
import type {
  FavoriteResponse,
  FavoritesStatus,
  FavoritesListResponse,
} from '../types/favorite';

export async function addFavorite(recipeId: string): Promise<FavoriteResponse> {
  const { data } = await apiClient.post<FavoriteResponse>(
    `/recipes/${recipeId}/favorites`,
  );

  return data;
}

export async function removeFavorite(recipeId: string): Promise<void> {
  await apiClient.delete(`/recipes/${recipeId}/favorites`);
}

export async function fetchFavoritesStatus(
  recipeIds: string[],
): Promise<FavoritesStatus> {
  const { data } = await apiClient.post<FavoritesStatus>(
    '/recipes/favorites/status',
    { recipeIds },
  );

  return data;
}

export async function fetchFavorites(
  page = 1,
  limit = 9,
): Promise<FavoritesListResponse> {
  const { data } = await apiClient.get<FavoritesListResponse>(
    '/recipes/favorites',
    {
      params: { page, limit },
    },
  );

  return data;
}

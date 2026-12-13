import type { RecipeOwner, RecipePreviewData } from './recipe';

export interface FavoriteResponse {
  recipeId: string;
  isFavorite: boolean;
}

export type FavoritesStatus = Record<string, boolean>;

// GET /api/recipes/favorites (BE-19)
export interface FavoriteRecipe extends RecipePreviewData {
  owner: RecipeOwner;
  isFavorite: true;
}

export interface FavoritesListResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: FavoriteRecipe[];
}

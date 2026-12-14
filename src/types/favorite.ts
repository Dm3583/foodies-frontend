export interface FavoriteResponse {
  recipeId: string;
  isFavorite: boolean;
}

export type FavoritesStatus = Record<string, boolean>;

// Shapes returned by the backend: GET /api/recipes/:id (BE-11)
export interface RecipeOwner {
  id: string;
  name: string;
  avatar: string | null;
}

export interface RecipeRef {
  id: string;
  name: string;
}

export interface RecipeDetailsIngredient {
  id: string;
  name: string;
  img: string | null;
  measure: string;
}

export interface RecipeDetails {
  id: string;
  title: string;
  description: string;
  instructions: string;
  time: number;
  thumb: string | null;
  category: RecipeRef;
  area: RecipeRef;
  owner: RecipeOwner;
  ingredients: RecipeDetailsIngredient[];
}

// FE-20: Recipe preview for profile recipes and favorites
export interface RecipePreviewData {
  id: string;
  title: string;
  description: string;
  thumb: string | null;
}

// GET /api/users/:userId/recipes (BE-14)
export interface UserRecipesResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: RecipePreviewData[];
}

// FE-11: recipe card on the home page list and in popular recipes
export interface RecipeCardData {
  id: string;
  title: string;
  description: string;
  thumb: string | null;
  owner: RecipeOwner;
}

// GET /api/recipes (BE-09, BE-10)
export interface RecipesResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  data: RecipeCardData[];
}

// Ingredient and area ids, null = no filter (FE-12)
export interface RecipeFiltersValue {
  ingredient: string | null;
  area: string | null;
}

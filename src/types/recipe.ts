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

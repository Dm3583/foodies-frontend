export interface Ingredient {
  id: string;
  name: string;
  img: string | null;
}

export interface RecipeIngredient extends Ingredient {
  measure: string;
}

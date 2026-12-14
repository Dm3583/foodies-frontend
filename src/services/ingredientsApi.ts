import apiClient from './httpClient';
import type { Ingredient } from '../types/ingredient';

export async function fetchIngredients(): Promise<Ingredient[]> {
  const { data } = await apiClient.get<Ingredient[] | { data: Ingredient[] }>(
    '/ingredients',
  );

  return Array.isArray(data) ? data : data.data;
}

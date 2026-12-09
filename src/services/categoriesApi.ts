import apiClient from './httpClient';
import type { Category } from '../types/category';

// GET /api/categories → Category[]
// Also accepts a { data: Category[] } wrapper, in case BE-07 uses one.
export async function fetchCategories(): Promise<Category[]> {
  const { data } = await apiClient.get<Category[] | { data: Category[] }>(
    '/categories',
  );

  return Array.isArray(data) ? data : data.data;
}

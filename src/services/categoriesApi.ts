import apiClient from './httpClient';
import type { Category } from '../types/category';

// GET /api/categories → Category[]
// Also accepts a { data: Category[] } wrapper.
// Any other response (e.g. index.html returned with 200 when VITE_API_URL
// is not set) is treated as an error, so the UI shows the error state
// instead of crashing on a non-array.
export async function fetchCategories(): Promise<Category[]> {
  const { data } = await apiClient.get<unknown>('/categories');

  if (Array.isArray(data)) return data as Category[];

  if (
    data !== null &&
    typeof data === 'object' &&
    'data' in data &&
    Array.isArray(data.data)
  ) {
    return data.data as Category[];
  }

  throw new Error('Unexpected response from GET /categories');
}
